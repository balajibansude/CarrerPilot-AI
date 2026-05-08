const rateLimit = require('express-rate-limit');
const config = require('../config');

// ── Standard API rate limiter (100 req / 15 min) ──────────────────────────────
const apiLimiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.max,
  standardHeaders: true,
  legacyHeaders: false,
  // Normalize IPv6 loopback to IPv4 to avoid ERR_ERL_KEY_GEN_IPV6 in dev
  keyGenerator: (req) => req.ip?.replace(/^::ffff:/, '') || 'unknown',
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again after 15 minutes.'
  }
});

// ── Strict auth limiter (10 req / 15 min) — login, register, forgot-password ──
const authLimiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.authMax,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many authentication attempts. Please try again after 15 minutes.'
  },
  keyGenerator: (req) => {
    const ip = req.ip?.replace(/^::ffff:/, '') || 'unknown';
    const email = req.body?.email || '';
    return `${ip}_${email}`;
  }
});

// ── Very strict limiter for password reset (5 req / hour) ────────────────────
const passwordResetLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => req.ip?.replace(/^::ffff:/, '') || 'unknown',
  message: {
    success: false,
    message: 'Too many password reset attempts. Please try again after 1 hour.'
  }
});

const refreshLimiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => req.ip?.replace(/^::ffff:/, '') || 'unknown',
  message: {
    success: false,
    message: 'Too many token refresh requests. Please try again later.'
  }
});

module.exports = { apiLimiter, authLimiter, passwordResetLimiter, refreshLimiter };
