const mongoose = require('mongoose');

const careerDataSchema = new mongoose.Schema({
  career: { type: String, required: true, unique: true },
  requiredSkills: [{ type: String }],
  interests: [{ type: String }],
  minimumMarks: { type: Number, default: 50 },
  personalityTraits: [{ type: String }],
  description: { type: String },
  roadmap: [{
    step: Number,
    title: String,
    description: String,
    duration: String
  }],
  suggestedCourses: [{ type: String }],
  futureScope: { type: String },
  averageSalary: { type: String }
});

module.exports = mongoose.model('CareerData', careerDataSchema);
