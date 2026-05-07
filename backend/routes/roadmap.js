const express = require('express');
const router = express.Router();
const { getRoadmapByCareer, getAllRoadmaps } = require('../controllers/roadmapController');

// GET /api/roadmap - Get all available roadmaps
router.get('/', getAllRoadmaps);

// GET /api/roadmap/:career - Get roadmap for specific career
router.get('/:career', getRoadmapByCareer);

module.exports = router;
