const mongoose = require('mongoose');

const materialSchema = new mongoose.Schema({
  career: {
    type: String,
    required: true,
    unique: true,
    enum: ['Engineering', 'Medical', 'Business', 'Cybersecurity', 'Arts', 'Data Science', 'Design']
  },
  videos: [{
    title: { type: String, required: true },
    url: { type: String, required: true },
    duration: { type: String, default: '' },
    level: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Beginner' }
  }],
  websites: [{
    title: { type: String, required: true },
    url: { type: String, required: true },
    description: { type: String, default: '' },
    category: { type: String, default: 'General' }
  }],
  courses: [{
    title: { type: String, required: true },
    platform: { type: String, default: '' },
    url: { type: String, default: '' },
    level: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Beginner' },
    isFree: { type: Boolean, default: true }
  }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Material', materialSchema);
