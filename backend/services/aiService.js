/**
 * AI Service — wraps OpenAI with retry, caching, streaming, and fallback.
 * All AI calls go through this service, never directly to OpenAI.
 */
const OpenAI = require('openai');
const config = require('../config');

// ── In-memory response cache (simple LRU-style) ───────────────────────────────
const responseCache = new Map();
const CACHE_MAX_SIZE = 200;
const CACHE_TTL_MS   = 30 * 60 * 1000; // 30 minutes

const getCacheKey = (messages, model) => {
  const lastTwo = messages.slice(-2).map(m => `${m.role}:${m.content}`).join('|');
  return `${model}:${lastTwo}`;
};

const getFromCache = (key) => {
  const entry = responseCache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.timestamp > CACHE_TTL_MS) {
    responseCache.delete(key);
    return null;
  }
  return entry.value;
};

const setCache = (key, value) => {
  if (responseCache.size >= CACHE_MAX_SIZE) {
    // Evict oldest entry
    const firstKey = responseCache.keys().next().value;
    responseCache.delete(firstKey);
  }
  responseCache.set(key, { value, timestamp: Date.now() });
};

// ── OpenAI client (lazy init — only when API key is present) ──────────────────
let openaiClient = null;

const getOpenAIClient = () => {
  if (!openaiClient && config.openai.apiKey && config.openai.apiKey !== 'your_openai_api_key_here') {
    openaiClient = new OpenAI({ apiKey: config.openai.apiKey });
  }
  return openaiClient;
};

// ── Check if real AI is available ─────────────────────────────────────────────
const isAIAvailable = () => !!getOpenAIClient();

// ── Core chat completion with retry ──────────────────────────────────────────
const chatCompletion = async ({
  messages,
  model         = config.openai.model,
  temperature   = 0.7,
  maxTokens     = 800,
  useCache      = true,
  systemPrompt  = null
}) => {
  const startTime = Date.now();

  // Prepend system prompt if provided
  const fullMessages = systemPrompt
    ? [{ role: 'system', content: systemPrompt }, ...messages]
    : messages;

  // Check cache for non-streaming requests
  if (useCache) {
    const cacheKey = getCacheKey(fullMessages, model);
    const cached = getFromCache(cacheKey);
    if (cached) {
      return { ...cached, cached: true, latencyMs: Date.now() - startTime };
    }
  }

  const client = getOpenAIClient();
  if (!client) {
    throw new Error('AI_UNAVAILABLE');
  }

  // Retry up to 2 times on transient errors
  let lastError;
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const completion = await client.chat.completions.create({
        model,
        messages: fullMessages,
        temperature,
        max_tokens: maxTokens
      });

      const result = {
        content:          completion.choices[0].message.content,
        model:            completion.model,
        promptTokens:     completion.usage?.prompt_tokens     || 0,
        completionTokens: completion.usage?.completion_tokens || 0,
        totalTokens:      completion.usage?.total_tokens      || 0,
        finishReason:     completion.choices[0].finish_reason,
        cached:           false,
        latencyMs:        Date.now() - startTime
      };

      if (useCache) {
        setCache(getCacheKey(fullMessages, model), result);
      }

      return result;
    } catch (err) {
      lastError = err;
      if (attempt < 2 && (err.status === 429 || err.status >= 500)) {
        await new Promise(r => setTimeout(r, 1000 * attempt)); // Exponential backoff
        continue;
      }
      break;
    }
  }

  throw lastError;
};

// ── Streaming chat completion ─────────────────────────────────────────────────
// Calls onChunk(text) for each streamed token, returns final usage stats
const chatCompletionStream = async ({
  messages,
  model        = config.openai.model,
  temperature  = 0.7,
  maxTokens    = 800,
  systemPrompt = null,
  onChunk      = () => {}
}) => {
  const fullMessages = systemPrompt
    ? [{ role: 'system', content: systemPrompt }, ...messages]
    : messages;

  const client = getOpenAIClient();
  if (!client) throw new Error('AI_UNAVAILABLE');

  const stream = await client.chat.completions.create({
    model,
    messages: fullMessages,
    temperature,
    max_tokens: maxTokens,
    stream: true
  });

  let fullContent = '';
  for await (const chunk of stream) {
    const delta = chunk.choices[0]?.delta?.content || '';
    if (delta) {
      fullContent += delta;
      onChunk(delta);
    }
  }

  return { content: fullContent };
};

// ── Text embedding ────────────────────────────────────────────────────────────
const createEmbedding = async (text) => {
  const client = getOpenAIClient();
  if (!client) throw new Error('AI_UNAVAILABLE');

  const response = await client.embeddings.create({
    model: config.openai.embeddingModel,
    input: text.slice(0, 8000) // Token limit safety
  });

  return response.data[0].embedding;
};

// ── Cosine similarity for in-memory vector search ────────────────────────────
const cosineSimilarity = (a, b) => {
  let dot = 0, normA = 0, normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot   += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
};

module.exports = {
  isAIAvailable,
  chatCompletion,
  chatCompletionStream,
  createEmbedding,
  cosineSimilarity,
  getOpenAIClient
};
