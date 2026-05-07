const Material = require('../models/Material');
const { materialData } = require('../utils/seedData');

// @desc  Get all available career categories for materials
// @route GET /api/materials/categories
const getMaterialCategories = async (req, res) => {
  try {
    const categories = ['Engineering', 'Medical', 'Business', 'Cybersecurity', 'Arts', 'Data Science', 'Design'];
    const icons = {
      Engineering: '⚙️', Medical: '🏥', Business: '💼',
      Cybersecurity: '🔐', Arts: '🎨', 'Data Science': '📊', Design: '🎯'
    };
    res.json({
      success: true,
      categories: categories.map(c => ({ name: c, icon: icons[c] }))
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error fetching categories' });
  }
};

// @desc  Get study materials for a career
// @route GET /api/materials/:career
const getMaterialsByCareer = async (req, res) => {
  try {
    const { career } = req.params;
    const { level, search } = req.query;

    // Normalize career name
    const formatted = career.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

    // Try DB first, fall back to seed data
    let material = await Material.findOne({
      career: { $regex: new RegExp(`^${formatted}$`, 'i') }
    });

    let data;
    if (!material) {
      data = materialData.find(m => m.career.toLowerCase() === formatted.toLowerCase());
      if (!data) {
        return res.status(404).json({ success: false, message: `No materials found for: ${career}` });
      }
    } else {
      data = material.toObject();
    }

    // Apply level filter
    let { videos, websites, courses } = data;
    if (level && level !== 'All') {
      videos = videos.filter(v => v.level === level);
      courses = courses.filter(c => c.level === level);
    }

    // Apply search filter
    if (search) {
      const q = search.toLowerCase();
      videos = videos.filter(v => v.title.toLowerCase().includes(q));
      websites = websites.filter(w => w.title.toLowerCase().includes(q) || w.description.toLowerCase().includes(q));
      courses = courses.filter(c => c.title.toLowerCase().includes(q));
    }

    res.json({
      success: true,
      career: formatted,
      videos,
      websites,
      courses,
      stats: {
        totalVideos: data.videos.length,
        totalWebsites: data.websites.length,
        totalCourses: data.courses.length
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error fetching materials: ' + err.message });
  }
};

module.exports = { getMaterialCategories, getMaterialsByCareer };
