// Rule-based chatbot engine with OpenAI fallback
const { getRoadmap } = require('./roadmapData');

// Knowledge base for career-related Q&A
const knowledgeBase = [
  {
    patterns: ['data scientist', 'become data scientist', 'data science career'],
    response: `🎯 **How to Become a Data Scientist:**

**Required Skills:**
• Python, R, SQL
• Machine Learning & Statistics
• Data Visualization (Tableau, Power BI)
• Big Data tools (Spark, Hadoop)

**Recommended Path:**
1. Learn Python & Statistics (2-3 months)
2. Master ML algorithms with Scikit-learn (3-4 months)
3. Deep Learning with TensorFlow/PyTorch (3-4 months)
4. Build 5+ projects on Kaggle
5. Get IBM Data Science or Google certification

**Top Courses:** Andrew Ng's ML Course, Fast.ai, Kaggle Learn

💰 **Salary Range:** $95,000 - $150,000/year`
  },
  {
    patterns: ['software engineer', 'software developer', 'become developer', 'coding career'],
    response: `💻 **How to Become a Software Engineer:**

**Core Skills:**
• Programming (Python, Java, JavaScript)
• Data Structures & Algorithms
• System Design
• Version Control (Git)

**Learning Path:**
1. Pick a language and master fundamentals (2-3 months)
2. Study DSA and practice on LeetCode (3-4 months)
3. Learn web/mobile development (3-4 months)
4. Build 3-5 portfolio projects
5. Contribute to open source

**Best Resources:** CS50, The Odin Project, freeCodeCamp

💰 **Salary Range:** $85,000 - $140,000/year`
  },
  {
    patterns: ['cybersecurity', 'ethical hacking', 'security analyst', 'hacker'],
    response: `🔐 **Best Skills for Cybersecurity:**

**Technical Skills:**
• Network Security & TCP/IP
• Linux & Command Line
• Python for Security Automation
• Penetration Testing (Metasploit, Burp Suite)
• Cryptography & PKI

**Certifications to Get:**
1. CompTIA Security+ (Entry level)
2. CEH - Certified Ethical Hacker
3. OSCP - Offensive Security
4. CISSP (Advanced)

**Practice Platforms:** TryHackMe, Hack The Box, PicoCTF

💰 **Salary Range:** $80,000 - $130,000/year`
  },
  {
    patterns: ['machine learning', 'ml engineer', 'ai engineer', 'artificial intelligence'],
    response: `🤖 **Machine Learning Engineer Roadmap:**

**Must-Have Skills:**
• Python (NumPy, Pandas, Scikit-learn)
• Deep Learning (TensorFlow, PyTorch)
• Mathematics (Linear Algebra, Calculus, Stats)
• MLOps (Docker, Kubernetes, MLflow)
• Cloud ML (AWS SageMaker, GCP Vertex AI)

**Learning Path:**
1. Python + Math foundations (2-3 months)
2. Classical ML algorithms (3-4 months)
3. Deep Learning & Neural Networks (3-4 months)
4. MLOps & Production deployment (2-3 months)
5. Specialize in NLP/CV/RecSys

💰 **Salary Range:** $110,000 - $170,000/year`
  },
  {
    patterns: ['ui ux', 'ux designer', 'ui designer', 'product design'],
    response: `🎨 **UI/UX Design Career Guide:**

**Core Skills:**
• Figma, Adobe XD, Sketch
• User Research & Usability Testing
• Wireframing & Prototyping
• Design Systems & Component Libraries
• HTML/CSS basics (helpful)

**Portfolio Must-Haves:**
• 3-5 detailed case studies
• Show your design process (research → wireframe → prototype → final)
• Include mobile and web designs

**Best Resources:** Google UX Design Certificate, Interaction Design Foundation, Figma Community

💰 **Salary Range:** $70,000 - $120,000/year`
  },
  {
    patterns: ['digital marketing', 'marketing career', 'seo', 'social media marketing'],
    response: `📱 **Digital Marketing Career Path:**

**Key Skills:**
• SEO & Content Marketing
• Google Ads & Facebook Ads
• Email Marketing (Mailchimp, HubSpot)
• Analytics (Google Analytics, Mixpanel)
• Social Media Strategy

**Certifications:**
• Google Digital Marketing Certificate
• HubSpot Marketing Certification
• Facebook Blueprint
• Google Analytics Certification

**Start Here:** Create a blog, run small ad campaigns, build a social media presence

💰 **Salary Range:** $55,000 - $100,000/year`
  },
  {
    patterns: ['cloud', 'aws', 'azure', 'devops', 'cloud architect'],
    response: `☁️ **Cloud & DevOps Career Guide:**

**Essential Skills:**
• AWS, Azure, or GCP
• Docker & Kubernetes
• Infrastructure as Code (Terraform, Ansible)
• CI/CD Pipelines (Jenkins, GitHub Actions)
• Linux & Networking

**Certification Path:**
1. AWS Cloud Practitioner (Start here)
2. AWS Solutions Architect Associate
3. AWS Solutions Architect Professional
4. Kubernetes CKA/CKAD

**Practice:** Build projects on AWS Free Tier, contribute to DevOps open source

💰 **Salary Range:** $100,000 - $180,000/year`
  },
  {
    patterns: ['best career', 'highest paying', 'top careers', 'future careers', 'in demand'],
    response: `🚀 **Top In-Demand Careers for 2024-2030:**

**Tech Careers (Highest Growth):**
1. 🤖 AI/ML Engineer - $110K-$170K
2. ☁️ Cloud Architect - $120K-$180K
3. 🔐 Cybersecurity Analyst - $80K-$130K
4. 💻 Software Engineer - $85K-$140K
5. 📊 Data Scientist - $95K-$150K

**Non-Tech High Growth:**
6. 🎨 UX Designer - $70K-$120K
7. 📱 Digital Marketer - $55K-$100K
8. 📦 Product Manager - $100K-$160K

**Emerging Fields:**
• Blockchain Developer
• Robotics Engineer
• Environmental Scientist

All these careers have 20-35% projected growth through 2030!`
  },
  {
    patterns: ['skills to learn', 'what skills', 'important skills', 'future skills'],
    response: `💡 **Most Important Skills to Learn in 2024:**

**Technical Skills:**
• Python (used in AI, data, automation)
• Cloud Computing (AWS/Azure/GCP)
• AI & Machine Learning basics
• Cybersecurity fundamentals
• Data Analysis (SQL, Excel, Tableau)

**Soft Skills (Equally Important!):**
• Critical Thinking & Problem Solving
• Communication & Presentation
• Adaptability & Continuous Learning
• Collaboration & Teamwork
• Project Management

**Emerging Tech to Watch:**
• Generative AI & Prompt Engineering
• Web3 & Blockchain
• AR/VR Development
• Quantum Computing basics

Start with Python + one cloud platform for maximum career flexibility!`
  },
  {
    patterns: ['salary', 'how much', 'pay', 'income', 'earning'],
    response: `💰 **Career Salary Guide (US Market 2024):**

| Career | Entry Level | Mid Level | Senior |
|--------|-------------|-----------|--------|
| ML Engineer | $90K | $130K | $170K+ |
| Cloud Architect | $100K | $140K | $180K+ |
| Software Engineer | $75K | $110K | $150K+ |
| Data Scientist | $80K | $115K | $150K+ |
| Cybersecurity | $70K | $100K | $130K+ |
| Product Manager | $85K | $120K | $160K+ |
| UX Designer | $60K | $90K | $120K+ |
| Digital Marketer | $45K | $70K | $100K+ |

*Salaries vary by location, company size, and experience*
*Tech hubs (SF, NYC, Seattle) pay 30-50% more*`
  },
  {
    patterns: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'greetings'],
    response: `👋 **Hello! Welcome to Career Pilot AI!**

I'm your AI career guidance assistant. I can help you with:

• 🎯 Career path recommendations
• 📚 Learning roadmaps for any career
• 💡 Skills you need to develop
• 💰 Salary information
• 🏆 Certification guidance
• 🔍 Industry insights

**Try asking me:**
- "How to become a Data Scientist?"
- "Best skills for cybersecurity?"
- "What are the highest paying careers?"
- "Roadmap for software engineering?"

What would you like to explore today?`
  },
  {
    patterns: ['thank', 'thanks', 'helpful', 'great', 'awesome'],
    response: `😊 You're welcome! I'm glad I could help!

Feel free to ask me anything else about:
• Career paths and roadmaps
• Skills to learn
• Certifications to get
• Industry trends

Remember: The best career is one that aligns with your **skills + interests + values**. 

Good luck on your career journey! 🚀`
  }
];

// Find best matching response from knowledge base
const findRuleBasedResponse = (userMessage) => {
  const message = userMessage.toLowerCase();

  for (const entry of knowledgeBase) {
    for (const pattern of entry.patterns) {
      if (message.includes(pattern)) {
        return entry.response;
      }
    }
  }

  // Check for roadmap requests
  const roadmapMatch = message.match(/roadmap for (.+)|how to become (.+)|path to (.+)/);
  if (roadmapMatch) {
    const careerName = (roadmapMatch[1] || roadmapMatch[2] || roadmapMatch[3]).trim();
    const formattedCareer = careerName.split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');

    const roadmap = getRoadmap(formattedCareer);
    if (roadmap) {
      const stepsText = roadmap.steps.map(s =>
        `**Step ${s.step}: ${s.title}** (${s.duration})\n${s.description}`
      ).join('\n\n');

      return `🗺️ **Career Roadmap: ${formattedCareer}**\n\n${roadmap.description}\n\n${stepsText}\n\n**Tools to Learn:** ${roadmap.tools ? roadmap.tools.join(', ') : 'Industry-standard tools'}\n\n💰 **Salary:** ${roadmap.salary || 'Varies by experience'}`;
    }
  }

  // Default response
  return `🤔 I'm not sure about that specific query, but I can help you with:

• **Career Roadmaps** - "How to become a [career]?"
• **Skills Guidance** - "Best skills for [field]?"
• **Salary Info** - "What's the salary for [career]?"
• **Top Careers** - "What are the best careers in tech?"

Try rephrasing your question or ask about a specific career path!`;
};

// Main chatbot function with OpenAI fallback
const getChatbotResponse = async (userMessage, conversationHistory = []) => {
  // Try OpenAI first if API key is available
  if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your_openai_api_key_here') {
    try {
      const OpenAI = require('openai');
      const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

      const messages = [
        {
          role: 'system',
          content: `You are Career Pilot AI, an expert career guidance counselor. You help students and professionals choose the right career path. 
          Provide specific, actionable advice about:
          - Career paths and requirements
          - Skills to learn and certifications to get
          - Learning roadmaps with timelines
          - Salary expectations
          - Industry trends
          Keep responses concise, structured with bullet points, and encouraging.`
        },
        ...conversationHistory.slice(-6), // Keep last 6 messages for context
        { role: 'user', content: userMessage }
      ];

      const completion = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages,
        max_tokens: 500,
        temperature: 0.7
      });

      return {
        response: completion.choices[0].message.content,
        source: 'openai'
      };
    } catch (error) {
      console.log('OpenAI fallback to rule-based:', error.message);
    }
  }

  // Rule-based fallback
  return {
    response: findRuleBasedResponse(userMessage),
    source: 'rule-based'
  };
};

module.exports = { getChatbotResponse, findRuleBasedResponse };
