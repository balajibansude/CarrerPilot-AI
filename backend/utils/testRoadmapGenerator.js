// ─── Dynamic Roadmap Generator based on weak skills + category ───────────────

// Skill → learning resources mapping
const skillResources = {
  // Engineering skills
  'Computer Fundamentals': {
    topics: ['How computers work', 'Binary & number systems', 'CPU, RAM, Storage', 'Operating systems basics'],
    tools: ['CS50 by Harvard', 'Khan Academy Computing'],
    platforms: ['cs50.harvard.edu', 'khanacademy.org', 'geeksforgeeks.org']
  },
  'Web Development': {
    topics: ['HTML5 & CSS3', 'JavaScript fundamentals', 'Responsive design', 'DOM manipulation'],
    tools: ['VS Code', 'Chrome DevTools', 'Git'],
    platforms: ['freecodecamp.org', 'theodinproject.com', 'developer.mozilla.org']
  },
  'Data Structures': {
    topics: ['Arrays & Strings', 'Linked Lists', 'Stacks & Queues', 'Trees & Graphs', 'Hash Tables'],
    tools: ['Python / Java / C++', 'Visualgo (visualization)'],
    platforms: ['leetcode.com', 'geeksforgeeks.org', 'visualgo.net']
  },
  'Algorithms': {
    topics: ['Sorting algorithms', 'Searching algorithms', 'Dynamic Programming', 'Greedy algorithms', 'Big-O notation'],
    tools: ['Python', 'Java'],
    platforms: ['leetcode.com', 'hackerrank.com', 'codeforces.com']
  },
  'Object-Oriented Programming': {
    topics: ['Classes & Objects', 'Encapsulation', 'Inheritance', 'Polymorphism', 'Abstraction', 'Design Patterns'],
    tools: ['Java', 'Python', 'C++'],
    platforms: ['udemy.com', 'coursera.org', 'geeksforgeeks.org']
  },
  'Programming': {
    topics: ['Variables & Data Types', 'Control Flow', 'Functions', 'Loops', 'Error Handling'],
    tools: ['Python (recommended for beginners)', 'VS Code'],
    platforms: ['python.org', 'hackerrank.com', 'codecademy.com']
  },
  // Medical skills
  'Medical Specializations': {
    topics: ['Medical specialties overview', 'Cardiology basics', 'Neurology basics', 'Dermatology', 'Orthopedics'],
    tools: ['Medical textbooks', 'Medscape app'],
    platforms: ['medscape.com', 'webmd.com', 'khanacademy.org/science/health-and-medicine']
  },
  'Human Physiology': {
    topics: ['Body systems overview', 'Homeostasis', 'Cellular biology', 'Organ functions'],
    tools: ['Anatomy apps', 'Gray\'s Anatomy'],
    platforms: ['khanacademy.org', 'coursera.org', 'pubmed.ncbi.nlm.nih.gov']
  },
  'Biochemistry': {
    topics: ['Metabolism', 'Enzymes', 'DNA & RNA', 'Protein synthesis', 'Hormones'],
    tools: ['Biochemistry textbooks', 'Anki flashcards'],
    platforms: ['khanacademy.org', 'coursera.org', 'ncbi.nlm.nih.gov']
  },
  'Medical Terminology': {
    topics: ['Prefixes & suffixes', 'Body system terms', 'Diagnostic terms', 'Procedural terms'],
    tools: ['Medical dictionary', 'Flashcard apps'],
    platforms: ['medlineplus.gov', 'khanacademy.org', 'quizlet.com']
  },
  'Genetics': {
    topics: ['DNA structure', 'Heredity', 'Mutations', 'Genetic disorders', 'Genomics'],
    tools: ['Genetics textbooks', 'NCBI tools'],
    platforms: ['khanacademy.org', 'coursera.org', 'ncbi.nlm.nih.gov']
  },
  // Business skills
  'Business Finance': {
    topics: ['Financial statements', 'ROI & KPIs', 'Budgeting', 'Investment basics', 'Cash flow'],
    tools: ['Excel / Google Sheets', 'QuickBooks'],
    platforms: ['investopedia.com', 'coursera.org', 'khanacademy.org']
  },
  'Strategic Management': {
    topics: ['SWOT analysis', 'Porter\'s Five Forces', 'Business models', 'Competitive strategy'],
    tools: ['Business model canvas', 'SWOT templates'],
    platforms: ['hbr.org', 'coursera.org', 'edx.org']
  },
  'Marketing': {
    topics: ['Marketing mix (4Ps)', 'Consumer behavior', 'Digital marketing', 'Brand strategy'],
    tools: ['Google Analytics', 'HubSpot', 'Canva'],
    platforms: ['hubspot.com/academy', 'google.com/digital-garage', 'coursera.org']
  },
  'Business Communication': {
    topics: ['Professional writing', 'Presentation skills', 'Negotiation', 'Business etiquette'],
    tools: ['PowerPoint', 'Grammarly', 'Zoom'],
    platforms: ['coursera.org', 'linkedin.com/learning', 'toastmasters.org']
  },
  'Accounting': {
    topics: ['Bookkeeping basics', 'Income statement', 'Balance sheet', 'Tax fundamentals'],
    tools: ['Excel', 'QuickBooks', 'Tally'],
    platforms: ['coursera.org', 'khanacademy.org', 'accountingcoach.com']
  },
  // Cybersecurity skills
  'Network Security': {
    topics: ['TCP/IP fundamentals', 'Firewalls & IDS', 'VPN & encryption', 'Network protocols'],
    tools: ['Wireshark', 'Nmap', 'Cisco Packet Tracer'],
    platforms: ['tryhackme.com', 'cisco.com/netacad', 'cybrary.it']
  },
  'Cyber Threats': {
    topics: ['Types of malware', 'Social engineering', 'Phishing attacks', 'Ransomware', 'APTs'],
    tools: ['Malwarebytes', 'VirusTotal'],
    platforms: ['tryhackme.com', 'cybrary.it', 'sans.org']
  },
  'Web Application Security': {
    topics: ['OWASP Top 10', 'SQL injection', 'XSS attacks', 'CSRF', 'Secure coding'],
    tools: ['Burp Suite', 'OWASP ZAP'],
    platforms: ['owasp.org', 'portswigger.net/web-security', 'hackthebox.com']
  },
  'Security Fundamentals': {
    topics: ['CIA triad', 'Authentication & authorization', 'Cryptography basics', 'Security policies'],
    tools: ['OpenSSL', 'GPG'],
    platforms: ['cybrary.it', 'coursera.org', 'comptia.org']
  },
  'Authentication & Access Control': {
    topics: ['Password security', 'Multi-factor authentication', 'OAuth & SSO', 'Role-based access'],
    tools: ['Authy', 'LastPass', 'Active Directory'],
    platforms: ['tryhackme.com', 'coursera.org', 'cybrary.it']
  },
  // Arts skills
  'Color Theory': {
    topics: ['Primary/secondary colors', 'Color wheel', 'Color harmony', 'Color psychology', 'Contrast'],
    tools: ['Adobe Color', 'Coolors.co', 'Canva'],
    platforms: ['color.adobe.com', 'canva.com/learn', 'coursera.org']
  },
  'Design Principles': {
    topics: ['Balance & alignment', 'Hierarchy', 'Contrast', 'Repetition', 'White space'],
    tools: ['Figma', 'Adobe XD', 'Canva'],
    platforms: ['figma.com', 'interaction-design.org', 'canva.com/learn']
  },
  'Art History': {
    topics: ['Major art movements', 'Famous artists', 'Surrealism', 'Impressionism', 'Modern art'],
    tools: ['Museum apps', 'Google Arts & Culture'],
    platforms: ['khanacademy.org/humanities/art-history', 'artsandculture.google.com']
  },
  'Typography': {
    topics: ['Font types', 'Kerning & leading', 'Hierarchy in text', 'Font pairing', 'Readability'],
    tools: ['Google Fonts', 'Adobe Fonts', 'Figma'],
    platforms: ['fonts.google.com', 'typewolf.com', 'canva.com/learn']
  },
  'Visual Composition': {
    topics: ['Rule of thirds', 'Golden ratio', 'Framing', 'Depth & perspective', 'Balance'],
    tools: ['Figma', 'Adobe Illustrator', 'Canva'],
    platforms: ['coursera.org', 'skillshare.com', 'behance.net']
  }
};

// Category → full roadmap steps
const categoryRoadmaps = {
  Engineering: [
    {
      step: 1,
      level: 'Beginner',
      title: 'Build Your Foundation',
      color: 'blue',
      skills: ['Computer Fundamentals', 'Programming', 'Web Development'],
      description: 'Start with the absolute basics of computing and programming.',
      duration: '2–3 months',
      actions: ['Learn how computers work', 'Pick Python or JavaScript as first language', 'Build simple programs']
    },
    {
      step: 2,
      level: 'Intermediate',
      title: 'Core CS Concepts',
      color: 'purple',
      skills: ['Data Structures', 'Algorithms', 'Object-Oriented Programming'],
      description: 'Master the core concepts every engineer must know.',
      duration: '3–4 months',
      actions: ['Study DSA with LeetCode', 'Build 2–3 projects', 'Learn Git & version control']
    },
    {
      step: 3,
      level: 'Advanced',
      title: 'Specialization & Projects',
      color: 'green',
      skills: ['System Design', 'Cloud Computing', 'DevOps'],
      description: 'Choose a specialization and build real-world projects.',
      duration: '4–6 months',
      actions: ['Build a full-stack project', 'Contribute to open source', 'Apply for internships']
    }
  ],
  Medical: [
    {
      step: 1,
      level: 'Beginner',
      title: 'Medical Foundations',
      color: 'blue',
      skills: ['Medical Terminology', 'Human Physiology', 'Biochemistry'],
      description: 'Build a strong foundation in basic medical sciences.',
      duration: '3–4 months',
      actions: ['Study anatomy & physiology', 'Learn medical terminology', 'Understand cell biology']
    },
    {
      step: 2,
      level: 'Intermediate',
      title: 'Clinical Sciences',
      color: 'purple',
      skills: ['Medical Specializations', 'Genetics', 'Pharmacology'],
      description: 'Dive into clinical knowledge and disease mechanisms.',
      duration: '4–6 months',
      actions: ['Study pathology & pharmacology', 'Learn diagnostic methods', 'Practice case studies']
    },
    {
      step: 3,
      level: 'Advanced',
      title: 'Clinical Practice',
      color: 'green',
      skills: ['Clinical Skills', 'Research', 'Patient Care'],
      description: 'Apply knowledge in clinical settings and research.',
      duration: '6–12 months',
      actions: ['Hospital internship/shadowing', 'Research projects', 'Prepare for medical entrance exams']
    }
  ],
  Business: [
    {
      step: 1,
      level: 'Beginner',
      title: 'Business Basics',
      color: 'blue',
      skills: ['Business Communication', 'Accounting', 'Marketing'],
      description: 'Understand the fundamentals of how businesses operate.',
      duration: '2–3 months',
      actions: ['Learn basic accounting', 'Study marketing principles', 'Improve communication skills']
    },
    {
      step: 2,
      level: 'Intermediate',
      title: 'Core Business Skills',
      color: 'purple',
      skills: ['Strategic Management', 'Business Finance', 'Operations'],
      description: 'Master strategic thinking and financial analysis.',
      duration: '3–4 months',
      actions: ['Study SWOT & business models', 'Learn financial modeling', 'Take business case studies']
    },
    {
      step: 3,
      level: 'Advanced',
      title: 'Leadership & Entrepreneurship',
      color: 'green',
      skills: ['Leadership', 'Entrepreneurship', 'Business Strategy'],
      description: 'Develop leadership skills and entrepreneurial mindset.',
      duration: '4–6 months',
      actions: ['Start a small project/business', 'Network with professionals', 'Pursue MBA or certifications']
    }
  ],
  Cybersecurity: [
    {
      step: 1,
      level: 'Beginner',
      title: 'Security Foundations',
      color: 'blue',
      skills: ['Security Fundamentals', 'Network Security', 'Cyber Threats'],
      description: 'Learn the core concepts of cybersecurity and networking.',
      duration: '2–3 months',
      actions: ['Study networking basics (TCP/IP)', 'Learn Linux command line', 'Get CompTIA Security+']
    },
    {
      step: 2,
      level: 'Intermediate',
      title: 'Offensive & Defensive Security',
      color: 'purple',
      skills: ['Web Application Security', 'Authentication & Access Control', 'Penetration Testing'],
      description: 'Learn both attacking and defending systems.',
      duration: '3–5 months',
      actions: ['Practice on TryHackMe & HackTheBox', 'Learn ethical hacking', 'Study OWASP Top 10']
    },
    {
      step: 3,
      level: 'Advanced',
      title: 'Specialization & Certification',
      color: 'green',
      skills: ['Incident Response', 'Forensics', 'Cloud Security'],
      description: 'Specialize and earn industry certifications.',
      duration: '4–6 months',
      actions: ['Get CEH or OSCP certification', 'Build a home lab', 'Participate in CTF competitions']
    }
  ],
  Arts: [
    {
      step: 1,
      level: 'Beginner',
      title: 'Design Fundamentals',
      color: 'blue',
      skills: ['Color Theory', 'Design Principles', 'Typography'],
      description: 'Master the visual language of design.',
      duration: '2–3 months',
      actions: ['Study color theory', 'Learn typography basics', 'Practice with Canva or Figma']
    },
    {
      step: 2,
      level: 'Intermediate',
      title: 'Tools & Techniques',
      color: 'purple',
      skills: ['Visual Composition', 'Art History', 'Digital Design'],
      description: 'Learn professional design tools and techniques.',
      duration: '3–4 months',
      actions: ['Master Figma or Adobe XD', 'Study composition rules', 'Build a design portfolio']
    },
    {
      step: 3,
      level: 'Advanced',
      title: 'Portfolio & Career',
      color: 'green',
      skills: ['UI/UX Design', 'Brand Identity', 'Motion Design'],
      description: 'Build a professional portfolio and enter the industry.',
      duration: '4–6 months',
      actions: ['Create 5+ portfolio projects', 'Get Google UX Design Certificate', 'Freelance or apply for jobs']
    }
  ]
};

// Improvement suggestions based on score
const getImprovementSuggestions = (percentage, weakSkills, category) => {
  const suggestions = [];

  if (percentage <= 40) {
    suggestions.push({
      type: 'warning',
      icon: '📚',
      title: 'Strengthen Your Basics',
      message: `You need to build a stronger foundation before moving ahead. Focus on understanding core ${category} concepts from scratch.`
    });
    suggestions.push({
      type: 'action',
      icon: '🎯',
      title: 'Recommended Action',
      message: 'Spend 1–2 hours daily on fundamentals. Use beginner-friendly resources like Khan Academy or YouTube tutorials.'
    });
    suggestions.push({
      type: 'mindset',
      icon: '💪',
      title: 'Stay Consistent',
      message: 'Everyone starts somewhere. Consistency beats intensity — 30 minutes daily is better than 5 hours once a week.'
    });
  } else if (percentage <= 80) {
    suggestions.push({
      type: 'progress',
      icon: '🚀',
      title: 'You\'re On the Right Track!',
      message: `Good foundation! You have solid knowledge in ${category}. Focus on the areas where you made mistakes to level up.`
    });
    suggestions.push({
      type: 'action',
      icon: '🎯',
      title: 'Next Steps',
      message: `Work on: ${weakSkills.slice(0, 2).join(', ')}. Practice with real projects to solidify your understanding.`
    });
    suggestions.push({
      type: 'challenge',
      icon: '⚡',
      title: 'Challenge Yourself',
      message: 'Try intermediate-level problems and build small projects. Hands-on experience accelerates learning significantly.'
    });
  } else {
    suggestions.push({
      type: 'excellent',
      icon: '🏆',
      title: 'Excellent Performance!',
      message: `Outstanding! You have strong ${category} knowledge. You're ready to tackle advanced topics and real-world projects.`
    });
    suggestions.push({
      type: 'action',
      icon: '🎯',
      title: 'Level Up',
      message: 'Start building real projects, contribute to open source, and consider internships or freelance work to gain experience.'
    });
    suggestions.push({
      type: 'network',
      icon: '🌐',
      title: 'Build Your Network',
      message: 'Join communities, attend meetups, and connect with professionals in your field. Your knowledge is ready for the real world!'
    });
  }

  return suggestions;
};

// Performance level label
const getPerformanceLevel = (percentage) => {
  if (percentage <= 40) return { label: 'Beginner', color: 'red', emoji: '🌱' };
  if (percentage <= 80) return { label: 'Intermediate', color: 'yellow', emoji: '⚡' };
  return { label: 'Advanced', color: 'green', emoji: '🏆' };
};

// Generate dynamic roadmap filtered by weak skills
const generatePersonalizedRoadmap = (category, weakSkills) => {
  const baseRoadmap = categoryRoadmaps[category] || categoryRoadmaps['Engineering'];

  // Highlight steps that contain weak skills
  return baseRoadmap.map(step => ({
    ...step,
    hasWeakSkills: step.skills.some(s =>
      weakSkills.some(ws => ws.toLowerCase().includes(s.toLowerCase()) || s.toLowerCase().includes(ws.toLowerCase()))
    ),
    prioritySkills: step.skills.filter(s =>
      weakSkills.some(ws => ws.toLowerCase().includes(s.toLowerCase()) || s.toLowerCase().includes(ws.toLowerCase()))
    )
  }));
};

// Get "What to Learn Next" for each weak skill
const getWhatToLearnNext = (weakSkills) => {
  return weakSkills.map(skill => {
    const resources = skillResources[skill] || {
      topics: [`Core concepts of ${skill}`, 'Fundamentals', 'Practical applications'],
      tools: ['Online courses', 'Textbooks'],
      platforms: ['coursera.org', 'udemy.com', 'youtube.com']
    };
    return { skill, ...resources };
  });
};

module.exports = {
  generatePersonalizedRoadmap,
  getWhatToLearnNext,
  getImprovementSuggestions,
  getPerformanceLevel,
  skillResources,
  categoryRoadmaps
};
