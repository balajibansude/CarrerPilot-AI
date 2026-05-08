const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const config = require('../config');

// ── Access Token (short-lived, 15 min) ───────────────────────────────────────
const generateAccessToken = (userId, role = 'user') => {
  return jwt.sign(
    { id: userId, role, type: 'access' },
    config.jwt.accessSecret,
    { expiresIn: config.jwt.accessExpiry }
  );
};

// ── Refresh Token (long-lived, 7 days) ───────────────────────────────────────
const generateRefreshToken = (userId) => {
  return jwt.sign(
    { id: userId, type: 'refresh' },
    config.jwt.refreshSecret,
    { expiresIn: config.jwt.refreshExpiry }
  );
};

// ── Verify access token ───────────────────────────────────────────────────────
const verifyAccessToken = (token) => {
  return jwt.verify(token, config.jwt.accessSecret);
};

// ── Verify refresh token ──────────────────────────────────────────────────────
const verifyRefreshToken = (token) => {
  return jwt.verify(token, config.jwt.refreshSecret);
};

// ── Hash a token for safe DB storage ─────────────────────────────────────────
// We never store raw refresh tokens — only their SHA-256 hash
const hashToken = (token) => {
  return crypto.createHash('sha256').update(token).digest('hex');
};

// ── Cookie options ────────────────────────────────────────────────────────────
const getAccessCookieOptions = () => ({
  httpOnly: true,                          // JS cannot read this cookie
  secure: config.cookie.secure,            // HTTPS only in production
  sameSite: config.cookie.sameSite,
  maxAge: 15 * 60 * 1000,                  // 15 minutes
  path: '/'
});

const getRefreshCookieOptions = () => ({
  httpOnly: true,
  secure: config.cookie.secure,
  sameSite: config.cookie.sameSite,
  maxAge: config.jwt.cookieMaxAge,         // 7 days
  path: '/api/auth'                        // Scoped — only sent to auth routes
});

// ── Set both tokens as httpOnly cookies on the response ──────────────────────
const setAuthCookies = (res, accessToken, refreshToken) => {
  res.cookie('accessToken', accessToken, getAccessCookieOptions());
  res.cookie('refreshToken', refreshToken, getRefreshCookieOptions());
};

// ── Clear both auth cookies ───────────────────────────────────────────────────
const clearAuthCookies = (res) => {
  res.clearCookie('accessToken', { path: '/' });
  res.clearCookie('refreshToken', { path: '/api/auth' });
};

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
  hashToken,
  setAuthCookies,
  clearAuthCookies,
  getAccessCookieOptions,
  getRefreshCookieOptions
};
