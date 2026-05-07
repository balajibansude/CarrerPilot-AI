const Assessment = require('../models/Assessment');
const { generateRecommendations } = require('../utils/recommendationEngine');

// @desc    Submit career assessment
// @route   POST /api/assessment
const submitAssessment = async (req, res) => {
  try {
    const {
      name, age, educationLevel,
      academicScores, technicalSkills, nonTechnicalSkills,
      interests, personalityTraits
    } = req.body;

    // Validate required fields
    if (!name || !age || !educationLevel) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, age, and education level'
      });
    }

    // Generate recommendations using the engine
    const userProfile = {
      technicalSkills: technicalSkills || [],
      nonTechnicalSkills: nonTechnicalSkills || [],
      interests: interests || [],
      academicScores: academicScores || {},
      personalityTraits: personalityTraits || {}
    };

    const recommendations = await generateRecommendations(userProfile);

    // Save assessment to DB (only if user is authenticated)
    let savedAssessment = null;
    if (req.user) {
      // Check if user already has an assessment, update it
      savedAssessment = await Assessment.findOneAndUpdate(
        { userId: req.user.id },
        {
          userId: req.user.id,
          name, age, educationLevel,
          academicScores: academicScores || {},
          technicalSkills: technicalSkills || [],
          nonTechnicalSkills: nonTechnicalSkills || [],
          interests: interests || [],
          personalityTraits: personalityTraits || {},
          recommendations: recommendations.map(r => ({
            career: r.career,
            matchPercentage: r.matchPercentage,
            suggestedSkills: r.suggestedSkills,
            suggestedCourses: r.suggestedCourses
          }))
        },
        { upsert: true, new: true }
      );
    }

    res.json({
      success: true,
      message: 'Assessment completed successfully!',
      recommendations,
      assessmentId: savedAssessment?._id
    });
  } catch (error) {
    console.error('Assessment error:', error);
    res.status(500).json({ success: false, message: 'Error processing assessment: ' + error.message });
  }
};

// @desc    Get user's assessment history
// @route   GET /api/assessment/history
const getAssessmentHistory = async (req, res) => {
  try {
    const assessment = await Assessment.findOne({ userId: req.user.id })
      .sort({ updatedAt: -1 });

    if (!assessment) {
      return res.json({ success: true, assessment: null, message: 'No assessment found' });
    }

    res.json({ success: true, assessment });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { submitAssessment, getAssessmentHistory };
