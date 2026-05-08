/**
 * Career Advisor Agent
 * Primary conversational agent for career guidance.
 * Uses RAG to ground responses in real career data.
 */
const { chatCompletion, isAIAvailable } = require('../aiService');
const { retrieve, formatContext }       = require('../ragService');
const { getRoadmap }                    = require('../../utils/roadmapData');
const { findRuleBasedResponse }         = require('../../utils/chatbotEngine');

const SYSTEM_PROMPT = `You are Career Pilot AI — an expert career guidance counselor and mentor.
You help students and professionals navigate their career journeys with personalized, data-driven advice.

Your expertise includes:
- Career path recommendations based on skills, interests, and goals
- Skill gap analysis and learning roadmaps
- Industry trends and salary insights
- Course and certification recommendations
- Interview preparation guidance
- Resume and portfolio advice

Guidelines:
- Be specific, actionable, and encouraging
- Use bullet points and structure for clarity
- Reference real tools, platforms, and resources
- Ask clarifying questions when needed
- Remember context from earlier in the conversation
- Base recommendations on the provided knowledge base context
- Always explain WHY you recommend something
- Keep responses focused and under 400 words unless asked for detail`;

const run = async ({ userMessage, conversationHistory = [], userContext = {}, sessionContext = {} }) => {
  const startTime = Date.now();

  // Build conversation messages for AI (last 8 messages for context window)
  const recentHistory = conversationHistory
    .filter(m => m.role !== 'system')
    .slice(-8)
    .map(m => ({ role: m.role, content: m.content }));

  // RAG: retrieve relevant career knowledge
  const retrievedDocs = await retrieve(userMessage, 4);
  const ragContext    = formatContext(retrievedDocs);

  // Inject user context into system prompt
  let systemPrompt = SYSTEM_PROMPT;
  if (userContext.name || userContext.targetCareer || userContext.currentSkills?.length) {
    systemPrompt += `\n\nUser Profile:\n`;
    if (userContext.name)           systemPrompt += `- Name: ${userContext.name}\n`;
    if (userContext.targetCareer)   systemPrompt += `- Target Career: ${userContext.targetCareer}\n`;
    if (userContext.currentSkills?.length) {
      systemPrompt += `- Current Skills: ${userContext.currentSkills.join(', ')}\n`;
    }
    if (userContext.educationLevel) systemPrompt += `- Education: ${userContext.educationLevel}\n`;
  }
  if (ragContext) systemPrompt += ragContext;

  // If AI is available, use it
  if (isAIAvailable()) {
    try {
      const result = await chatCompletion({
        messages:    [...recentHistory, { role: 'user', content: userMessage }],
        systemPrompt,
        temperature: 0.7,
        maxTokens:   600,
        useCache:    true
      });

      return {
        content:    result.content,
        agent:      'career_advisor',
        source:     'openai',
        ragUsed:    retrievedDocs.length > 0,
        ragDocs:    retrievedDocs,
        tokenUsage: {
          promptTokens:     result.promptTokens,
          completionTokens: result.completionTokens,
          totalTokens:      result.totalTokens
        },
        metadata: {
          model:     result.model,
          latencyMs: Date.now() - startTime,
          cached:    result.cached,
          ragUsed:   retrievedDocs.length > 0
        }
      };
    } catch (err) {
      if (err.message !== 'AI_UNAVAILABLE') {
        console.error('Career advisor agent error:', err.message);
      }
    }
  }

  // Fallback: enhanced rule-based response with RAG context
  const ruleResponse = findRuleBasedResponse(userMessage);
  let content = ruleResponse;

  // Enrich with RAG context if available
  if (retrievedDocs.length > 0 && ruleResponse.includes("I'm not sure")) {
    const topDoc = retrievedDocs[0];
    content = `Based on our career knowledge base:\n\n${topDoc.content}\n\n${ruleResponse}`;
  }

  return {
    content,
    agent:   'career_advisor',
    source:  'rule_based',
    ragUsed: retrievedDocs.length > 0,
    ragDocs: retrievedDocs,
    tokenUsage: { promptTokens: 0, completionTokens: 0, totalTokens: 0 },
    metadata: { model: 'rule_based', latencyMs: Date.now() - startTime, cached: false, ragUsed: false }
  };
};

module.exports = { run };
