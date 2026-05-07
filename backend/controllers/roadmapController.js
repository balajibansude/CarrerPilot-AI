const { getRoadmap } = require('../utils/roadmapData');

// @desc    Get career roadmap
// @route   GET /api/roadmap/:career
const getRoadmapByCareer = (req, res) => {
  try {
    const careerName = decodeURIComponent(req.params.career);
    const roadmap = getRoadmap(careerName);

    res.json({
      success: true,
      career: careerName,
      roadmap
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching roadmap' });
  }
};

// @desc    Get all available career roadmaps
// @route   GET /api/roadmap
const getAllRoadmaps = (req, res) => {
  try {
    const { roadmaps } = require('../utils/roadmapData');
    const careerList = Object.keys(roadmaps).map(career => ({
      career,
      description: roadmaps[career].description,
      salary: roadmaps[career].salary
    }));

    res.json({ success: true, careers: careerList });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching roadmaps' });
  }
};

module.exports = { getRoadmapByCareer, getAllRoadmaps };
