const mongoose = require('mongoose');

const assessmentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  // Personal Info
  name: { type: String, required: true },
  age: { type: Number, required: true },
  educationLevel: {
    type: String,
    enum: ['10th', '12th', 'Undergraduate', 'Graduate', 'Postgraduate'],
    required: true
  },
  // Academic Scores
  academicScores: {
    tenthMarks: { type: Number, min: 0, max: 100 },
    twelfthMarks: { type: Number, min: 0, max: 100 },
    graduationCGPA: { type: Number, min: 0, max: 10 }
  },
  // Skills
  technicalSkills: [{ type: String }],
  nonTechnicalSkills: [{ type: String }],
  // Interests
  interests: [{ type: String }],
  // Personality
  personalityTraits: {
    introvertExtrovert: {
      type: String,
      enum: ['Introvert', 'Extrovert', 'Ambivert']
    },
    workStyle: {
      type: String,
      enum: ['Analytical', 'Creative', 'Leadership', 'Supportive']
    },
    problemSolving: {
      type: String,
      enum: ['Logical', 'Intuitive', 'Collaborative', 'Independent']
    }
  },
  // Results stored after recommendation
  recommendations: [{
    career: String,
    matchPercentage: Number,
    suggestedSkills: [String],
    suggestedCourses: [String]
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

assessmentSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Assessment', assessmentSchema);
