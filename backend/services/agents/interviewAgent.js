/**
 * Mock Interview Agent
 * Generates role-specific questions, evaluates answers,
 * and produces detailed feedback reports.
 */
const { chatCompletion, isAIAvailable } = require('../aiService');

// ── Question bank for fallback (no API key) ───────────────────────────────────
const QUESTION_BANK = {
  'Frontend Developer': {
    technical: [
      { q: 'Explain the difference between var, let, and const in JavaScript.', topic: 'JavaScript', difficulty: 'easy' },
      { q: 'What is the Virtual DOM in React and why is it used?', topic: 'React', difficulty: 'medium' },
      { q: 'How does CSS specificity work? Give an example.', topic: 'CSS', difficulty: 'easy' },
      { q: 'What are React hooks? Explain useState and useEffect.', topic: 'React', difficulty: 'medium' },
      { q: 'Explain the event loop in JavaScript.', topic: 'JavaScript', difficulty: 'hard' }
    ],
    hr: [
      { q: 'Tell me about yourself and your journey into frontend development.', topic: 'Introduction', difficulty: 'easy' },
      { q: 'Describe a challenging project you worked on and how you overcame obstacles.', topic: 'Problem Solving', difficulty: 'medium' },
      { q: 'Where do you see yourself in 5 years?', topic: 'Career Goals', difficulty: 'easy' }
    ]
  },
  'Data Scientist': {
    technical: [
      { q: 'Explain the difference between supervised and unsupervised learning.', topic: 'ML Fundamentals', difficulty: 'easy' },
      { q: 'What is overfitting and how do you prevent it?', topic: 'Model Training', difficulty: 'medium' },
      { q: 'Explain the bias-variance tradeoff.', topic: 'Statistics', difficulty: 'hard' },
      { q: 'What is the difference between L1 and L2 regularization?', topic: 'Regularization', difficulty: 'medium' },
      { q: 'How would you handle missing data in a dataset?', topic: 'Data Preprocessing', difficulty: 'easy' }
    ],
    hr: [
      { q: 'Tell me about a data project you are most proud of.', topic: 'Experience', difficulty: 'easy' },
      { q: 'How do you communicate complex findings to non-technical stakeholders?', topic: 'Communication', difficulty: 'medium' }
    ]
  },
  'Software Engineer': {
    technical: [
      { q: 'What is the time complexity of binary search?', topic: 'Algorithms', difficulty: 'easy' },
      { q: 'Explain the SOLID principles in OOP.', topic: 'OOP', difficulty: 'medium' },
      { q: 'What is the difference between a stack and a queue?', topic: 'Data Structures', difficulty: 'easy' },
      { q: 'Explain REST API design principles.', topic: 'System Design', difficulty: 'medium' },
      { q: 'What is a deadlock and how do you prevent it?', topic: 'Concurrency', difficulty: 'hard' }
    ],
    hr: [
      { q: 'Describe your experience working in an Agile team.', topic: 'Teamwork', difficulty: 'easy' },
      { q: 'How do you handle code reviews and feedback?', topic: 'Collaboration', difficulty: 'easy' }
    ]
  }
};

const DEFAULT_QUESTIONS = {
  technical: [
    { q: 'Describe your technical background and main skills.', topic: 'Background', difficulty: 'easy' },
    { q: 'What programming languages are you most comfortable with?', topic: 'Skills', difficulty: 'easy' },
    { q: 'Explain a complex technical problem you solved recently.', topic: 'Problem Solving', difficulty: 'medium' }
  ],
  hr: [
    { q: 'Tell me about yourself.', topic: 'Introduction', difficulty: 'easy' },
    { q: 'Why are you interested in this role?', topic: 'Motivation', difficulty: 'easy' },
    { q: 'What are your greatest strengths and weaknesses?', topic: 'Self-Awareness', difficulty: 'medium' }
  ]
};

// ── Generate interview questions ──────────────────────────────────────────────
const generateQuestions = async ({ role, level = 'junior', type = 'mixed', count = 10 }) => {
  if (isAIAvailable()) {
    try {
      const prompt = `Generate ${count} interview questions for a ${level} ${role} position.
Type: ${type} (${type === 'mixed' ? 'mix of technical and HR/behavioral' : type})
Format each question as JSON array:
[{"question": "...", "type": "technical|hr|behavioral", "difficulty": "easy|medium|hard", "topic": "...", "expectedTime": 120}]
Only return the JSON array, no other text.`;

      const result = await chatCompletion({
        messages:    [{ role: 'user', content: prompt }],
        temperature: 0.8,
        maxTokens:   1000,
        useCache:    false
      });

      const parsed = JSON.parse(result.content.trim());
      return parsed.map((q, i) => ({ index: i, question: q.question, type: q.type, difficulty: q.difficulty, topic: q.topic, expectedTime: q.expectedTime || 120 }));
    } catch (err) {
      console.error('Question generation error:', err.message);
    }
  }

  // Fallback: use question bank
  const bank = QUESTION_BANK[role] || DEFAULT_QUESTIONS;
  const techQs = (bank.technical || []).slice(0, type === 'hr' ? 0 : Math.ceil(count * 0.6));
  const hrQs   = (bank.hr || []).slice(0, type === 'technical' ? 0 : Math.floor(count * 0.4));
  const all    = [...techQs, ...hrQs].slice(0, count);

  return all.map((q, i) => ({
    index:        i,
    question:     q.q,
    type:         techQs.includes(q) ? 'technical' : 'hr',
    difficulty:   q.difficulty,
    topic:        q.topic,
    expectedTime: 120
  }));
};

// ── Evaluate a single answer ──────────────────────────────────────────────────
const evaluateAnswer = async ({ question, answer, role, questionType }) => {
  if (!answer?.trim()) {
    return {
      score: 0, communication: 0, technicalAccuracy: 0, clarity: 0, confidence: 0, problemSolving: 0,
      feedback: 'No answer provided.',
      idealAnswer: 'Please provide an answer to receive feedback.',
      strengths: [], improvements: ['Provide a complete answer']
    };
  }

  if (isAIAvailable()) {
    try {
      const prompt = `Evaluate this interview answer for a ${role} position.

Question: ${question}
Question Type: ${questionType}
Candidate's Answer: ${answer}

Provide evaluation as JSON:
{
  "score": <0-10>,
  "communication": <0-10>,
  "technicalAccuracy": <0-10>,
  "clarity": <0-10>,
  "confidence": <0-10>,
  "problemSolving": <0-10>,
  "feedback": "<2-3 sentence feedback>",
  "idealAnswer": "<brief ideal answer>",
  "strengths": ["<strength1>", "<strength2>"],
  "improvements": ["<improvement1>", "<improvement2>"],
  "followUpQuestion": "<relevant follow-up question>"
}
Only return the JSON object.`;

      const result = await chatCompletion({
        messages:    [{ role: 'user', content: prompt }],
        temperature: 0.3,
        maxTokens:   500,
        useCache:    false
      });

      return JSON.parse(result.content.trim());
    } catch (err) {
      console.error('Answer evaluation error:', err.message);
    }
  }

  // Fallback: basic heuristic scoring
  const wordCount = answer.trim().split(/\s+/).length;
  const score = Math.min(10, Math.max(3, Math.floor(wordCount / 10)));
  return {
    score,
    communication:     score,
    technicalAccuracy: questionType === 'technical' ? Math.max(3, score - 1) : score,
    clarity:           score,
    confidence:        score,
    problemSolving:    score,
    feedback:          `Your answer has ${wordCount} words. ${wordCount < 30 ? 'Try to elaborate more with specific examples.' : 'Good level of detail provided.'}`,
    idealAnswer:       'A strong answer includes specific examples, technical details, and demonstrates problem-solving ability.',
    strengths:         wordCount > 50 ? ['Provided detailed response'] : [],
    improvements:      wordCount < 30 ? ['Add more specific examples', 'Elaborate on technical details'] : ['Consider adding more structure'],
    followUpQuestion:  'Can you elaborate on a specific example from your experience?'
  };
};

// ── Generate final interview report ──────────────────────────────────────────
const generateReport = async ({ role, answers, config: interviewConfig }) => {
  const avgScore = answers.reduce((sum, a) => sum + (a.evaluation?.score || 0), 0) / (answers.length || 1);
  const overallScore = Math.round(avgScore * 10);

  const performanceLevel =
    overallScore >= 80 ? 'excellent' :
    overallScore >= 60 ? 'good' :
    overallScore >= 40 ? 'average' : 'poor';

  if (isAIAvailable() && answers.length > 0) {
    try {
      const answersText = answers.map((a, i) =>
        `Q${i+1} [${a.questionType}]: ${a.question}\nAnswer: ${a.userAnswer?.slice(0, 200)}\nScore: ${a.evaluation?.score}/10`
      ).join('\n\n');

      const prompt = `Generate a comprehensive interview report for a ${role} candidate.

Interview Summary:
${answersText}

Overall Score: ${overallScore}/100
Performance Level: ${performanceLevel}

Provide report as JSON:
{
  "summary": "<3-4 sentence overall assessment>",
  "strengths": ["<strength1>", "<strength2>", "<strength3>"],
  "weaknesses": ["<weakness1>", "<weakness2>"],
  "topicsToStudy": ["<topic1>", "<topic2>", "<topic3>"],
  "recommendedCourses": ["<course1>", "<course2>"],
  "nextSteps": ["<step1>", "<step2>", "<step3>"]
}
Only return the JSON object.`;

      const result = await chatCompletion({
        messages:    [{ role: 'user', content: prompt }],
        temperature: 0.5,
        maxTokens:   600,
        useCache:    false
      });

      const reportData = JSON.parse(result.content.trim());
      return {
        overallScore,
        performanceLevel,
        ...reportData,
        scoreBreakdown: {
          technical:     Math.round(answers.filter(a => a.questionType === 'technical').reduce((s, a) => s + (a.evaluation?.technicalAccuracy || 0), 0) / Math.max(1, answers.filter(a => a.questionType === 'technical').length) * 10),
          communication: Math.round(answers.reduce((s, a) => s + (a.evaluation?.communication || 0), 0) / Math.max(1, answers.length) * 10),
          problemSolving:Math.round(answers.reduce((s, a) => s + (a.evaluation?.problemSolving || 0), 0) / Math.max(1, answers.length) * 10),
          confidence:    Math.round(answers.reduce((s, a) => s + (a.evaluation?.confidence || 0), 0) / Math.max(1, answers.length) * 10),
          clarity:       Math.round(answers.reduce((s, a) => s + (a.evaluation?.clarity || 0), 0) / Math.max(1, answers.length) * 10)
        },
        generatedAt: new Date()
      };
    } catch (err) {
      console.error('Report generation error:', err.message);
    }
  }

  // Fallback report
  return {
    overallScore,
    performanceLevel,
    summary: `You completed the ${role} interview with an overall score of ${overallScore}/100. ${performanceLevel === 'good' || performanceLevel === 'excellent' ? 'Strong performance overall.' : 'There is room for improvement in several areas.'}`,
    strengths:          ['Completed all questions', 'Showed willingness to engage'],
    weaknesses:         ['Could provide more detailed technical answers', 'Practice with more examples'],
    topicsToStudy:      ['Core technical concepts', 'System design', 'Behavioral interview techniques'],
    recommendedCourses: ['LeetCode for DSA practice', 'System Design Primer', 'Behavioral Interview Guide'],
    nextSteps:          ['Practice 2-3 mock interviews per week', 'Study weak topic areas', 'Build portfolio projects'],
    scoreBreakdown:     { technical: overallScore, communication: overallScore, problemSolving: overallScore, confidence: overallScore, clarity: overallScore },
    generatedAt:        new Date()
  };
};

module.exports = { generateQuestions, evaluateAnswer, generateReport };
