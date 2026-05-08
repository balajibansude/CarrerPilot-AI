const { v4: uuidv4 }       = require('uuid');
const ChatSession           = require('../models/ChatSession');
const careerAdvisorAgent    = require('../services/agents/careerAdvisorAgent');
const skillGapAgent         = require('../services/agents/skillGapAgent');
const { isAIAvailable }     = require('../services/aiService');
const { AppError }          = require('../middleware/errorHandler');

// ── Detect which agent should handle the message ──────────────────────────────
const detectIntent = (message) => {
  const msg = message.toLowerCase();
  if (/skill.?gap|missing skill|what skill|need to learn|improve skill/.test(msg)) return 'skill_gap';
  if (/roadmap|learning path|step.?by.?step|how to become|career path/.test(msg)) return 'roadmap';
  if (/interview|prepare|question|mock/.test(msg)) return 'interview_prep';
  return 'career_advisor';
};

// ── POST /api/chat/message ────────────────────────────────────────────────────
const sendMessage = async (req, res, next) => {
  try {
    const { message, sessionId: clientSessionId, userContext = {} } = req.body;

    if (!message?.trim()) {
      return next(new AppError('Message cannot be empty', 400));
    }
    if (message.length > 2000) {
      return next(new AppError('Message too long (max 2000 characters)', 400));
    }

    // Resolve or create session
    const sessionId = clientSessionId || uuidv4();
    let session = await ChatSession.findOne({ sessionId });

    if (!session) {
      session = new ChatSession({
        sessionId,
        userId:  req.user?._id || null,
        context: {
          userGoal:       userContext.goal,
          currentSkills:  userContext.skills || [],
          targetCareer:   userContext.targetCareer,
          educationLevel: userContext.educationLevel
        }
      });
    }

    // Add user message to session
    session.addMessage({ role: 'user', content: message });

    // Detect intent and route to appropriate agent
    const intent = detectIntent(message);
    let agentResult;

    const conversationHistory = session.messages.slice(-10).map(m => ({
      role: m.role, content: m.content
    }));

    if (intent === 'skill_gap' && userContext.targetCareer) {
      agentResult = await skillGapAgent.run({
        targetCareer:  userContext.targetCareer,
        currentSkills: userContext.skills || [],
        userMessage:   message
      });
    } else {
      agentResult = await careerAdvisorAgent.run({
        userMessage:         message,
        conversationHistory,
        userContext: {
          name:           req.user?.name,
          targetCareer:   userContext.targetCareer || session.context?.targetCareer,
          currentSkills:  userContext.skills || session.context?.currentSkills || [],
          educationLevel: userContext.educationLevel || session.context?.educationLevel
        }
      });
    }

    // Add assistant response to session
    session.addMessage({
      role:    'assistant',
      content: agentResult.content,
      agent:   agentResult.agent,
      retrievedContext: agentResult.ragDocs?.map(d => ({
        source:         d.source,
        content:        d.content.slice(0, 200),
        relevanceScore: d.relevanceScore
      })) || [],
      tokenUsage: agentResult.tokenUsage || {},
      metadata: {
        model:         agentResult.metadata?.model,
        latencyMs:     agentResult.metadata?.latencyMs,
        cached:        agentResult.metadata?.cached || false,
        ragUsed:       agentResult.ragUsed || false,
        streamingUsed: false
      }
    });

    // Auto-generate title from first exchange
    if (session.messages.filter(m => m.role === 'user').length === 1) {
      session.generateTitle();
    }

    await session.save();

    res.json({
      success:   true,
      sessionId,
      response:  agentResult.content,
      agent:     agentResult.agent,
      source:    agentResult.source,
      ragUsed:   agentResult.ragUsed,
      aiEnabled: isAIAvailable(),
      timestamp: new Date()
    });
  } catch (err) {
    next(err);
  }
};

// ── POST /api/chat/stream ─────────────────────────────────────────────────────
// Server-Sent Events streaming endpoint
const streamMessage = async (req, res, next) => {
  try {
    const { message, sessionId: clientSessionId, userContext = {} } = req.body;

    if (!message?.trim()) {
      return next(new AppError('Message cannot be empty', 400));
    }

    const sessionId = clientSessionId || uuidv4();
    let session = await ChatSession.findOne({ sessionId });
    if (!session) {
      session = new ChatSession({ sessionId, userId: req.user?._id || null });
    }

    session.addMessage({ role: 'user', content: message });

    // Set SSE headers
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders();

    const sendEvent = (data) => {
      res.write(`data: ${JSON.stringify(data)}\n\n`);
    };

    sendEvent({ type: 'start', sessionId });

    if (!isAIAvailable()) {
      // Fallback: send rule-based response as single chunk
      const result = await careerAdvisorAgent.run({
        userMessage: message,
        conversationHistory: session.messages.slice(-8).map(m => ({ role: m.role, content: m.content })),
        userContext
      });
      sendEvent({ type: 'chunk', content: result.content });
      sendEvent({ type: 'done', sessionId, source: 'rule_based' });
      session.addMessage({ role: 'assistant', content: result.content, agent: 'career_advisor' });
      await session.save();
      res.end();
      return;
    }

    // Stream from OpenAI
    const { chatCompletionStream } = require('../services/aiService');
    const { retrieve, formatContext } = require('../services/ragService');
    const ragDocs = await retrieve(message, 3);
    const ragContext = formatContext(ragDocs);

    let fullContent = '';
    await chatCompletionStream({
      messages: [
        ...session.messages.slice(-8).filter(m => m.role !== 'system').map(m => ({ role: m.role, content: m.content })),
        { role: 'user', content: message }
      ],
      systemPrompt: `You are Career Pilot AI, an expert career guidance counselor.${ragContext}`,
      temperature:  0.7,
      maxTokens:    600,
      onChunk: (chunk) => {
        fullContent += chunk;
        sendEvent({ type: 'chunk', content: chunk });
      }
    });

    sendEvent({ type: 'done', sessionId, source: 'openai', ragUsed: ragDocs.length > 0 });

    session.addMessage({
      role: 'assistant', content: fullContent, agent: 'career_advisor',
      metadata: { model: 'gpt-3.5-turbo', ragUsed: ragDocs.length > 0, streamingUsed: true }
    });
    if (session.messages.filter(m => m.role === 'user').length === 1) session.generateTitle();
    await session.save();

    res.end();
  } catch (err) {
    if (!res.headersSent) return next(err);
    res.write(`data: ${JSON.stringify({ type: 'error', message: 'Stream error occurred' })}\n\n`);
    res.end();
  }
};

// ── GET /api/chat/sessions ────────────────────────────────────────────────────
const getSessions = async (req, res, next) => {
  try {
    if (!req.user) return next(new AppError('Authentication required', 401));

    const sessions = await ChatSession.find({ userId: req.user._id, isActive: true })
      .select('sessionId title lastActive analytics createdAt')
      .sort({ lastActive: -1 })
      .limit(20);

    res.json({ success: true, sessions });
  } catch (err) { next(err); }
};

// ── GET /api/chat/sessions/:sessionId ─────────────────────────────────────────
const getSession = async (req, res, next) => {
  try {
    const session = await ChatSession.findOne({ sessionId: req.params.sessionId });
    if (!session) return next(new AppError('Session not found', 404));

    // Only owner or anonymous sessions
    if (session.userId && req.user?._id?.toString() !== session.userId.toString()) {
      return next(new AppError('Not authorized', 403));
    }

    res.json({ success: true, session });
  } catch (err) { next(err); }
};

// ── DELETE /api/chat/sessions/:sessionId ──────────────────────────────────────
const deleteSession = async (req, res, next) => {
  try {
    const session = await ChatSession.findOne({ sessionId: req.params.sessionId });
    if (!session) return next(new AppError('Session not found', 404));
    if (session.userId && req.user?._id?.toString() !== session.userId.toString()) {
      return next(new AppError('Not authorized', 403));
    }
    session.isActive = false;
    await session.save();
    res.json({ success: true, message: 'Session deleted' });
  } catch (err) { next(err); }
};

// ── GET /api/chat/status ──────────────────────────────────────────────────────
const getStatus = (req, res) => {
  res.json({
    success:    true,
    aiEnabled:  isAIAvailable(),
    model:      isAIAvailable() ? (process.env.OPENAI_MODEL || 'gpt-3.5-turbo') : 'rule_based',
    features:   { streaming: isAIAvailable(), rag: true, memory: true, agents: true }
  });
};

module.exports = { sendMessage, streamMessage, getSessions, getSession, deleteSession, getStatus };
