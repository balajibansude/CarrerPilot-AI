/**
 * RAG Service — Retrieval-Augmented Generation
 *
 * Since we don't have a vector DB installed, we implement in-memory
 * semantic search using OpenAI embeddings + cosine similarity.
 * The knowledge base is built from the existing career dataset,
 * roadmap data, and study materials at startup.
 *
 * Architecture:
 *   1. Chunk career documents into passages
 *   2. Embed each passage (or use keyword fallback without API key)
 *   3. On query: embed query → find top-K similar passages
 *   4. Inject retrieved passages into AI prompt as context
 */

const { createEmbedding, cosineSimilarity, isAIAvailable } = require('./aiService');
const { testData, materialData } = require('../utils/seedData');
const { roadmaps } = require('../utils/roadmapData');

// ── Knowledge base: array of { id, source, content, embedding, keywords } ────
let knowledgeBase = [];
let isInitialized = false;

// ── Build text chunks from all career data ────────────────────────────────────
const buildChunks = () => {
  const chunks = [];

  // 1. Career roadmaps
  Object.entries(roadmaps).forEach(([career, data]) => {
    // Career overview chunk
    chunks.push({
      id:       `roadmap_${career}_overview`,
      source:   'roadmap',
      career,
      content:  `Career: ${career}\nDescription: ${data.description}\nSalary: ${data.salary}\nDegree: ${data.degree}\nFuture Scope: ${data.futureScope}`,
      keywords: [career.toLowerCase(), 'roadmap', 'career', 'salary', 'degree']
    });

    // Each step as a separate chunk
    data.steps?.forEach(step => {
      chunks.push({
        id:       `roadmap_${career}_step${step.step}`,
        source:   'roadmap',
        career,
        content:  `Career: ${career} - Step ${step.step}: ${step.title}\n${step.description}\nDuration: ${step.duration}\nResources: ${step.resources?.join(', ')}`,
        keywords: [career.toLowerCase(), step.title.toLowerCase(), 'step', 'learn', 'study']
      });
    });

    // Tools chunk
    if (data.tools?.length) {
      chunks.push({
        id:       `roadmap_${career}_tools`,
        source:   'roadmap',
        career,
        content:  `Career: ${career} - Required Tools & Technologies: ${data.tools.join(', ')}`,
        keywords: [career.toLowerCase(), 'tools', 'technologies', 'skills', 'software']
      });
    }
  });

  // 2. Study materials
  materialData.forEach(mat => {
    // Courses chunk
    if (mat.courses?.length) {
      const courseText = mat.courses.map(c =>
        `${c.title} on ${c.platform} (${c.level}, ${c.isFree ? 'Free' : 'Paid'})`
      ).join('; ');
      chunks.push({
        id:       `material_${mat.career}_courses`,
        source:   'study_material',
        career:   mat.career,
        content:  `Career: ${mat.career} - Recommended Courses: ${courseText}`,
        keywords: [mat.career.toLowerCase(), 'course', 'learn', 'certification', 'training']
      });
    }

    // Websites chunk
    if (mat.websites?.length) {
      const siteText = mat.websites.map(w => `${w.title}: ${w.description}`).join('; ');
      chunks.push({
        id:       `material_${mat.career}_websites`,
        source:   'study_material',
        career:   mat.career,
        content:  `Career: ${mat.career} - Useful Websites & Resources: ${siteText}`,
        keywords: [mat.career.toLowerCase(), 'website', 'resource', 'reference', 'documentation']
      });
    }
  });

  // 3. Career test knowledge (skills per domain)
  testData.forEach(test => {
    const skillsText = test.questions.map(q => `${q.skill}: ${q.question}`).join('; ');
    chunks.push({
      id:       `test_${test.category}_skills`,
      source:   'career_knowledge',
      career:   test.category,
      content:  `Career Domain: ${test.category} - Key Skills & Concepts: ${skillsText}`,
      keywords: [test.category.toLowerCase(), 'skill', 'knowledge', 'concept', 'test']
    });
  });

  // 4. General career comparison data
  const careerSalaries = {
    'Data Scientist': '$95K-$150K', 'Software Engineer': '$85K-$140K',
    'ML Engineer': '$110K-$170K', 'Cloud Architect': '$120K-$180K',
    'Cybersecurity Analyst': '$80K-$130K', 'Product Manager': '$100K-$160K',
    'UI/UX Designer': '$70K-$120K', 'Digital Marketing': '$55K-$100K'
  };
  chunks.push({
    id:       'career_salaries',
    source:   'career_data',
    career:   'general',
    content:  `Career Salary Comparison 2024: ${Object.entries(careerSalaries).map(([k,v]) => `${k}: ${v}`).join(', ')}`,
    keywords: ['salary', 'pay', 'income', 'earning', 'compensation', 'money']
  });

  return chunks;
};

// ── Initialize: build chunks + optionally embed them ─────────────────────────
const initialize = async () => {
  if (isInitialized) return;

  const chunks = buildChunks();

  if (isAIAvailable()) {
    // Embed all chunks (in batches to avoid rate limits)
    console.log(`🧠 RAG: Embedding ${chunks.length} knowledge chunks...`);
    const BATCH_SIZE = 10;
    for (let i = 0; i < chunks.length; i += BATCH_SIZE) {
      const batch = chunks.slice(i, i + BATCH_SIZE);
      await Promise.all(
        batch.map(async (chunk) => {
          try {
            chunk.embedding = await createEmbedding(chunk.content);
          } catch {
            chunk.embedding = null; // Fall back to keyword search
          }
        })
      );
    }
    console.log('✅ RAG: Knowledge base ready with embeddings');
  } else {
    console.log('ℹ️  RAG: Running in keyword-search mode (no OpenAI key)');
  }

  knowledgeBase = chunks;
  isInitialized = true;
};

// ── Keyword-based fallback search ─────────────────────────────────────────────
const keywordSearch = (query, topK = 4) => {
  const queryWords = query.toLowerCase().split(/\s+/);
  const scored = knowledgeBase.map(chunk => {
    const score = queryWords.reduce((acc, word) => {
      if (chunk.keywords.some(kw => kw.includes(word) || word.includes(kw))) acc += 2;
      if (chunk.content.toLowerCase().includes(word)) acc += 1;
      return acc;
    }, 0);
    return { ...chunk, score };
  });
  return scored
    .filter(c => c.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);
};

// ── Semantic search using embeddings ─────────────────────────────────────────
const semanticSearch = async (query, topK = 4) => {
  try {
    const queryEmbedding = await createEmbedding(query);
    const scored = knowledgeBase
      .filter(c => c.embedding)
      .map(chunk => ({
        ...chunk,
        score: cosineSimilarity(queryEmbedding, chunk.embedding)
      }));
    return scored
      .sort((a, b) => b.score - a.score)
      .slice(0, topK);
  } catch {
    return keywordSearch(query, topK);
  }
};

// ── Main retrieve function ────────────────────────────────────────────────────
const retrieve = async (query, topK = 4) => {
  if (!isInitialized) await initialize();

  const results = isAIAvailable()
    ? await semanticSearch(query, topK)
    : keywordSearch(query, topK);

  return results.map(r => ({
    source:         r.source,
    career:         r.career,
    content:        r.content,
    relevanceScore: r.score
  }));
};

// ── Format retrieved context for prompt injection ─────────────────────────────
const formatContext = (retrievedDocs) => {
  if (!retrievedDocs?.length) return '';
  return `\n\n--- RELEVANT CAREER KNOWLEDGE BASE ---\n${
    retrievedDocs.map((d, i) =>
      `[${i + 1}] Source: ${d.source} | Career: ${d.career}\n${d.content}`
    ).join('\n\n')
  }\n--- END KNOWLEDGE BASE ---\n`;
};

module.exports = { initialize, retrieve, formatContext };
