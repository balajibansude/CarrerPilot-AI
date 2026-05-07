// ─── Dynamic Roadmap Generator ────────────────────────────────────────────────
// Generates a personalized roadmap based on category + weak skills

// Skill → learning resources mapping
const skillResources = {
  // Engineering
  'Computer Fundamentals': {
    topics: ['How computers work', 'Binary & number systems', 'CPU, RAM, Storage', 'Operating systems basics'],
    tools: ['CS50 Sandbox', 'Scratch', 'Replit'],
    platforms: ['CS50 (Harvard)', 'Khan Academy Computing', 'GeeksforGeeks']
  },
  'Web Development': {
    topics: ['HTML structure & semantics', 'CSS styling & Flexbox', 'JavaScript basics', 'Responsive design'],
    tools: ['VS Code', 'Chrome DevTools', 'CodePen'],
    platforms: ['freeCodeCamp', 'The Odin Project', 'MDN Web Docs']
  },
  'Data Structures': {
    topics: ['Arrays & Strings', 'Linked Lists', 'Stacks & Queues', 'Trees & Graphs', 'Hash Tables'],
    tools: ['Python', 'Java', 'Visualgo (visualizer)'],
    platforms: ['LeetCode', 'GeeksforGeeks', 'HackerRank']
  },
  'Algorithms': {
    topics: ['Sorting algorithms', 'Searching algorithms', 'Recursion', 'Dynamic Programming', 'Big-O notation'],
    tools: ['Python', 'C++', 'Algorithm Visualizer'],
    platforms: ['LeetCode', 'Codeforces', 'HackerRank']
  },
  'Object-Oriented Programming': {
    topics: ['Classes & Objects', 'Encapsulation', 'Inheritance', 'Polymorphism', 'Abstraction'],
    tools: ['Java', 'Python', 'C++'],
    platforms: ['Udemy OOP Course', 'GeeksforGeeks', 'Codecademy']
  },
  // Medical
  'Medical Specializations': {
    topics: ['Overview of medical specialties', 'Cardiology basics', 'Neurology fundamentals', 'Pathology introduction'],
    tools: ['Anki flashcards', 'Osmosis', 'Amboss'],
    platforms: ['Khan Academy Medicine', 'Coursera Medical Courses', 'Medscape']
  },
  'Human Physiology': {
    topics: ['Cell biology', 'Organ systems', 'Homeostasis', 'Nervous system', 'Endocrine system'],
    tools: ['Visible Body app', 'Anki', '3D anatomy models'],
    platforms: ['Khan Academy', 'Coursera Physiology', 'OpenStax']
  },
  'Human Anatomy': {
    topics: ['Skeletal system', 'Muscular system', 'Cardiovascular system', 'Digestive system', 'Respiratory system'],
    tools: ['Complete Anatomy app', 'Anki', 'Gray\'s Anatomy'],
    platforms: ['Coursera Anatomy', 'Khan Academy', 'Teach Me Anatomy']
  },
  'Biochemistry & Genetics': {
    topics: ['DNA structure & replication', 'Protein synthesis', 'Enzymes & metabolism', 'Genetic inheritance', 'Mutations'],
    tools: ['NCBI tools', 'Anki', 'Molecular visualization software'],
    platforms: ['Khan Academy Biochemistry', 'Coursera Genetics', 'PubMed']
  },
  // Business
  'Financial Analysis': {
    topics: ['Financial ratios', 'ROI & ROE', 'Profit & Loss analysis', 'Valuation methods', 'Investment analysis'],
    tools: ['Excel', 'Bloomberg', 'Google Finance'],
    platforms: ['Investopedia', 'Coursera Finance', 'CFA Institute']
  },
  'Business Strategy': {
    topics: ['SWOT analysis', 'Porter\'s Five Forces', 'Business model canvas', 'Competitive analysis', 'Strategic planning'],
    tools: ['Miro', 'Notion', 'Canva'],
    platforms: ['Harvard Business Review', 'Coursera Strategy', 'edX Business']
  },
  'Marketing Fundamentals': {
    topics: ['4Ps of marketing', 'Market segmentation', 'Consumer behavior', 'Brand strategy', 'Digital marketing basics'],
    tools: ['Google Analytics', 'HubSpot', 'Canva'],
    platforms: ['HubSpot Academy', 'Google Digital Garage', 'Coursera Marketing']
  },
  'Business Models': {
    topics: ['B2B vs B2C', 'SaaS model', 'Marketplace model', 'Subscription model', 'Freemium model'],
    tools: ['Business Model Canvas', 'Lean Canvas', 'Notion'],
    platforms: ['Strategyzer', 'Coursera Entrepreneurship', 'Y Combinator resources']
  },
  'Accounting & Finance': {
    topics: ['Income statement', 'Balance sheet', 'Cash flow statement', 'Bookkeeping basics', 'Tax fundamentals'],
    tools: ['QuickBooks', 'Excel', 'Tally'],
    platforms: ['Coursera Accounting', 'Khan Academy Finance', 'Investopedia']
  },
  // Cybersecurity
  'Network Security': {
    topics: ['TCP/IP fundamentals', 'Firewalls & IDS', 'VPN & encryption', 'Network protocols', 'Packet analysis'],
    tools: ['Wireshark', 'Nmap', 'Cisco Packet Tracer'],
    platforms: ['TryHackMe', 'Cisco NetAcad', 'CompTIA Network+']
  },
  'Social Engineering': {
    topics: ['Phishing techniques', 'Pretexting', 'Baiting attacks', 'Vishing & smishing', 'Security awareness'],
    tools: ['GoPhish', 'SET (Social Engineering Toolkit)', 'Awareness training platforms'],
    platforms: ['TryHackMe', 'Cybrary', 'SANS Security Awareness']
  },
  'Web Application Security': {
    topics: ['OWASP Top 10', 'SQL injection', 'XSS attacks', 'CSRF', 'Authentication vulnerabilities'],
    tools: ['Burp Suite', 'OWASP ZAP', 'SQLmap'],
    platforms: ['OWASP', 'PortSwigger Web Academy', 'HackTheBox']
  },
  'Identity & Access Management': {
    topics: ['Authentication vs Authorization', 'MFA & 2FA', 'OAuth & OpenID', 'Role-based access control', 'Zero trust model'],
    tools: ['Okta', 'Azure AD', 'Auth0'],
    platforms: ['Coursera IAM', 'SANS Institute', 'Cybrary']
  },
  // Arts
  'Color Theory': {
    topics: ['Primary, secondary, tertiary colors', 'Color wheel', 'Complementary colors', 'Color psychology', 'Color in branding'],
    tools: ['Adobe Color', 'Coolors.co', 'Paletton'],
    platforms: ['Canva Design School', 'Coursera Graphic Design', 'YouTube tutorials']
  },
  'Design Principles': {
    topics: ['Balance & alignment', 'Contrast & hierarchy', 'Repetition & pattern', 'Proximity', 'White space'],
    tools: ['Figma', 'Adobe XD', 'Canva'],
    platforms: ['Interaction Design Foundation', 'Coursera UX Design', 'Nielsen Norman Group']
  },
  'Art History': {
    topics: ['Renaissance art', 'Impressionism', 'Modern art movements', 'Contemporary art', 'Art criticism'],
    tools: ['Google Arts & Culture', 'Museum virtual tours', 'Art books'],
    platforms: ['Khan Academy Art History', 'Coursera Art', 'Smarthistory']
  },
  'Typography': {
    topics: ['Font families & classification', 'Kerning & leading', 'Hierarchy in type', 'Readability principles', 'Web typography'],
    tools: ['Google Fonts', 'Adobe Fonts', 'Figma'],
    platforms: ['Typewolf', 'I Love Typography', 'Coursera Graphic Design']
  }
};

// Category → full roadmap structure (dynamic based on weak skills)
const categoryRoadmaps = {
  Engineering: {
    beginner: [
      {
        step: 1, title: 'Computer Fundamentals',
        description: 'Understand how computers work, basic hardware, and operating systems.',
        skills: ['Computer Fundamentals'],
        duration: '2–3 weeks'
      },
      {
        step: 2, title: 'Programming Basics',
        description: 'Learn your first programming language — Python or C. Focus on variables, loops, functions.',
        skills: ['Object-Oriented Programming'],
        duration: '4–6 weeks'
      }
    ],
    intermediate: [
      {
        step: 3, title: 'Data Structures & Algorithms',
        description: 'Master arrays, linked lists, trees, sorting, and searching algorithms.',
        skills: ['Data Structures', 'Algorithms'],
        duration: '6–8 weeks'
      },
      {
        step: 4, title: 'Web Development',
        description: 'Build websites using HTML, CSS, JavaScript. Learn a framework like React.',
        skills: ['Web Development'],
        duration: '6–8 weeks'
      }
    ],
    advanced: [
      {
        step: 5, title: 'Build Real Projects',
        description: 'Create 3–5 portfolio projects. Contribute to open source on GitHub.',
        skills: [],
        duration: '2–3 months'
      },
      {
        step: 6, title: 'Internships & Job Prep',
        description: 'Apply for internships, practice LeetCode, prepare for technical interviews.',
        skills: [],
        duration: 'Ongoing'
      }
    ]
  },
  Medical: {
    beginner: [
      {
        step: 1, title: 'Biology & Chemistry Foundations',
        description: 'Strengthen your understanding of cell biology, organic chemistry, and biochemistry.',
        skills: ['Biochemistry & Genetics'],
        duration: '4–6 weeks'
      },
      {
        step: 2, title: 'Human Anatomy',
        description: 'Study all major organ systems — skeletal, muscular, cardiovascular, and nervous.',
        skills: ['Human Anatomy'],
        duration: '6–8 weeks'
      }
    ],
    intermediate: [
      {
        step: 3, title: 'Human Physiology',
        description: 'Understand how body systems function and interact with each other.',
        skills: ['Human Physiology'],
        duration: '6–8 weeks'
      },
      {
        step: 4, title: 'Medical Specializations Overview',
        description: 'Explore different medical fields — cardiology, neurology, surgery, pediatrics.',
        skills: ['Medical Specializations'],
        duration: '4–6 weeks'
      }
    ],
    advanced: [
      {
        step: 5, title: 'Clinical Practice & Research',
        description: 'Shadow doctors, participate in clinical rotations, and read medical research papers.',
        skills: [],
        duration: '3–6 months'
      },
      {
        step: 6, title: 'Entrance Exam Preparation',
        description: 'Prepare for NEET, USMLE, or relevant medical entrance exams.',
        skills: [],
        duration: 'Ongoing'
      }
    ]
  },
  Business: {
    beginner: [
      {
        step: 1, title: 'Business Fundamentals',
        description: 'Learn core business concepts — supply & demand, market types, business models.',
        skills: ['Business Models'],
        duration: '2–3 weeks'
      },
      {
        step: 2, title: 'Accounting & Finance Basics',
        description: 'Understand financial statements, bookkeeping, and basic financial analysis.',
        skills: ['Accounting & Finance', 'Financial Analysis'],
        duration: '4–6 weeks'
      }
    ],
    intermediate: [
      {
        step: 3, title: 'Marketing & Strategy',
        description: 'Study marketing principles, SWOT analysis, competitive strategy, and branding.',
        skills: ['Marketing Fundamentals', 'Business Strategy'],
        duration: '4–6 weeks'
      },
      {
        step: 4, title: 'Digital Business Skills',
        description: 'Learn digital marketing, e-commerce, data analytics for business decisions.',
        skills: [],
        duration: '4–6 weeks'
      }
    ],
    advanced: [
      {
        step: 5, title: 'Entrepreneurship & Leadership',
        description: 'Start a small project or business. Learn leadership, team management, and pitching.',
        skills: [],
        duration: '2–3 months'
      },
      {
        step: 6, title: 'Certifications & Networking',
        description: 'Get MBA, CFA, or PMP certifications. Build your professional network on LinkedIn.',
        skills: [],
        duration: 'Ongoing'
      }
    ]
  },
  Cybersecurity: {
    beginner: [
      {
        step: 1, title: 'Networking Fundamentals',
        description: 'Learn TCP/IP, DNS, HTTP, firewalls, and how the internet works.',
        skills: ['Network Security'],
        duration: '3–4 weeks'
      },
      {
        step: 2, title: 'Linux & Command Line',
        description: 'Master Linux terminal, file permissions, processes, and scripting.',
        skills: [],
        duration: '2–3 weeks'
      }
    ],
    intermediate: [
      {
        step: 3, title: 'Security Concepts & Threats',
        description: 'Study attack types — phishing, SQL injection, XSS, social engineering.',
        skills: ['Social Engineering', 'Web Application Security', 'Identity & Access Management'],
        duration: '4–6 weeks'
      },
      {
        step: 4, title: 'Ethical Hacking & Pen Testing',
        description: 'Practice on TryHackMe and HackTheBox. Learn Metasploit, Burp Suite, Nmap.',
        skills: [],
        duration: '6–8 weeks'
      }
    ],
    advanced: [
      {
        step: 5, title: 'Certifications',
        description: 'Earn CompTIA Security+, CEH, or OSCP certifications.',
        skills: [],
        duration: '2–4 months'
      },
      {
        step: 6, title: 'Specialize & Build Portfolio',
        description: 'Choose a specialization: SOC Analyst, Pen Tester, or Cloud Security.',
        skills: [],
        duration: 'Ongoing'
      }
    ]
  },
  Arts: {
    beginner: [
      {
        step: 1, title: 'Design Fundamentals',
        description: 'Learn color theory, typography, composition, and visual hierarchy.',
        skills: ['Color Theory', 'Typography', 'Design Principles'],
        duration: '3–4 weeks'
      },
      {
        step: 2, title: 'Art History & Movements',
        description: 'Study major art movements and influential artists to build creative context.',
        skills: ['Art History'],
        duration: '2–3 weeks'
      }
    ],
    intermediate: [
      {
        step: 3, title: 'Design Tools Mastery',
        description: 'Become proficient in Figma, Adobe Photoshop, Illustrator, and Canva.',
        skills: [],
        duration: '4–6 weeks'
      },
      {
        step: 4, title: 'UI/UX & Digital Design',
        description: 'Learn user experience principles, wireframing, prototyping, and user research.',
        skills: [],
        duration: '4–6 weeks'
      }
    ],
    advanced: [
      {
        step: 5, title: 'Build Portfolio',
        description: 'Create 5+ design projects. Publish on Behance and Dribbble.',
        skills: [],
        duration: '2–3 months'
      },
      {
        step: 6, title: 'Freelance & Professional Work',
        description: 'Take freelance projects on Fiverr/Upwork. Apply for design roles.',
        skills: [],
        duration: 'Ongoing'
      }
    ]
  }
};

/**
 * Generate a dynamic personalized roadmap
 * @param {string} category - Test category
 * @param {string[]} weakSkills - Skills the user got wrong
 * @param {string} performanceLevel - 'Beginner' | 'Intermediate' | 'Advanced'
 */
const generatePersonalizedRoadmap = (category, weakSkills, performanceLevel) => {
  const base = categoryRoadmaps[category] || categoryRoadmaps['Engineering'];

  // Build roadmap steps — always include all, but highlight weak-skill steps
  const allSteps = [
    ...base.beginner,
    ...base.intermediate,
    ...base.advanced
  ];

  // Mark steps that address weak skills as "priority"
  const roadmap = allSteps.map(step => ({
    ...step,
    isPriority: step.skills.some(s => weakSkills.includes(s)),
    isCompleted: false
  }));

  // Determine starting step based on performance
  const startFrom = performanceLevel === 'Advanced' ? 4 :
                    performanceLevel === 'Intermediate' ? 2 : 0;

  return roadmap.map((step, i) => ({
    ...step,
    isRecommendedStart: i === startFrom
  }));
};

/**
 * Generate "What to Learn Next" for each weak skill
 */
const getSkillLearningPlan = (weakSkills) => {
  return weakSkills.map(skill => ({
    skill,
    ...(skillResources[skill] || {
      topics: [`Study ${skill} fundamentals`, `Practice ${skill} exercises`, `Build projects using ${skill}`],
      tools: ['Google', 'YouTube', 'Online courses'],
      platforms: ['Coursera', 'Udemy', 'YouTube']
    })
  }));
};

/**
 * Generate personalized improvement suggestions
 */
const getImprovementSuggestions = (score, total, weakSkills, category) => {
  const pct = (score / total) * 100;
  const suggestions = [];

  if (pct <= 40) {
    suggestions.push({
      type: 'warning',
      icon: '📚',
      title: 'Strengthen Your Basics',
      message: `You need to build a stronger foundation in ${category} before moving ahead. Focus on the beginner roadmap steps first.`
    });
    suggestions.push({
      type: 'tip',
      icon: '⏰',
      title: 'Dedicate Daily Study Time',
      message: 'Set aside at least 1–2 hours daily for focused learning. Consistency beats intensity.'
    });
    suggestions.push({
      type: 'action',
      icon: '🎯',
      title: 'Start with Fundamentals',
      message: `Begin with the most basic concepts in ${weakSkills[0] || category}. Don't rush — understanding the basics is crucial.`
    });
  } else if (pct <= 80) {
    suggestions.push({
      type: 'success',
      icon: '✅',
      title: 'You\'re on the Right Track',
      message: 'You have a solid foundation. Focus on consistency and filling the specific gaps identified above.'
    });
    suggestions.push({
      type: 'tip',
      icon: '🔨',
      title: 'Build Projects',
      message: 'The best way to solidify intermediate knowledge is to build real projects. Apply what you know.'
    });
    if (weakSkills.length > 0) {
      suggestions.push({
        type: 'action',
        icon: '🎯',
        title: `Focus on ${weakSkills[0]}`,
        message: `Your weakest area is ${weakSkills[0]}. Spend extra time here before moving to advanced topics.`
      });
    }
  } else {
    suggestions.push({
      type: 'success',
      icon: '🏆',
      title: 'Excellent Knowledge!',
      message: `You have strong ${category} knowledge. You're ready to start building real-world projects and applying for opportunities.`
    });
    suggestions.push({
      type: 'tip',
      icon: '🚀',
      title: 'Start Building Real Projects',
      message: 'Create a portfolio with 3–5 projects that showcase your skills. This is what employers look for.'
    });
    suggestions.push({
      type: 'action',
      icon: '🌐',
      title: 'Share Your Work',
      message: 'Publish your projects on GitHub, Behance, or your personal portfolio. Start networking on LinkedIn.'
    });
  }

  return suggestions;
};

module.exports = {
  generatePersonalizedRoadmap,
  getSkillLearningPlan,
  getImprovementSuggestions,
  skillResources
};
