const Test = require('../models/Test');
const TestResult = require('../models/TestResult');
const { testData } = require('../utils/seedData');
const {
  generatePersonalizedRoadmap,
  getWhatToLearnNext,
  getImprovementSuggestions,
  getPerformanceLevel
} = require('../utils/testRoadmapGenerator');

// @desc  Get all available test categories
// @route GET /api/test/categories
const getCategories = async (req, res) => {
  try {
    const categories = ['Engineering', 'Medical', 'Business', 'Cybersecurity', 'Arts'];
    const icons = {
      Engineering: '⚙️', Medical: '🏥', Business: '💼',
      Cybersecurity: '🔐', Arts: '🎨'
    };
    const descriptions = {
      Engineering: 'Test your knowledge in CS, programming, and engineering concepts',
      Medical: 'Assess your understanding of medical and health sciences',
      Business: 'Evaluate your business, finance, and management knowledge',
      Cybersecurity: 'Check your cybersecurity and network security skills',
      Arts: 'Explore your knowledge of design, art, and creative fields'
    };
    res.json({
      success: true,
      categories: categories.map(c => ({ name: c, icon: icons[c], description: descriptions[c] }))
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error fetching categories' });
  }
};

// @desc  Get 5 questions for a category (without correct answers)
// @route GET /api/test/:category
const getTestByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const formatted = category.charAt(0).toUpperCase() + category.slice(1).toLowerCase();

    // Try DB first, fall back to in-memory seed data
    let test = await Test.findOne({ category: formatted });

    if (!test) {
      const found = testData.find(t => t.category.toLowerCase() === formatted.toLowerCase());
      if (!found) {
        return res.status(404).json({ success: false, message: `No test found for category: ${category}` });
      }
      // Strip correctAnswer & skill from client response
      const questions = found.questions.map((q, i) => ({
        _id: `${formatted}_q${i}`,
        question: q.question,
        options: q.options
      }));
      return res.json({ success: true, category: formatted, questions });
    }

    const questions = test.questions.map((q) => ({
      _id: q._id,
      question: q.question,
      options: q.options
    }));

    res.json({ success: true, category: formatted, questions });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error fetching test: ' + err.message });
  }
};

// @desc  Submit test — returns full analysis
// @route POST /api/test/submit
const submitTest = async (req, res) => {
  try {
    const { category, answers } = req.body;

    if (!category || !answers || !Array.isArray(answers)) {
      return res.status(400).json({ success: false, message: 'Category and answers are required' });
    }

    const formatted = category.charAt(0).toUpperCase() + category.slice(1).toLowerCase();

    // Get full questions (with correctAnswer, skill, explanation)
    let questions;
    const dbTest = await Test.findOne({ category: formatted });

    if (dbTest) {
      questions = dbTest.questions;
    } else {
      const found = testData.find(t => t.category.toLowerCase() === formatted.toLowerCase());
      if (!found) return res.status(404).json({ success: false, message: 'Test not found' });
      questions = found.questions;
    }

    // ── Evaluate answers ──────────────────────────────────────────────────────
    let score = 0;
    const wrongAnswers = [];
    const correctAnswers = [];
    const skillScores = {}; // skill → { correct, total }

    const evaluated = answers.map((ans, i) => {
      const q = questions[i];
      if (!q) return null;

      const skill = q.skill || 'General Knowledge';
      if (!skillScores[skill]) skillScores[skill] = { correct: 0, total: 0 };
      skillScores[skill].total++;

      const isCorrect = ans.selectedAnswer === q.correctAnswer;
      if (isCorrect) {
        score++;
        skillScores[skill].correct++;
        correctAnswers.push({ question: q.question, skill });
      } else {
        wrongAnswers.push({
          questionIndex: i,
          question: q.question,
          userAnswer: ans.selectedAnswer || 'Not answered',
          correctAnswer: q.correctAnswer,
          explanation: q.explanation || '',
          skill
        });
      }

      return {
        questionIndex: i,
        question: q.question,
        selectedAnswer: ans.selectedAnswer,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation || '',
        skill,
        isCorrect
      };
    }).filter(Boolean);

    const total = questions.length;
    const percentage = Math.round((score / total) * 100);

    // ── Skill gap analysis ────────────────────────────────────────────────────
    const weakSkills = wrongAnswers.map(w => w.skill).filter((s, i, arr) => arr.indexOf(s) === i);
    const strongSkills = correctAnswers.map(c => c.skill).filter((s, i, arr) => arr.indexOf(s) === i)
      .filter(s => !weakSkills.includes(s));

    // Skill score breakdown
    const skillBreakdown = Object.entries(skillScores).map(([skill, data]) => ({
      skill,
      correct: data.correct,
      total: data.total,
      percentage: Math.round((data.correct / data.total) * 100),
      status: data.correct === data.total ? 'strong' : data.correct === 0 ? 'weak' : 'partial'
    }));

    // ── Performance level ─────────────────────────────────────────────────────
    const performanceLevel = getPerformanceLevel(percentage);

    // ── Personalized roadmap ──────────────────────────────────────────────────
    const roadmap = generatePersonalizedRoadmap(formatted, weakSkills);

    // ── What to learn next ────────────────────────────────────────────────────
    const whatToLearnNext = getWhatToLearnNext(weakSkills);

    // ── Improvement suggestions ───────────────────────────────────────────────
    const suggestions = getImprovementSuggestions(percentage, weakSkills, formatted);

    // ── Save result to DB ─────────────────────────────────────────────────────
    if (req.user) {
      await TestResult.create({
        userId: req.user.id,
        category: formatted,
        score,
        totalQuestions: total,
        answers: evaluated.map(e => ({
          questionId: String(e.questionIndex),
          selectedAnswer: e.selectedAnswer,
          correctAnswer: e.correctAnswer,
          isCorrect: e.isCorrect
        })),
        recommendation: performanceLevel.label
      });
    }

    // ── Return full analysis ──────────────────────────────────────────────────
    res.json({
      success: true,
      // Score summary
      score,
      total,
      percentage,
      performanceLevel,
      // Mistake analysis
      wrongAnswers,
      correctAnswers: correctAnswers.length,
      // Skill gap
      weakSkills,
      strongSkills,
      skillBreakdown,
      // Roadmap
      roadmap,
      // What to learn next
      whatToLearnNext,
      // Suggestions
      suggestions,
      // Full evaluated results
      results: evaluated
    });
  } catch (err) {
    console.error('Submit test error:', err);
    res.status(500).json({ success: false, message: 'Error submitting test: ' + err.message });
  }
};

// @desc  Get user's test history
// @route GET /api/test/history
const getTestHistory = async (req, res) => {
  try {
    const results = await TestResult.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .limit(20);
    res.json({ success: true, results });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error fetching history' });
  }
};

module.exports = { getCategories, getTestByCategory, submitTest, getTestHistory };
