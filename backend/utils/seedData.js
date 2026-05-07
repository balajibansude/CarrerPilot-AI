// ─── SEED DATA for Tests & Study Materials ───────────────────────────────────

const testData = [
  {
    category: 'Engineering',
    questions: [
      {
        question: 'What is a CPU?',
        options: ['Brain of the computer', 'Memory storage unit', 'Input device', 'Output device'],
        correctAnswer: 'Brain of the computer',
        skill: 'Computer Fundamentals',
        explanation: 'CPU (Central Processing Unit) is the primary component that executes instructions and processes data — often called the brain of the computer.'
      },
      {
        question: 'What does HTML stand for?',
        options: ['HyperText Markup Language', 'High Transfer Markup Language', 'HyperText Machine Language', 'Hyper Transfer Markup Logic'],
        correctAnswer: 'HyperText Markup Language',
        skill: 'Web Development',
        explanation: 'HTML stands for HyperText Markup Language, the standard language for creating web pages.'
      },
      {
        question: 'Which data structure uses LIFO (Last In First Out)?',
        options: ['Stack', 'Queue', 'Array', 'Linked List'],
        correctAnswer: 'Stack',
        skill: 'Data Structures',
        explanation: 'A Stack follows LIFO — the last element added is the first one removed, like a stack of plates.'
      },
      {
        question: 'What is the time complexity of Binary Search?',
        options: ['O(log n)', 'O(n)', 'O(n²)', 'O(1)'],
        correctAnswer: 'O(log n)',
        skill: 'Algorithms',
        explanation: 'Binary Search divides the search space in half each step, giving O(log n) time complexity.'
      },
      {
        question: 'Which of the following is NOT an OOP concept?',
        options: ['Compilation', 'Encapsulation', 'Inheritance', 'Polymorphism'],
        correctAnswer: 'Compilation',
        skill: 'Object-Oriented Programming',
        explanation: 'The four pillars of OOP are Encapsulation, Inheritance, Polymorphism, and Abstraction. Compilation is a process, not an OOP concept.'
      }
    ]
  },
  {
    category: 'Medical',
    questions: [
      {
        question: 'What does a cardiologist treat?',
        options: ['Heart', 'Brain', 'Skin', 'Bones'],
        correctAnswer: 'Heart',
        skill: 'Medical Specializations',
        explanation: 'A cardiologist is a specialist doctor who diagnoses and treats diseases of the heart and blood vessels.'
      },
      {
        question: 'What is the normal human body temperature?',
        options: ['98.6°F (37°C)', '100°F (37.8°C)', '95°F (35°C)', '102°F (38.9°C)'],
        correctAnswer: '98.6°F (37°C)',
        skill: 'Human Physiology',
        explanation: 'The average normal body temperature is 98.6°F (37°C), though it can vary slightly between individuals.'
      },
      {
        question: 'Which organ produces insulin?',
        options: ['Pancreas', 'Liver', 'Kidney', 'Stomach'],
        correctAnswer: 'Pancreas',
        skill: 'Human Anatomy',
        explanation: 'The pancreas produces insulin, a hormone that regulates blood sugar levels.'
      },
      {
        question: 'What is the largest organ in the human body?',
        options: ['Skin', 'Liver', 'Brain', 'Lungs'],
        correctAnswer: 'Skin',
        skill: 'Human Anatomy',
        explanation: 'The skin is the largest organ of the human body, covering the entire external surface.'
      },
      {
        question: 'What does DNA stand for?',
        options: ['Deoxyribonucleic Acid', 'Deoxyribose Nucleic Acid', 'Diribonucleic Acid', 'Deoxyribonuclear Acid'],
        correctAnswer: 'Deoxyribonucleic Acid',
        skill: 'Biochemistry & Genetics',
        explanation: 'DNA stands for Deoxyribonucleic Acid, the molecule that carries genetic information in living organisms.'
      }
    ]
  },
  {
    category: 'Business',
    questions: [
      {
        question: 'What does ROI stand for in business?',
        options: ['Return on Investment', 'Rate of Interest', 'Revenue on Income', 'Return on Income'],
        correctAnswer: 'Return on Investment',
        skill: 'Financial Analysis',
        explanation: 'ROI (Return on Investment) measures the profitability of an investment relative to its cost.'
      },
      {
        question: 'What is a SWOT analysis?',
        options: ['Strengths, Weaknesses, Opportunities, Threats', 'Sales, Work, Operations, Targets', 'Strategy, Work, Objectives, Timeline', 'Strengths, Work, Outcomes, Threats'],
        correctAnswer: 'Strengths, Weaknesses, Opportunities, Threats',
        skill: 'Business Strategy',
        explanation: 'SWOT analysis is a strategic planning tool that evaluates Strengths, Weaknesses, Opportunities, and Threats.'
      },
      {
        question: 'What is the primary goal of marketing?',
        options: ['To identify and satisfy customer needs profitably', 'To maximize production output', 'To reduce operational costs', 'To manage employee performance'],
        correctAnswer: 'To identify and satisfy customer needs profitably',
        skill: 'Marketing Fundamentals',
        explanation: 'Marketing aims to identify customer needs and create value by satisfying those needs in a profitable way.'
      },
      {
        question: 'What does B2B stand for?',
        options: ['Business to Business', 'Back to Basics', 'Business to Buyer', 'Brand to Brand'],
        correctAnswer: 'Business to Business',
        skill: 'Business Models',
        explanation: 'B2B (Business to Business) refers to transactions between businesses, as opposed to B2C (Business to Consumer).'
      },
      {
        question: 'Which financial statement shows a company\'s revenues and expenses?',
        options: ['Income Statement', 'Balance Sheet', 'Cash Flow Statement', 'Equity Statement'],
        correctAnswer: 'Income Statement',
        skill: 'Accounting & Finance',
        explanation: 'The Income Statement (Profit & Loss Statement) shows revenues, expenses, and net profit over a period.'
      }
    ]
  },
  {
    category: 'Cybersecurity',
    questions: [
      {
        question: 'What does VPN stand for?',
        options: ['Virtual Private Network', 'Virtual Public Network', 'Verified Private Node', 'Virtual Protected Network'],
        correctAnswer: 'Virtual Private Network',
        skill: 'Network Security',
        explanation: 'A VPN (Virtual Private Network) creates an encrypted connection over the internet, protecting your privacy.'
      },
      {
        question: 'What is phishing?',
        options: ['A social engineering attack to steal credentials', 'A type of malware', 'A network scanning tool', 'A firewall bypass technique'],
        correctAnswer: 'A social engineering attack to steal credentials',
        skill: 'Social Engineering',
        explanation: 'Phishing is a cyberattack where attackers impersonate trusted entities to trick users into revealing sensitive information.'
      },
      {
        question: 'What does SQL injection exploit?',
        options: ['Unsanitized database queries', 'Weak passwords', 'Open network ports', 'Outdated software'],
        correctAnswer: 'Unsanitized database queries',
        skill: 'Web Application Security',
        explanation: 'SQL injection attacks exploit vulnerabilities in web applications that don\'t properly sanitize user input in database queries.'
      },
      {
        question: 'What is the purpose of a firewall?',
        options: ['Monitor and control network traffic', 'Speed up internet connection', 'Encrypt hard drive data', 'Scan for viruses'],
        correctAnswer: 'Monitor and control network traffic',
        skill: 'Network Security',
        explanation: 'A firewall monitors and controls incoming and outgoing network traffic based on security rules.'
      },
      {
        question: 'What is two-factor authentication (2FA)?',
        options: ['Using two verification methods to confirm identity', 'Having two passwords', 'Logging in from two devices', 'Using two different browsers'],
        correctAnswer: 'Using two verification methods to confirm identity',
        skill: 'Identity & Access Management',
        explanation: '2FA adds an extra layer of security by requiring two different forms of verification (e.g., password + OTP).'
      }
    ]
  },
  {
    category: 'Arts',
    questions: [
      {
        question: 'What are the three primary colors?',
        options: ['Red, Blue, Yellow', 'Red, Green, Blue', 'Cyan, Magenta, Yellow', 'Orange, Purple, Green'],
        correctAnswer: 'Red, Blue, Yellow',
        skill: 'Color Theory',
        explanation: 'In traditional color theory (RYB), the three primary colors are Red, Blue, and Yellow — they cannot be made by mixing other colors.'
      },
      {
        question: 'What is the term for the arrangement of elements in a design?',
        options: ['Composition', 'Perspective', 'Contrast', 'Texture'],
        correctAnswer: 'Composition',
        skill: 'Design Principles',
        explanation: 'Composition refers to the arrangement of visual elements in a work of art or design to create a balanced and pleasing whole.'
      },
      {
        question: 'Which art movement is Salvador Dalí associated with?',
        options: ['Surrealism', 'Impressionism', 'Cubism', 'Abstract Expressionism'],
        correctAnswer: 'Surrealism',
        skill: 'Art History',
        explanation: 'Salvador Dalí was a prominent figure in Surrealism, an art movement that explored the unconscious mind through dreamlike imagery.'
      },
      {
        question: 'What does "typography" refer to?',
        options: ['The art of arranging type/text', 'The study of ancient maps', 'A printing technique', 'The science of color mixing'],
        correctAnswer: 'The art of arranging type/text',
        skill: 'Typography',
        explanation: 'Typography is the art and technique of arranging type to make written language legible, readable, and visually appealing.'
      },
      {
        question: 'What is the "golden ratio" used for in art and design?',
        options: ['Creating aesthetically pleasing proportions', 'Mixing paint colors', 'Measuring canvas size', 'Calculating perspective depth'],
        correctAnswer: 'Creating aesthetically pleasing proportions',
        skill: 'Design Principles',
        explanation: 'The golden ratio (approximately 1.618) is a mathematical ratio found in nature and used by artists and designers to create visually harmonious compositions.'
      }
    ]
  }
];

// ─── STUDY MATERIALS SEED DATA ───────────────────────────────────────────────

const materialData = [
  {
    career: 'Engineering',
    videos: [
      { title: 'CS50: Introduction to Computer Science', url: 'https://www.youtube.com/watch?v=8mAITcNt710', duration: '2h 15m', level: 'Beginner' },
      { title: 'Data Structures & Algorithms Full Course', url: 'https://www.youtube.com/watch?v=RBSGKlAvoiM', duration: '8h 30m', level: 'Intermediate' },
      { title: 'System Design Interview – Step By Step Guide', url: 'https://www.youtube.com/watch?v=i7twT3x5yv8', duration: '1h 45m', level: 'Advanced' },
      { title: 'Python Full Course for Beginners', url: 'https://www.youtube.com/watch?v=_uQrJ0TkZlc', duration: '6h 14m', level: 'Beginner' }
    ],
    websites: [
      { title: 'GeeksforGeeks', url: 'https://www.geeksforgeeks.org', description: 'Comprehensive CS tutorials, DSA problems, and interview prep', category: 'Learning' },
      { title: 'MDN Web Docs', url: 'https://developer.mozilla.org', description: 'Official web development documentation by Mozilla', category: 'Documentation' },
      { title: 'LeetCode', url: 'https://leetcode.com', description: 'Practice coding problems for technical interviews', category: 'Practice' },
      { title: 'Stack Overflow', url: 'https://stackoverflow.com', description: 'Q&A community for programmers', category: 'Community' },
      { title: 'GitHub', url: 'https://github.com', description: 'Host and collaborate on code projects', category: 'Tools' }
    ],
    courses: [
      { title: 'Data Structures & Algorithms', platform: 'Coursera', url: 'https://www.coursera.org/specializations/data-structures-algorithms', level: 'Intermediate', isFree: false },
      { title: 'Full Stack Web Development', platform: 'The Odin Project', url: 'https://www.theodinproject.com', level: 'Beginner', isFree: true },
      { title: 'CS50 by Harvard', platform: 'edX', url: 'https://cs50.harvard.edu', level: 'Beginner', isFree: true },
      { title: 'AWS Cloud Practitioner', platform: 'AWS', url: 'https://aws.amazon.com/training', level: 'Beginner', isFree: false },
      { title: 'System Design Fundamentals', platform: 'Udemy', url: 'https://www.udemy.com', level: 'Advanced', isFree: false }
    ]
  },
  {
    career: 'Medical',
    videos: [
      { title: 'Human Anatomy & Physiology Course', url: 'https://www.youtube.com/watch?v=Ae4MadKPJhg', duration: '3h 20m', level: 'Beginner' },
      { title: 'How to Study for Medical School', url: 'https://www.youtube.com/watch?v=hyWfFCPbABo', duration: '45m', level: 'Beginner' },
      { title: 'Cardiology Basics for Medical Students', url: 'https://www.youtube.com/watch?v=GNcg6mZOCGs', duration: '1h 30m', level: 'Intermediate' },
      { title: 'Pharmacology Made Easy', url: 'https://www.youtube.com/watch?v=0Zzr_LXHQSQ', duration: '2h 10m', level: 'Intermediate' }
    ],
    websites: [
      { title: 'WebMD', url: 'https://www.webmd.com', description: 'Trusted medical information and health advice', category: 'Reference' },
      { title: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov', description: 'Free access to biomedical and life sciences literature', category: 'Research' },
      { title: 'Khan Academy Medicine', url: 'https://www.khanacademy.org/science/health-and-medicine', description: 'Free medical education videos and articles', category: 'Learning' },
      { title: 'Medscape', url: 'https://www.medscape.com', description: 'Medical news, clinical reference, and education', category: 'Professional' }
    ],
    courses: [
      { title: 'Anatomy Basics', platform: 'Coursera', url: 'https://www.coursera.org/learn/anatomy', level: 'Beginner', isFree: false },
      { title: 'Introduction to Clinical Neurology', platform: 'Coursera', url: 'https://www.coursera.org', level: 'Intermediate', isFree: false },
      { title: 'Medical Terminology', platform: 'Khan Academy', url: 'https://www.khanacademy.org', level: 'Beginner', isFree: true },
      { title: 'First Aid & Emergency Care', platform: 'Red Cross', url: 'https://www.redcross.org/take-a-class', level: 'Beginner', isFree: false }
    ]
  },
  {
    career: 'Business',
    videos: [
      { title: 'Introduction to Business Strategy', url: 'https://www.youtube.com/watch?v=o7Ik1OB4TaE', duration: '1h 20m', level: 'Beginner' },
      { title: 'Financial Accounting Full Course', url: 'https://www.youtube.com/watch?v=yYX4bvQSqbo', duration: '4h 30m', level: 'Beginner' },
      { title: 'Marketing Strategy Masterclass', url: 'https://www.youtube.com/watch?v=pInLNOGAQPo', duration: '2h 15m', level: 'Intermediate' },
      { title: 'Entrepreneurship 101', url: 'https://www.youtube.com/watch?v=ZoqgAy3h4OM', duration: '1h 45m', level: 'Beginner' }
    ],
    websites: [
      { title: 'Harvard Business Review', url: 'https://hbr.org', description: 'Business insights, management tips, and leadership articles', category: 'Learning' },
      { title: 'Investopedia', url: 'https://www.investopedia.com', description: 'Financial education and investment guides', category: 'Finance' },
      { title: 'Entrepreneur.com', url: 'https://www.entrepreneur.com', description: 'Resources for entrepreneurs and small business owners', category: 'Entrepreneurship' },
      { title: 'LinkedIn Learning', url: 'https://www.linkedin.com/learning', description: 'Professional courses in business, tech, and creative skills', category: 'Courses' }
    ],
    courses: [
      { title: 'Business Foundations Specialization', platform: 'Coursera (Wharton)', url: 'https://www.coursera.org/specializations/wharton-business-foundations', level: 'Beginner', isFree: false },
      { title: 'Financial Markets', platform: 'Coursera (Yale)', url: 'https://www.coursera.org/learn/financial-markets-global', level: 'Intermediate', isFree: false },
      { title: 'Digital Marketing', platform: 'Google', url: 'https://learndigital.withgoogle.com', level: 'Beginner', isFree: true },
      { title: 'Project Management Professional', platform: 'PMI', url: 'https://www.pmi.org', level: 'Advanced', isFree: false }
    ]
  },
  {
    career: 'Cybersecurity',
    videos: [
      { title: 'Cybersecurity Full Course for Beginners', url: 'https://www.youtube.com/watch?v=U_P23SqJaDc', duration: '5h 20m', level: 'Beginner' },
      { title: 'Ethical Hacking Full Course', url: 'https://www.youtube.com/watch?v=fNzpcB7ODxQ', duration: '9h 30m', level: 'Intermediate' },
      { title: 'Network Security Tutorial', url: 'https://www.youtube.com/watch?v=E03gh1huvW4', duration: '2h 45m', level: 'Beginner' },
      { title: 'CompTIA Security+ Full Course', url: 'https://www.youtube.com/watch?v=9NE33fpQuw8', duration: '12h 00m', level: 'Intermediate' }
    ],
    websites: [
      { title: 'TryHackMe', url: 'https://tryhackme.com', description: 'Learn cybersecurity through hands-on labs and challenges', category: 'Practice' },
      { title: 'Hack The Box', url: 'https://www.hackthebox.com', description: 'Advanced penetration testing labs and challenges', category: 'Practice' },
      { title: 'OWASP', url: 'https://owasp.org', description: 'Open Web Application Security Project resources', category: 'Reference' },
      { title: 'Cybrary', url: 'https://www.cybrary.it', description: 'Free cybersecurity training and certification prep', category: 'Learning' },
      { title: 'SANS Institute', url: 'https://www.sans.org', description: 'World-class cybersecurity training and certifications', category: 'Professional' }
    ],
    courses: [
      { title: 'Google Cybersecurity Certificate', platform: 'Coursera', url: 'https://www.coursera.org/professional-certificates/google-cybersecurity', level: 'Beginner', isFree: false },
      { title: 'CompTIA Security+', platform: 'CompTIA', url: 'https://www.comptia.org/certifications/security', level: 'Intermediate', isFree: false },
      { title: 'Certified Ethical Hacker (CEH)', platform: 'EC-Council', url: 'https://www.eccouncil.org/programs/certified-ethical-hacker-ceh', level: 'Advanced', isFree: false },
      { title: 'Introduction to Cybersecurity', platform: 'Cisco NetAcad', url: 'https://www.netacad.com', level: 'Beginner', isFree: true }
    ]
  },
  {
    career: 'Arts',
    videos: [
      { title: 'Graphic Design Full Course for Beginners', url: 'https://www.youtube.com/watch?v=WONZVnlam6U', duration: '6h 30m', level: 'Beginner' },
      { title: 'Figma UI/UX Design Tutorial', url: 'https://www.youtube.com/watch?v=FTFaQWZBqQ8', duration: '3h 15m', level: 'Beginner' },
      { title: 'Color Theory for Designers', url: 'https://www.youtube.com/watch?v=AvgCkHrcj90', duration: '1h 20m', level: 'Beginner' },
      { title: 'Adobe Photoshop Full Course', url: 'https://www.youtube.com/watch?v=IyR_uYsRdPs', duration: '5h 45m', level: 'Intermediate' }
    ],
    websites: [
      { title: 'Behance', url: 'https://www.behance.net', description: 'Showcase and discover creative work from designers worldwide', category: 'Portfolio' },
      { title: 'Dribbble', url: 'https://dribbble.com', description: 'Community for designers to share and get feedback', category: 'Community' },
      { title: 'Adobe Color', url: 'https://color.adobe.com', description: 'Free color palette creation and exploration tool', category: 'Tools' },
      { title: 'Canva Design School', url: 'https://www.canva.com/learn', description: 'Free design tutorials and resources', category: 'Learning' },
      { title: 'Awwwards', url: 'https://www.awwwards.com', description: 'Award-winning web design inspiration', category: 'Inspiration' }
    ],
    courses: [
      { title: 'Google UX Design Certificate', platform: 'Coursera', url: 'https://www.coursera.org/professional-certificates/google-ux-design', level: 'Beginner', isFree: false },
      { title: 'Graphic Design Specialization', platform: 'Coursera (CalArts)', url: 'https://www.coursera.org/specializations/graphic-design', level: 'Beginner', isFree: false },
      { title: 'Figma Essentials', platform: 'Udemy', url: 'https://www.udemy.com', level: 'Beginner', isFree: false },
      { title: 'Interaction Design Foundation', platform: 'IDF', url: 'https://www.interaction-design.org', level: 'Intermediate', isFree: false }
    ]
  },
  {
    career: 'Data Science',
    videos: [
      { title: 'Data Science Full Course 2024', url: 'https://www.youtube.com/watch?v=ua-CiDNNj30', duration: '10h 00m', level: 'Beginner' },
      { title: 'Machine Learning Course by Andrew Ng', url: 'https://www.youtube.com/watch?v=PPLop4L2eGk', duration: '8h 30m', level: 'Intermediate' },
      { title: 'Python for Data Science', url: 'https://www.youtube.com/watch?v=LHBE6Q9XlzI', duration: '4h 20m', level: 'Beginner' },
      { title: 'Deep Learning with TensorFlow', url: 'https://www.youtube.com/watch?v=tPYj3fFJGjk', duration: '6h 15m', level: 'Advanced' }
    ],
    websites: [
      { title: 'Kaggle', url: 'https://www.kaggle.com', description: 'Data science competitions, datasets, and notebooks', category: 'Practice' },
      { title: 'Towards Data Science', url: 'https://towardsdatascience.com', description: 'Data science articles and tutorials on Medium', category: 'Learning' },
      { title: 'fast.ai', url: 'https://www.fast.ai', description: 'Practical deep learning for coders', category: 'Learning' },
      { title: 'Papers With Code', url: 'https://paperswithcode.com', description: 'ML papers with code implementations', category: 'Research' }
    ],
    courses: [
      { title: 'IBM Data Science Professional Certificate', platform: 'Coursera', url: 'https://www.coursera.org/professional-certificates/ibm-data-science', level: 'Beginner', isFree: false },
      { title: 'Machine Learning Specialization', platform: 'Coursera (Stanford)', url: 'https://www.coursera.org/specializations/machine-learning-introduction', level: 'Intermediate', isFree: false },
      { title: 'Kaggle Learn', platform: 'Kaggle', url: 'https://www.kaggle.com/learn', level: 'Beginner', isFree: true },
      { title: 'Deep Learning Specialization', platform: 'Coursera (DeepLearning.AI)', url: 'https://www.coursera.org/specializations/deep-learning', level: 'Advanced', isFree: false }
    ]
  },
  {
    career: 'Design',
    videos: [
      { title: 'UI/UX Design Crash Course', url: 'https://www.youtube.com/watch?v=c9Wg6Cb_YlU', duration: '2h 30m', level: 'Beginner' },
      { title: 'Design Thinking Full Process', url: 'https://www.youtube.com/watch?v=_r0VX-aU_T8', duration: '1h 15m', level: 'Beginner' },
      { title: 'Advanced Figma Techniques', url: 'https://www.youtube.com/watch?v=d7rCBSCFBZY', duration: '3h 00m', level: 'Advanced' },
      { title: 'Motion Design with After Effects', url: 'https://www.youtube.com/watch?v=gFqd5MH9RNs', duration: '4h 45m', level: 'Intermediate' }
    ],
    websites: [
      { title: 'Figma Community', url: 'https://www.figma.com/community', description: 'Free design resources, templates, and plugins', category: 'Tools' },
      { title: 'Smashing Magazine', url: 'https://www.smashingmagazine.com', description: 'Web design and development articles', category: 'Learning' },
      { title: 'Nielsen Norman Group', url: 'https://www.nngroup.com', description: 'UX research, training, and consulting', category: 'Research' },
      { title: 'UI Patterns', url: 'https://ui-patterns.com', description: 'User interface design patterns library', category: 'Reference' }
    ],
    courses: [
      { title: 'Google UX Design Certificate', platform: 'Coursera', url: 'https://www.coursera.org/professional-certificates/google-ux-design', level: 'Beginner', isFree: false },
      { title: 'Design Thinking', platform: 'IDEO U', url: 'https://www.ideou.com', level: 'Beginner', isFree: false },
      { title: 'Figma for Beginners', platform: 'Figma', url: 'https://www.figma.com/resources/learn-design', level: 'Beginner', isFree: true },
      { title: 'Motion Design School', platform: 'Motion Design School', url: 'https://motiondesign.school', level: 'Intermediate', isFree: false }
    ]
  }
];

module.exports = { testData, materialData };
