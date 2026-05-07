const Assessment = require('../models/Assessment');
const { generateRecommendations } = require('../utils/recommendationEngine');

// @desc    Get recommendations for logged-in user
// @route   GET /api/recommendations
const getRecommendations = async (req, res) => {
  try {
    const assessment = await Assessment.findOne({ userId: req.user.id });

    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: 'No assessment found. Please complete the career assessment first.'
      });
    }

    // Re-generate fresh recommendations
    const userProfile = {
      technicalSkills: assessment.technicalSkills,
      nonTechnicalSkills: assessment.nonTechnicalSkills,
      interests: assessment.interests,
      academicScores: assessment.academicScores,
      personalityTraits: assessment.personalityTraits
    };

    const recommendations = await generateRecommendations(userProfile);

    res.json({
      success: true,
      recommendations,
      lastUpdated: assessment.updatedAt
    });
  } catch (error) {
    console.error('Recommendations error:', error);
    res.status(500).json({ success: false, message: 'Error fetching recommendations' });
  }
};

module.exports = { getRecommendations };
