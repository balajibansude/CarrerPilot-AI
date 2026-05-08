const User = require('../models/User');
const { verifyAccessToken } = require('../services/tokenService');
const { AppError } = require('../middleware/errorHandler');

// ── Extract token from cookie OR Authorization header ─────────────────────────
// Priority: httpOnly cookie > Bearer header (cookie is more secure)
const extractToken = (req) => {
  if (req.cookies?.accessToken) {
    return req.cookies.accessToken;
  }
  if (req.headers.authorization?.startsWith('Bearer ')) {
    return req.headers.authorization.split(' ')[1];
  }
  return null;
};

// ── protect — require valid access token ─────────────────────────────────────
const protect = async (req, res, next) => {
  try {
    const token = extractToken(req);

    if (!token) {
      return next(new AppError('Not authorized. Please log in.', 401));
    }

    // Verify and decode
    const decoded = verifyAccessToken(token);

    if (decoded.type !== 'access') {
      return next(new AppError('Invalid token type.', 401));
    }

    // Attach user to request (password excluded by schema select:false)
    const user = await User.findById(decoded.id);
    if (!user) {
      return next(new AppError('User no longer exists.', 401));
    }

    req.user = user;
    next();
  } catch (err) {
    // Let the global error handler format JWT errors
    next(err);
  }
};

// ── optionalAuth — attach user if token present, continue either way ──────────
const optionalAuth = async (req, res, next) => {
  try {
    const token = extractToken(req);
    if (token) {
      const decoded = verifyAccessToken(token);
      if (decoded.type === 'access') {
        req.user = await User.findById(decoded.id);
      }
    }
  } catch {
    // Invalid/expired token — just continue without user
    req.user = null;
  }
  next();
};

// ── restrictTo — role-based access control ────────────────────────────────────
const restrictTo = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user?.role)) {
    return next(new AppError('You do not have permission to perform this action.', 403));
  }
  next();
};

module.exports = { protect, optionalAuth, restrictTo };
