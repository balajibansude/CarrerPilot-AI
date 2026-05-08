const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const mongoSanitize = require('express-mongo-sanitize');
const xssClean = require('xss-clean');
const morgan = require('morgan');
const dotenv = require('dotenv');

dotenv.config();

const config = require('./config');
const { apiLimiter } = require('./middleware/rateLimiter');
const { errorHandler, notFound } = require('./middleware/errorHandler');

const app = express();

// ── 1. Security headers (Helmet) ──────────────────────────────────────────────
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
  contentSecurityPolicy: config.isProd ? undefined : false // Relax CSP in dev
}));

// ── 2. CORS — allow credentials (cookies) ────────────────────────────────────
app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (mobile apps, curl, Postman)
    if (!origin) return callback(null, true);
    if (config.cors.origins.includes(origin)) return callback(null, true);
    callback(new Error(`CORS: Origin ${origin} not allowed`));
  },
  credentials: true,           // Required for cookies to be sent cross-origin
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// ── 3. Cookie parser (must come before routes that read cookies) ──────────────
app.use(cookieParser());

// ── 4. Body parsers ───────────────────────────────────────────────────────────
app.use(express.json({ limit: '10kb' }));          // Limit body size
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// ── 5. NoSQL injection sanitization ──────────────────────────────────────────
// Strips $ and . from req.body, req.query, req.params
app.use(mongoSanitize());

// ── 6. XSS sanitization ───────────────────────────────────────────────────────
// Sanitizes user input to prevent XSS attacks
app.use(xssClean());

// ── 7. HTTP request logger ────────────────────────────────────────────────────
if (config.isDev) {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// ── 8. Global API rate limiter ────────────────────────────────────────────────
app.use('/api/', apiLimiter);

// ── Routes ────────────────────────────────────────────────────────────────────
const authRoutes           = require('./routes/auth');
const assessmentRoutes     = require('./routes/assessment');
const recommendationRoutes = require('./routes/recommendations');
const roadmapRoutes        = require('./routes/roadmap');
const chatbotRoutes        = require('./routes/chatbot');   // legacy — kept for compatibility
const chatRoutes           = require('./routes/chat');       // new AI chat system
const interviewRoutes      = require('./routes/interview');  // new mock interview
const testRoutes           = require('./routes/test');
const materialRoutes       = require('./routes/materials');

app.use('/api/auth',            authRoutes);
app.use('/api/assessment',      assessmentRoutes);
app.use('/api/recommendations', recommendationRoutes);
app.use('/api/roadmap',         roadmapRoutes);
app.use('/api/chatbot',         chatbotRoutes);   // legacy endpoint preserved
app.use('/api/chat',            chatRoutes);       // new AI chat
app.use('/api/interview',       interviewRoutes);  // mock interview
app.use('/api/test',            testRoutes);
app.use('/api/materials',       materialRoutes);

// ── Health check ──────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({
    status: 'Career Pilot AI Backend is running!',
    environment: config.env,
    timestamp: new Date()
  });
});

// ── 404 + Global error handler (must be last) ─────────────────────────────────
app.use(notFound);
app.use(errorHandler);

// ── Database + Server startup ─────────────────────────────────────────────────
const startServer = async () => {
  try {
    await mongoose.connect(config.mongo.uri, { serverSelectionTimeoutMS: 5000 });
    console.log('✅ MongoDB connected successfully');
  } catch (err) {
    console.warn(`⚠️  MongoDB connection failed: ${err.message}`);
    console.warn('   Starting server without database (limited functionality)');
  }

  // Initialize RAG knowledge base in background (non-blocking)
  const { initialize: initRAG } = require('./services/ragService');
  initRAG().catch(err => console.warn('⚠️  RAG init warning:', err.message));

  app.listen(config.port, () => {
    console.log(`🚀 Server running on http://localhost:${config.port} [${config.env}]`);
    console.log(`🔐 Security: Helmet ✓  CORS ✓  Rate-limit ✓  Sanitize ✓  XSS ✓`);
    console.log(`🍪 Auth: httpOnly cookies + access/refresh token rotation`);
    console.log(`🤖 AI Chat: /api/chat  |  Mock Interview: /api/interview`);
  });
};

startServer();

module.exports = app;
