const express = require('express');
const router  = express.Router();
const { startInterview, submitAnswer, completeInterview, getSession, getHistory } = require('../controllers/interviewController');
const { protect, optionalAuth } = require('../utils/authMiddleware');
const { body } = require('express-validator');
const { validate } = require('../middleware/validate');

const startRules = [
  body('role').trim().notEmpty().withMessage('Role is required').isLength({ max: 100 }),
  body('level').optional().isIn(['junior', 'mid', 'senior']),
  body('type').optional().isIn(['technical', 'hr', 'mixed']),
  body('totalQuestions').optional().isInt({ min: 3, max: 15 })
];

const answerRules = [
  body('questionIndex').isInt({ min: 0 }).withMessage('Question index required'),
  body('answer').notEmpty().withMessage('Answer is required').isLength({ max: 3000 })
];

// POST /api/interview/start
router.post('/start', optionalAuth, startRules, validate, startInterview);

// POST /api/interview/:sessionId/answer
router.post('/:sessionId/answer', optionalAuth, answerRules, validate, submitAnswer);

// POST /api/interview/:sessionId/complete
router.post('/:sessionId/complete', optionalAuth, completeInterview);

// GET  /api/interview/history
router.get('/history', protect, getHistory);

// GET  /api/interview/:sessionId
router.get('/:sessionId', optionalAuth, getSession);

module.exports = router;
