const { v4: uuidv4 }    = require('uuid');
const InterviewSession  = require('../models/InterviewSession');
const interviewAgent    = require('../services/agents/interviewAgent');
const { AppError }      = require('../middleware/errorHandler');

// ── POST /api/interview/start ─────────────────────────────────────────────────
const startInterview = async (req, res, next) => {
  try {
    const { role, level = 'junior', type = 'mixed', totalQuestions = 8 } = req.body;

    if (!role?.trim()) return next(new AppError('Role is required', 400));

    const questions = await interviewAgent.generateQuestions({
      role, level, type, count: Math.min(totalQuestions, 15)
    });

    const session = await InterviewSession.create({
      userId:    req.user?._id || null,
      sessionId: uuidv4(),
      config:    { role, level, type, totalQuestions: questions.length, timeLimitMins: 30 },
      questions: questions.map((q, i) => ({
        index:        i,
        question:     q.question,
        type:         q.type,
        difficulty:   q.difficulty,
        topic:        q.topic,
        expectedTime: q.expectedTime || 120
      })),
      status:    'in_progress',
      startedAt: new Date()
    });

    res.status(201).json({
      success:   true,
      sessionId: session.sessionId,
      config:    session.config,
      questions: session.questions.map(q => ({
        index:        q.index,
        question:     q.question,
        type:         q.type,
        difficulty:   q.difficulty,
        topic:        q.topic,
        expectedTime: q.expectedTime
      })),
      totalQuestions: session.questions.length
    });
  } catch (err) { next(err); }
};

// ── POST /api/interview/:sessionId/answer ─────────────────────────────────────
const submitAnswer = async (req, res, next) => {
  try {
    const { sessionId }                                = req.params;
    const { questionIndex, answer, timeSpentSecs = 0 } = req.body;

    if (answer === undefined || answer === null) {
      return next(new AppError('Answer is required', 400));
    }

    const session = await InterviewSession.findOne({ sessionId });
    if (!session) return next(new AppError('Interview session not found', 404));
    if (session.status !== 'in_progress') {
      return next(new AppError('Interview is not in progress', 400));
    }

    const question = session.questions[questionIndex];
    if (!question) return next(new AppError('Question not found', 404));

    // Evaluate answer with AI
    const evaluation = await interviewAgent.evaluateAnswer({
      question:     question.question,
      answer,
      role:         session.config.role,
      questionType: question.type
    });

    // Store answer
    session.answers.push({
      questionIndex,
      question:     question.question,
      questionType: question.type,
      userAnswer:   answer,
      timeSpentSecs,
      evaluation
    });

    await session.save();

    res.json({
      success:          true,
      evaluation,
      followUpQuestion: evaluation.followUpQuestion,
      questionIndex,
      totalAnswered:    session.answers.length,
      totalQuestions:   session.questions.length
    });
  } catch (err) { next(err); }
};

// ── POST /api/interview/:sessionId/complete ───────────────────────────────────
const completeInterview = async (req, res, next) => {
  try {
    const session = await InterviewSession.findOne({ sessionId: req.params.sessionId });
    if (!session) return next(new AppError('Interview session not found', 404));

    if (session.answers.length === 0) {
      return next(new AppError('No answers submitted yet', 400));
    }

    // Generate comprehensive report
    const report = await interviewAgent.generateReport({
      role:    session.config.role,
      answers: session.answers,
      config:  session.config
    });

    session.report      = report;
    session.status      = 'completed';
    session.completedAt = new Date();
    await session.save();

    res.json({ success: true, report, sessionId: session.sessionId });
  } catch (err) { next(err); }
};

// ── GET /api/interview/:sessionId ─────────────────────────────────────────────
const getSession = async (req, res, next) => {
  try {
    const session = await InterviewSession.findOne({ sessionId: req.params.sessionId });
    if (!session) return next(new AppError('Interview session not found', 404));
    res.json({ success: true, session });
  } catch (err) { next(err); }
};

// ── GET /api/interview/history ────────────────────────────────────────────────
const getHistory = async (req, res, next) => {
  try {
    if (!req.user) return next(new AppError('Authentication required', 401));

    const sessions = await InterviewSession.find({
      userId: req.user._id,
      status: 'completed'
    })
      .select('sessionId config report.overallScore report.performanceLevel completedAt createdAt')
      .sort({ createdAt: -1 })
      .limit(20);

    res.json({ success: true, sessions });
  } catch (err) { next(err); }
};

module.exports = { startInterview, submitAnswer, completeInterview, getSession, getHistory };
