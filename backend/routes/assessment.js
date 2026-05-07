const express = require('express');
const router = express.Router();
const { submitAssessment, getAssessmentHistory } = require('../controllers/assessmentController');
const { protect, optionalAuth } = require('../utils/authMiddleware');

// POST /api/assessment - Submit assessment (optional auth - works with or without login)
router.post('/', optionalAuth, submitAssessment);

// GET /api/assessment/history - Get user's assessment history (requires auth)
router.get('/history', protect, getAssessmentHistory);

module.exports = router;
