/**
 * Skill Gap Analysis Agent
 * Analyzes user's current skills vs target career requirements
 * and generates a prioritized learning plan.
 */
const { chatCompletion, isAIAvailable } = require('../aiService');
const { retrieve, formatContext }       = require('../ragService');

const SYSTEM_PROMPT = `You are a Skill Gap Analysis specialist at Career Pilot AI.
Your job is to:
1. Identify the exact skills required for the target career
2. Compare with the user's current skills
3. Identify gaps (missing skills)
4. Prioritize which gaps to fill first (high/medium/low priority)
5. Estimate time to fill each gap
6. Recommend specific resources for each skill

Output format:
- Be structured with clear sections
- Use priority levels: 🔴 Critical | 🟡 Important | 🟢 Nice-to-have
- Include time estimates (e.g., "2-4 weeks")
- Recommend specific courses, books, or platforms
- Be realistic and encouraging`;

const run = async ({ targetCareer, currentSkills = [], userMessage = '' }) => {
  const query = `skill gap analysis for ${targetCareer} with skills: ${currentSkills.join(', ')}`;
  const retrievedDocs = await retrieve(query, 5);
  const ragContext    = formatContext(retrievedDocs);

  const prompt = userMessage ||
    `Perform a detailed skill gap analysis for someone who wants to become a ${targetCareer}.
     Their current skills are: ${currentSkills.length ? currentSkills.join(', ') : 'none specified'}.
     Identify gaps, prioritize them, and create a learning plan.`;

  if (isAIAvailable()) {
    try {
      const result = await chatCompletion({
        messages:    [{ role: 'user', content: prompt }],
        systemPrompt: SYSTEM_PROMPT + (ragContext || ''),
        temperature:  0.6,
        maxTokens:    700,
        useCache:     true
      });
      return {
        content:    result.content,
        agent:      'skill_gap',
        source:     'openai',
        ragUsed:    true,
        tokenUsage: { totalTokens: result.totalTokens }
      };
    } catch (err) {
      console.error('Skill gap agent error:', err.message);
    }
  }

  // Fallback: structured rule-based skill gap
  const content = generateRuleBasedSkillGap(targetCareer, currentSkills, retrievedDocs);
  return { content, agent: 'skill_gap', source: 'rule_based', ragUsed: retrievedDocs.length > 0 };
};

const generateRuleBasedSkillGap = (career, currentSkills, docs) => {
  const careerSkillMap = {
    'Data Scientist':    ['Python', 'Statistics', 'Machine Learning', 'SQL', 'Data Visualization', 'TensorFlow'],
    'Software Engineer': ['JavaScript', 'Data Structures', 'Algorithms', 'Git', 'System Design', 'SQL'],
    'ML Engineer':       ['Python', 'TensorFlow', 'PyTorch', 'MLOps', 'Docker', 'Mathematics'],
    'Cybersecurity':     ['Networking', 'Linux', 'Python', 'Ethical Hacking', 'Cryptography', 'SIEM'],
    'UI/UX Designer':    ['Figma', 'User Research', 'Prototyping', 'HTML/CSS', 'Design Systems'],
    'Cloud Architect':   ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'Networking', 'Linux']
  };

  const required = careerSkillMap[career] || ['Programming', 'Problem Solving', 'Communication'];
  const userSkillsLower = currentSkills.map(s => s.toLowerCase());
  const gaps = required.filter(s => !userSkillsLower.some(us => us.includes(s.toLowerCase())));
  const have = required.filter(s => userSkillsLower.some(us => us.includes(s.toLowerCase())));

  return `## 🎯 Skill Gap Analysis: ${career}

**✅ Skills You Have (${have.length}/${required.length}):**
${have.map(s => `• ${s}`).join('\n') || '• None identified yet'}

**🔴 Critical Gaps to Fill (${gaps.length}):**
${gaps.slice(0, 3).map(s => `• ${s} — Start immediately`).join('\n')}

**🟡 Important Skills:**
${gaps.slice(3).map(s => `• ${s}`).join('\n') || '• You\'re on track!'}

**📅 Estimated Timeline:** ${gaps.length > 3 ? '6-12 months' : '3-6 months'} to job-ready

**🚀 Recommended Next Step:**
Start with ${gaps[0] || 'building projects'} — it's the most in-demand skill for ${career} roles.`;
};

module.exports = { run };
