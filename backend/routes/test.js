const express = require('express');
const router = express.Router();
const { getCategories, getTestByCategory, submitTest, getTestHistory } = require('../controllers/testController');
const { protect, optionalAuth } = require('../utils/authMiddleware');

// GET /api/test/categories
router.get('/categories', getCategories);

// GET /api/test/history  (must be before /:category)
router.get('/history', protect, getTestHistory);

// GET /api/test/:category
router.get('/:category', getTestByCategory);

// POST /api/test/submit
router.post('/submit', optionalAuth, submitTest);

module.exports = router;
