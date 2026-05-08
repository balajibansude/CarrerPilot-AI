const express = require('express');
const router = express.Router();

const {
  register,
  login,
  refreshTokens,
  logout,
  getMe,
  forgotPassword,
  resetPassword,
  changePassword
} = require('../controllers/authController');

const { protect } = require('../utils/authMiddleware');

const {
  validate,
  registerRules,
  loginRules,
  forgotPasswordRules,
  resetPasswordRules,
  changePasswordRules
} = require('../middleware/validate');

const {
  authLimiter,
  refreshLimiter,
  passwordResetLimiter
} = require('../middleware/rateLimiter');

// ── Public routes ─────────────────────────────────────────────────────────────

// POST /api/auth/register
router.post('/register',
  authLimiter,
  registerRules,
  validate,
  register
);

// POST /api/auth/login
router.post('/login',
  authLimiter,
  loginRules,
  validate,
  login
);

// POST /api/auth/refresh  — rotate refresh token, issue new access token
router.post('/refresh',
  refreshLimiter,
  refreshTokens
);

// POST /api/auth/forgot-password
router.post('/forgot-password',
  passwordResetLimiter,
  forgotPasswordRules,
  validate,
  forgotPassword
);

// POST /api/auth/reset-password/:token
router.post('/reset-password/:token',
  passwordResetLimiter,
  resetPasswordRules,
  validate,
  resetPassword
);

// ── Protected routes (require valid access token) ─────────────────────────────

// POST /api/auth/logout
router.post('/logout', protect, logout);

// GET /api/auth/me
router.get('/me', protect, getMe);

// PATCH /api/auth/change-password
router.patch('/change-password',
  protect,
  changePasswordRules,
  validate,
  changePassword
);

module.exports = router;
