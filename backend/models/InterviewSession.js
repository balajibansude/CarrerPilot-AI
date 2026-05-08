const mongoose = require('mongoose');

const answerSchema = new mongoose.Schema({
  questionIndex: Number,
  question:      String,
  questionType:  { type: String, enum: ['technical', 'hr', 'behavioral', 'situational'] },
  userAnswer:    String,
  timeSpentSecs: Number,
  // AI evaluation
  evaluation: {
    score:              { type: Number, min: 0, max: 10 },
    communication:      { type: Number, min: 0, max: 10 },
    technicalAccuracy:  { type: Number, min: 0, max: 10 },
    clarity:            { type: Number, min: 0, max: 10 },
    confidence:         { type: Number, min: 0, max: 10 },
    problemSolving:     { type: Number, min: 0, max: 10 },
    feedback:           String,
    idealAnswer:        String,
    strengths:          [String],
    improvements:       [String]
  },
  followUpQuestion: String,
  answeredAt: { type: Date, default: Date.now }
});

const interviewSessionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    index: true
  },
  sessionId: { type: String, required: true, unique: true },

  // Interview configuration
  config: {
    role:           { type: String, required: true },  // e.g. "Frontend Developer"
    level:          { type: String, enum: ['junior', 'mid', 'senior'], default: 'junior' },
    type:           { type: String, enum: ['technical', 'hr', 'mixed'], default: 'mixed' },
    totalQuestions: { type: Number, default: 10 },
    timeLimitMins:  { type: Number, default: 30 }
  },

  // Generated questions
  questions: [{
    index:        Number,
    question:     String,
    type:         { type: String, enum: ['technical', 'hr', 'behavioral', 'situational'] },
    difficulty:   { type: String, enum: ['easy', 'medium', 'hard'] },
    topic:        String,
    expectedTime: Number  // seconds
  }],

  answers: [answerSchema],

  // Final AI-generated report
  report: {
    overallScore:       { type: Number, min: 0, max: 100 },
    performanceLevel:   { type: String, enum: ['poor', 'average', 'good', 'excellent'] },
    summary:            String,
    strengths:          [String],
    weaknesses:         [String],
    topicsToStudy:      [String],
    recommendedCourses: [String],
    nextSteps:          [String],
    scoreBreakdown: {
      technical:     Number,
      communication: Number,
      problemSolving:Number,
      confidence:    Number,
      clarity:       Number
    },
    generatedAt: Date
  },

  status: {
    type: String,
    enum: ['pending', 'in_progress', 'completed', 'abandoned'],
    default: 'pending'
  },
  startedAt:   Date,
  completedAt: Date,
  createdAt:   { type: Date, default: Date.now }
});

interviewSessionSchema.index({ userId: 1, createdAt: -1 });

module.exports = mongoose.model('InterviewSession', interviewSessionSchema);
