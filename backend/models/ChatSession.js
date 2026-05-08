const mongoose = require('mongoose');

// Individual message within a session
const messageSchema = new mongoose.Schema({
  role: {
    type: String,
    enum: ['user', 'assistant', 'system'],
    required: true
  },
  content: {
    type: String,
    required: true
  },
  // RAG context used to generate this response
  retrievedContext: [{
    source: String,      // e.g. 'career_dataset', 'roadmap', 'study_material'
    content: String,
    relevanceScore: Number
  }],
  // Token usage for this message
  tokenUsage: {
    promptTokens:     { type: Number, default: 0 },
    completionTokens: { type: Number, default: 0 },
    totalTokens:      { type: Number, default: 0 }
  },
  // AI agent that generated this response
  agent: {
    type: String,
    enum: ['career_advisor', 'skill_gap', 'roadmap', 'interview', 'research', 'orchestrator'],
    default: 'career_advisor'
  },
  metadata: {
    model:          String,
    latencyMs:      Number,
    cached:         { type: Boolean, default: false },
    ragUsed:        { type: Boolean, default: false },
    streamingUsed:  { type: Boolean, default: false }
  },
  timestamp: { type: Date, default: Date.now }
}, { _id: true });

// Full conversation session
const chatSessionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    index: true
  },
  // Anonymous sessions (no login required)
  sessionId: {
    type: String,
    required: true,
    unique: true
  },
  title: {
    type: String,
    default: 'New Conversation',
    maxlength: 200
  },
  messages: [messageSchema],

  // Session-level context (user profile snapshot)
  context: {
    userGoal:       String,   // e.g. "Become a Data Scientist"
    currentSkills:  [String],
    targetCareer:   String,
    educationLevel: String,
    experienceLevel: {
      type: String,
      enum: ['student', 'fresher', 'junior', 'mid', 'senior'],
      default: 'student'
    }
  },

  // Aggregated analytics
  analytics: {
    totalMessages:    { type: Number, default: 0 },
    totalTokensUsed:  { type: Number, default: 0 },
    totalCost:        { type: Number, default: 0 },  // USD estimate
    avgLatencyMs:     { type: Number, default: 0 },
    ragHits:          { type: Number, default: 0 },
    cacheHits:        { type: Number, default: 0 }
  },

  isActive:   { type: Boolean, default: true },
  lastActive: { type: Date, default: Date.now },
  createdAt:  { type: Date, default: Date.now }
});

// Update lastActive + analytics on message add
chatSessionSchema.methods.addMessage = function(msg) {
  this.messages.push(msg);
  this.lastActive = new Date();
  this.analytics.totalMessages += 1;
  if (msg.tokenUsage?.totalTokens) {
    this.analytics.totalTokensUsed += msg.tokenUsage.totalTokens;
    // GPT-3.5-turbo pricing: ~$0.002 per 1K tokens
    this.analytics.totalCost += (msg.tokenUsage.totalTokens / 1000) * 0.002;
  }
  if (msg.metadata?.ragUsed) this.analytics.ragHits += 1;
  if (msg.metadata?.cached)  this.analytics.cacheHits += 1;
};

// Auto-generate title from first user message
chatSessionSchema.methods.generateTitle = function() {
  const firstUserMsg = this.messages.find(m => m.role === 'user');
  if (firstUserMsg) {
    this.title = firstUserMsg.content.slice(0, 80) + (firstUserMsg.content.length > 80 ? '...' : '');
  }
};

chatSessionSchema.index({ userId: 1, lastActive: -1 });
chatSessionSchema.index({ sessionId: 1 });

module.exports = mongoose.model('ChatSession', chatSessionSchema);
