require('dotenv').config();

const config = {
  env: process.env.NODE_ENV || 'development',
  isDev: (process.env.NODE_ENV || 'development') === 'development',
  isProd: process.env.NODE_ENV === 'production',

  port: parseInt(process.env.PORT) || 5001,

  mongo: {
    uri: process.env.MONGO_URI || 'mongodb://localhost:27017/careerpilot'
  },

  jwt: {
    accessSecret: process.env.JWT_SECRET || 'careerpilot_access_secret_2024',
    refreshSecret: process.env.JWT_REFRESH_SECRET || 'careerpilot_refresh_secret_2024',
    accessExpiry: process.env.JWT_ACCESS_EXPIRY || '15m',
    refreshExpiry: process.env.JWT_REFRESH_EXPIRY || '7d',
    // Cookie max-age in ms (matches refresh expiry = 7 days)
    cookieMaxAge: 7 * 24 * 60 * 60 * 1000
  },

  cookie: {
    // httpOnly: true always — never exposed to JS
    secure: process.env.COOKIE_SECURE === 'true', // true in production (HTTPS)
    sameSite: process.env.COOKIE_SAME_SITE || 'lax'
  },

  openai: {
    apiKey: process.env.OPENAI_API_KEY || '',
    model: process.env.OPENAI_MODEL || 'gpt-3.5-turbo',
    embeddingModel: process.env.OPENAI_EMBEDDING_MODEL || 'text-embedding-3-small'
  },

  email: {
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.EMAIL_PORT) || 587,
    user: process.env.EMAIL_USER || '',
    pass: process.env.EMAIL_PASS || '',
    from: process.env.EMAIL_FROM || 'noreply@careerpilot.ai'
  },

  rateLimit: {
    windowMs: 15 * 60 * 1000,           // 15 minutes
    max: parseInt(process.env.RATE_LIMIT_MAX) || 100,
    authMax: parseInt(process.env.AUTH_RATE_LIMIT_MAX) || 10
  },

  cors: {
    origins: (process.env.CORS_ORIGINS || 'http://localhost:3000,http://localhost:3001,http://localhost:5173').split(',')
  }
};

module.exports = config;
