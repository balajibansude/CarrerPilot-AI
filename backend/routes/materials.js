const express = require('express');
const router = express.Router();
const { getMaterialCategories, getMaterialsByCareer } = require('../controllers/materialController');

// GET /api/materials/categories
router.get('/categories', getMaterialCategories);

// GET /api/materials/:career  (supports ?level=Beginner&search=python)
router.get('/:career', getMaterialsByCareer);

module.exports = router;
