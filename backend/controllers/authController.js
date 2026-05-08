const crypto = require('crypto');
const User = require('../models/User');
const {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
  hashToken,
  setAuthCookies,
  clearAuthCookies
} = require('../services/tokenService');
const { AppError } = require('../middleware/errorHandler');

// ── Helper: issue both tokens, set cookies, return user payload ───────────────
const issueTokensAndRespond = async (user, statusCode, req, res, message) => {
  const accessToken  = generateAccessToken(user._id, user.role);
  const refreshToken = generateRefreshToken(user._id);

  // Store hashed refresh token in DB for rotation validation
  user.refreshTokenHash = hashToken(refreshToken);
  user.lastLoginAt      = new Date();
  user.lastLoginIp      = req.ip;
  await user.save({ validateBeforeSave: false });

  // Set both tokens as httpOnly cookies
  setAuthCookies(res, accessToken, refreshToken);

  res.status(statusCode).json({
    success: true,
    message,
    // Also return accessToken in body so frontend can use it immediately
    // (cookie is the primary auth mechanism; body token is a convenience)
    accessToken,
    user: user.toPublicJSON()
  });
};

// ── POST /api/auth/register ───────────────────────────────────────────────────
const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return next(new AppError('An account with this email already exists.', 400));
    }

    const user = await User.create({ name, email, password });

    await issueTokensAndRespond(user, 201, req, res, 'Account created successfully!');
  } catch (err) {
    next(err);
  }
};

// ── POST /api/auth/login ──────────────────────────────────────────────────────
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Explicitly select password (excluded by default in schema)
    const user = await User.findOne({ email }).select('+password +refreshTokenHash');

    if (!user) {
      return next(new AppError('Invalid email or password.', 401));
    }

    // Check account lock
    if (user.isLocked()) {
      const minutesLeft = Math.ceil((user.lockUntil - Date.now()) / 60000);
      return next(new AppError(
        `Account temporarily locked due to too many failed attempts. Try again in ${minutesLeft} minute(s).`,
        423
      ));
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      await user.incrementLoginAttempts();
      return next(new AppError('Invalid email or password.', 401));
    }

    // Successful login — reset attempt counter
    await user.resetLoginAttempts();

    await issueTokensAndRespond(user, 200, req, res, 'Login successful!');
  } catch (err) {
    next(err);
  }
};

// ── POST /api/auth/refresh ────────────────────────────────────────────────────
// Rotate refresh token: validate old one, issue new pair
const refreshTokens = async (req, res, next) => {
  try {
    const incomingRefreshToken = req.cookies?.refreshToken;

    if (!incomingRefreshToken) {
      return next(new AppError('No refresh token provided.', 401));
    }

    // Verify JWT signature + expiry
    let decoded;
    try {
      decoded = verifyRefreshToken(incomingRefreshToken);
    } catch {
      return next(new AppError('Invalid or expired refresh token. Please log in again.', 401));
    }

    if (decoded.type !== 'refresh') {
      return next(new AppError('Invalid token type.', 401));
    }

    // Find user and compare hashed token (rotation check)
    const user = await User.findById(decoded.id).select('+refreshTokenHash');
    if (!user) {
      return next(new AppError('User not found.', 401));
    }

    const incomingHash = hashToken(incomingRefreshToken);
    if (user.refreshTokenHash !== incomingHash) {
      // Token reuse detected — possible theft; invalidate all sessions
      user.refreshTokenHash = undefined;
      await user.save({ validateBeforeSave: false });
      clearAuthCookies(res);
      return next(new AppError('Refresh token reuse detected. Please log in again.', 401));
    }

    // Issue new token pair (rotation)
    await issueTokensAndRespond(user, 200, req, res, 'Tokens refreshed successfully.');
  } catch (err) {
    next(err);
  }
};

// ── POST /api/auth/logout ─────────────────────────────────────────────────────
const logout = async (req, res, next) => {
  try {
    // Invalidate stored refresh token in DB
    if (req.user) {
      await User.findByIdAndUpdate(req.user._id, {
        $unset: { refreshTokenHash: 1 }
      });
    }

    clearAuthCookies(res);

    res.json({ success: true, message: 'Logged out successfully.' });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/auth/me ──────────────────────────────────────────────────────────
const getMe = async (req, res, next) => {
  try {
    // req.user is already attached by protect middleware
    res.json({ success: true, user: req.user.toPublicJSON() });
  } catch (err) {
    next(err);
  }
};

// ── POST /api/auth/forgot-password ───────────────────────────────────────────
const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });

    // Always respond with success to prevent email enumeration
    const genericMessage = 'If an account with that email exists, a password reset link has been sent.';

    if (!user) {
      return res.json({ success: true, message: genericMessage });
    }

    // Generate a secure random token
    const resetToken = crypto.randomBytes(32).toString('hex');
    user.passwordResetToken  = crypto.createHash('sha256').update(resetToken).digest('hex');
    user.passwordResetExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes
    await user.save({ validateBeforeSave: false });

    // In production: send email with resetToken
    // For now, return token in dev mode only
    const responseData = { success: true, message: genericMessage };
    if (process.env.NODE_ENV === 'development') {
      responseData.resetToken = resetToken; // Only for testing
    }

    res.json(responseData);
  } catch (err) {
    next(err);
  }
};

// ── POST /api/auth/reset-password/:token ─────────────────────────────────────
const resetPassword = async (req, res, next) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    // Hash the incoming token to compare with stored hash
    const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

    const user = await User.findOne({
      passwordResetToken: hashedToken,
      passwordResetExpiry: { $gt: Date.now() }
    });

    if (!user) {
      return next(new AppError('Password reset token is invalid or has expired.', 400));
    }

    user.password            = password;
    user.passwordResetToken  = undefined;
    user.passwordResetExpiry = undefined;
    user.refreshTokenHash    = undefined; // Invalidate all sessions
    await user.save();

    clearAuthCookies(res);

    res.json({ success: true, message: 'Password reset successfully. Please log in with your new password.' });
  } catch (err) {
    next(err);
  }
};

// ── PATCH /api/auth/change-password ──────────────────────────────────────────
const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;

    const user = await User.findById(req.user._id).select('+password');
    const isMatch = await user.comparePassword(currentPassword);

    if (!isMatch) {
      return next(new AppError('Current password is incorrect.', 400));
    }

    user.password         = newPassword;
    user.refreshTokenHash = undefined; // Force re-login on all devices
    await user.save();

    clearAuthCookies(res);

    res.json({ success: true, message: 'Password changed successfully. Please log in again.' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  register,
  login,
  refreshTokens,
  logout,
  getMe,
  forgotPassword,
  resetPassword,
  changePassword
};
