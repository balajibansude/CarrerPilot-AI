const express = require('express');
const router  = express.Router();
const { sendMessage, streamMessage, getSessions, getSession, deleteSession, getStatus } = require('../controllers/chatController');
const { protect, optionalAuth } = require('../utils/authMiddleware');
const { body } = require('express-validator');
const { validate } = require('../middleware/validate');
const rateLimit = require('express-rate-limit');

const chatLimiter = rateLimit({
  windowMs: 60 * 1000,  // 1 minute
  max: 20,
  keyGenerator: (req) => req.ip?.replace(/^::ffff:/, '') || 'unknown',
  message: { success: false, message: 'Too many messages. Please slow down.' }
});

const messageRules = [
  body('message').trim().notEmpty().withMessage('Message is required')
    .isLength({ max: 2000 }).withMessage('Message too long (max 2000 characters)')
];

// GET  /api/chat/status
router.get('/status', getStatus);

// POST /api/chat/message  (works with or without auth)
router.post('/message', chatLimiter, optionalAuth, messageRules, validate, sendMessage);

// POST /api/chat/stream   (SSE streaming)
router.post('/stream', chatLimiter, optionalAuth, messageRules, validate, streamMessage);

// GET  /api/chat/sessions  (requires auth)
router.get('/sessions', protect, getSessions);

// GET  /api/chat/sessions/:sessionId
router.get('/sessions/:sessionId', optionalAuth, getSession);

// DELETE /api/chat/sessions/:sessionId
router.delete('/sessions/:sessionId', protect, deleteSession);

module.exports = router;
