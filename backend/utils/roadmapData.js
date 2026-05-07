// Detailed roadmaps for each career path
const roadmaps = {
  "Data Scientist": {
    description: "Data Scientists use statistical analysis and machine learning to extract insights from data.",
    steps: [
      {
        step: 1,
        title: "Build Mathematical Foundation",
        description: "Master statistics, probability, linear algebra, and calculus. These are the building blocks of data science.",
        duration: "2-3 months",
        resources: ["Khan Academy Statistics", "3Blue1Brown Linear Algebra", "MIT OpenCourseWare Calculus"]
      },
      {
        step: 2,
        title: "Learn Python Programming",
        description: "Become proficient in Python with focus on NumPy, Pandas, Matplotlib, and Seaborn for data manipulation and visualization.",
        duration: "2-3 months",
        resources: ["Python.org Tutorial", "Kaggle Python Course", "Real Python"]
      },
      {
        step: 3,
        title: "Master Machine Learning",
        description: "Study supervised and unsupervised learning algorithms using Scikit-learn. Understand regression, classification, clustering.",
        duration: "3-4 months",
        resources: ["Andrew Ng's ML Course", "Hands-On ML with Scikit-Learn", "Fast.ai"]
      },
      {
        step: 4,
        title: "Deep Learning & AI",
        description: "Learn neural networks, CNNs, RNNs using TensorFlow or PyTorch. Work on computer vision and NLP projects.",
        duration: "3-4 months",
        resources: ["Deep Learning Specialization", "PyTorch Tutorials", "TensorFlow Documentation"]
      },
      {
        step: 5,
        title: "Build Portfolio & Get Certified",
        description: "Complete 3-5 end-to-end projects on Kaggle. Get IBM Data Science or Google Data Analytics certification.",
        duration: "2-3 months",
        resources: ["Kaggle Competitions", "IBM Data Science Certificate", "GitHub Portfolio"]
      }
    ],
    tools: ["Python", "R", "TensorFlow", "PyTorch", "Jupyter", "SQL", "Tableau", "Spark"],
    degree: "B.Sc/B.Tech in Computer Science, Statistics, or Mathematics",
    futureScope: "AI/ML Engineer, Research Scientist, Chief Data Officer",
    salary: "$95,000 - $150,000"
  },

  "Software Engineer": {
    description: "Software Engineers design, develop, test, and maintain software applications and systems.",
    steps: [
      {
        step: 1,
        title: "Learn Programming Fundamentals",
        description: "Master a programming language (Python, Java, or JavaScript). Understand variables, loops, functions, OOP concepts.",
        duration: "2-3 months",
        resources: ["CS50 by Harvard", "freeCodeCamp", "The Odin Project"]
      },
      {
        step: 2,
        title: "Data Structures & Algorithms",
        description: "Study arrays, linked lists, trees, graphs, sorting, and searching algorithms. Practice on LeetCode.",
        duration: "3-4 months",
        resources: ["LeetCode", "GeeksforGeeks", "Cracking the Coding Interview"]
      },
      {
        step: 3,
        title: "Web Development / Specialization",
        description: "Choose a path: Frontend (React/Vue), Backend (Node/Django), or Full Stack. Build real projects.",
        duration: "3-4 months",
        resources: ["The Odin Project", "Full Stack Open", "Udemy Web Dev Bootcamp"]
      },
      {
        step: 4,
        title: "System Design & Architecture",
        description: "Learn how to design scalable systems, databases, APIs, microservices, and cloud infrastructure.",
        duration: "2-3 months",
        resources: ["System Design Primer", "Designing Data-Intensive Applications", "AWS Documentation"]
      },
      {
        step: 5,
        title: "Build Projects & Apply",
        description: "Create a portfolio with 3-5 projects. Contribute to open source. Prepare for technical interviews.",
        duration: "2-3 months",
        resources: ["GitHub", "LeetCode Premium", "Pramp for Mock Interviews"]
      }
    ],
    tools: ["Git", "Docker", "AWS/GCP", "VS Code", "Postman", "Linux", "CI/CD"],
    degree: "B.Tech/B.Sc in Computer Science or related field",
    futureScope: "Senior Engineer, Tech Lead, Software Architect, CTO",
    salary: "$85,000 - $140,000"
  },

  "Cybersecurity Analyst": {
    description: "Cybersecurity Analysts protect organizations from digital threats and security breaches.",
    steps: [
      {
        step: 1,
        title: "Networking Fundamentals",
        description: "Learn TCP/IP, DNS, HTTP, firewalls, VPNs, and network protocols. Get CompTIA Network+ certified.",
        duration: "2-3 months",
        resources: ["Professor Messer Network+", "Cisco Networking Academy", "TryHackMe"]
      },
      {
        step: 2,
        title: "Linux & Operating Systems",
        description: "Master Linux command line, file permissions, processes, and system administration.",
        duration: "1-2 months",
        resources: ["Linux Journey", "OverTheWire Bandit", "Linux Foundation Courses"]
      },
      {
        step: 3,
        title: "Security Fundamentals",
        description: "Study cryptography, authentication, access control, and security frameworks. Get CompTIA Security+.",
        duration: "2-3 months",
        resources: ["CompTIA Security+ Study Guide", "SANS Cyber Aces", "Cybrary"]
      },
      {
        step: 4,
        title: "Ethical Hacking & Penetration Testing",
        description: "Learn vulnerability assessment, penetration testing, and ethical hacking techniques.",
        duration: "3-4 months",
        resources: ["CEH Certification", "Hack The Box", "OSCP Certification"]
      },
      {
        step: 5,
        title: "Specialize & Certify",
        description: "Choose a specialization: SOC Analyst, Pen Tester, or Cloud Security. Get CISSP or CISM certification.",
        duration: "3-4 months",
        resources: ["CISSP Study Guide", "SANS Institute", "EC-Council Courses"]
      }
    ],
    tools: ["Kali Linux", "Wireshark", "Metasploit", "Nmap", "Burp Suite", "SIEM Tools"],
    degree: "B.Tech in Computer Science, Cybersecurity, or Information Technology",
    futureScope: "Security Architect, CISO, Penetration Tester, Security Consultant",
    salary: "$80,000 - $130,000"
  },

  "UI/UX Designer": {
    description: "UI/UX Designers create user-centered digital experiences that are both functional and visually appealing.",
    steps: [
      {
        step: 1,
        title: "Design Fundamentals",
        description: "Learn color theory, typography, layout, visual hierarchy, and design principles.",
        duration: "1-2 months",
        resources: ["Design Fundamentals on Coursera", "Canva Design School", "Nielsen Norman Group Articles"]
      },
      {
        step: 2,
        title: "UX Research & User Psychology",
        description: "Study user research methods, personas, user journeys, and cognitive psychology in design.",
        duration: "2-3 months",
        resources: ["Google UX Design Certificate", "Don't Make Me Think (Book)", "UX Research Methods"]
      },
      {
        step: 3,
        title: "Master Design Tools",
        description: "Become proficient in Figma, Adobe XD, and prototyping tools. Create wireframes and mockups.",
        duration: "2-3 months",
        resources: ["Figma Tutorial", "Adobe XD Course", "InVision Prototyping"]
      },
      {
        step: 4,
        title: "Interaction Design & Prototyping",
        description: "Create interactive prototypes, micro-interactions, and animations. Learn design systems.",
        duration: "2-3 months",
        resources: ["Interaction Design Foundation", "Principle App", "Framer"]
      },
      {
        step: 5,
        title: "Build Portfolio & Get Hired",
        description: "Create 3-5 case studies showing your design process. Include research, wireframes, and final designs.",
        duration: "2-3 months",
        resources: ["Behance", "Dribbble", "UX Portfolio Guide"]
      }
    ],
    tools: ["Figma", "Adobe XD", "Sketch", "InVision", "Zeplin", "Maze", "Hotjar"],
    degree: "B.Des in Interaction Design, or B.Tech with UX certification",
    futureScope: "Senior UX Designer, Design Lead, Head of Design, Product Designer",
    salary: "$70,000 - $120,000"
  },

  "Digital Marketing Specialist": {
    description: "Digital Marketing Specialists develop and execute online marketing strategies to grow businesses.",
    steps: [
      {
        step: 1,
        title: "Marketing Fundamentals",
        description: "Learn marketing principles, consumer behavior, brand strategy, and the marketing mix.",
        duration: "1-2 months",
        resources: ["HubSpot Marketing Certification", "Kotler Marketing Management", "Google Fundamentals of Digital Marketing"]
      },
      {
        step: 2,
        title: "SEO & Content Marketing",
        description: "Master search engine optimization, keyword research, content strategy, and blogging.",
        duration: "2-3 months",
        resources: ["Moz SEO Guide", "Ahrefs Academy", "HubSpot Content Marketing"]
      },
      {
        step: 3,
        title: "Social Media & Paid Advertising",
        description: "Learn Facebook Ads, Google Ads, Instagram marketing, and social media strategy.",
        duration: "2-3 months",
        resources: ["Facebook Blueprint", "Google Ads Certification", "Hootsuite Academy"]
      },
      {
        step: 4,
        title: "Analytics & Data-Driven Marketing",
        description: "Master Google Analytics, conversion optimization, A/B testing, and marketing attribution.",
        duration: "2-3 months",
        resources: ["Google Analytics Certification", "CXL Institute", "Optimizely Academy"]
      },
      {
        step: 5,
        title: "Specialize & Build Portfolio",
        description: "Choose a specialization: Email Marketing, Influencer Marketing, or Growth Hacking. Build case studies.",
        duration: "2-3 months",
        resources: ["Mailchimp Academy", "Growth Hacking Course", "Digital Marketing Portfolio Guide"]
      }
    ],
    tools: ["Google Analytics", "SEMrush", "HubSpot", "Mailchimp", "Hootsuite", "Canva", "Google Ads"],
    degree: "BBA in Marketing, B.Com, or any degree with digital marketing certification",
    futureScope: "Marketing Manager, CMO, Growth Hacker, Digital Marketing Director",
    salary: "$55,000 - $100,000"
  },

  "Machine Learning Engineer": {
    description: "ML Engineers build, deploy, and maintain machine learning models in production environments.",
    steps: [
      {
        step: 1,
        title: "Strong Programming & Math Foundation",
        description: "Master Python, linear algebra, calculus, statistics, and probability theory.",
        duration: "2-3 months",
        resources: ["MIT Mathematics for CS", "Python Data Science Handbook", "3Blue1Brown"]
      },
      {
        step: 2,
        title: "Machine Learning Algorithms",
        description: "Deep dive into ML algorithms, model evaluation, feature engineering, and Scikit-learn.",
        duration: "3-4 months",
        resources: ["Andrew Ng ML Course", "Hands-On ML Book", "Kaggle Learn"]
      },
      {
        step: 3,
        title: "Deep Learning Frameworks",
        description: "Master TensorFlow and PyTorch. Build CNNs, RNNs, Transformers, and GANs.",
        duration: "3-4 months",
        resources: ["Deep Learning Specialization", "Fast.ai", "PyTorch Documentation"]
      },
      {
        step: 4,
        title: "MLOps & Production Deployment",
        description: "Learn Docker, Kubernetes, CI/CD for ML, model monitoring, and cloud ML platforms.",
        duration: "2-3 months",
        resources: ["MLOps Specialization", "AWS SageMaker", "MLflow Documentation"]
      },
      {
        step: 5,
        title: "Specialize & Build Projects",
        description: "Focus on NLP, Computer Vision, or Recommendation Systems. Build production-grade projects.",
        duration: "3-4 months",
        resources: ["Hugging Face Course", "Papers With Code", "Kaggle Competitions"]
      }
    ],
    tools: ["Python", "TensorFlow", "PyTorch", "Docker", "Kubernetes", "MLflow", "AWS SageMaker"],
    degree: "B.Tech/M.Tech in Computer Science, AI, or Mathematics",
    futureScope: "Senior ML Engineer, AI Research Scientist, ML Architect",
    salary: "$110,000 - $170,000"
  },

  "Product Manager": {
    description: "Product Managers lead product development from ideation to launch, working with engineering, design, and business teams.",
    steps: [
      {
        step: 1,
        title: "Product Thinking & Strategy",
        description: "Learn product strategy, market research, competitive analysis, and product vision.",
        duration: "1-2 months",
        resources: ["Inspired by Marty Cagan", "Product School", "Reforge"]
      },
      {
        step: 2,
        title: "User Research & Customer Discovery",
        description: "Master user interviews, surveys, usability testing, and translating insights into requirements.",
        duration: "2-3 months",
        resources: ["The Mom Test (Book)", "IDEO Design Thinking", "UserTesting Academy"]
      },
      {
        step: 3,
        title: "Agile & Product Development",
        description: "Learn Scrum, Kanban, sprint planning, backlog management, and working with engineering teams.",
        duration: "2-3 months",
        resources: ["Scrum.org", "Atlassian Agile Guide", "Product Management Certification"]
      },
      {
        step: 4,
        title: "Data Analysis & Metrics",
        description: "Master product analytics, KPIs, A/B testing, funnel analysis, and data-driven decision making.",
        duration: "2-3 months",
        resources: ["Mixpanel Academy", "Amplitude Analytics", "SQL for Product Managers"]
      },
      {
        step: 5,
        title: "Build Portfolio & Network",
        description: "Create product case studies, contribute to open source products, and network in PM communities.",
        duration: "2-3 months",
        resources: ["Product Hunt", "PM LinkedIn Groups", "ProductHired"]
      }
    ],
    tools: ["Jira", "Confluence", "Figma", "Mixpanel", "Amplitude", "Notion", "Roadmunk"],
    degree: "Any bachelor's degree; MBA preferred for senior roles",
    futureScope: "Senior PM, Director of Product, VP of Product, CPO",
    salary: "$100,000 - $160,000"
  },

  "Cloud Architect": {
    description: "Cloud Architects design and oversee cloud computing strategies and infrastructure for organizations.",
    steps: [
      {
        step: 1,
        title: "Networking & Linux Fundamentals",
        description: "Master TCP/IP, DNS, load balancing, Linux administration, and virtualization concepts.",
        duration: "2-3 months",
        resources: ["CompTIA Network+", "Linux Foundation", "VMware Fundamentals"]
      },
      {
        step: 2,
        title: "Cloud Platform Basics",
        description: "Learn AWS, Azure, or GCP fundamentals. Understand compute, storage, networking, and databases.",
        duration: "2-3 months",
        resources: ["AWS Cloud Practitioner", "Azure Fundamentals AZ-900", "Google Cloud Fundamentals"]
      },
      {
        step: 3,
        title: "DevOps & Infrastructure as Code",
        description: "Master Docker, Kubernetes, Terraform, CI/CD pipelines, and automation.",
        duration: "3-4 months",
        resources: ["Docker & Kubernetes Course", "Terraform Documentation", "GitHub Actions"]
      },
      {
        step: 4,
        title: "Cloud Architecture & Security",
        description: "Learn cloud architecture patterns, high availability, disaster recovery, and cloud security.",
        duration: "3-4 months",
        resources: ["AWS Solutions Architect Professional", "Cloud Security Alliance", "Well-Architected Framework"]
      },
      {
        step: 5,
        title: "Get Certified & Specialize",
        description: "Earn AWS Solutions Architect, Azure Solutions Architect, or GCP Professional Cloud Architect certification.",
        duration: "2-3 months",
        resources: ["A Cloud Guru", "Linux Academy", "Cloud Guru Practice Exams"]
      }
    ],
    tools: ["AWS/Azure/GCP", "Terraform", "Docker", "Kubernetes", "Ansible", "Jenkins", "Prometheus"],
    degree: "B.Tech in Computer Science or Information Technology",
    futureScope: "Principal Cloud Architect, VP of Infrastructure, CTO",
    salary: "$120,000 - $180,000"
  }
};

// Default roadmap for careers not in the detailed list
const getDefaultRoadmap = (careerName) => ({
  description: `A comprehensive career path for ${careerName}`,
  steps: [
    {
      step: 1,
      title: "Build Foundation Knowledge",
      description: `Learn the fundamental concepts and principles of ${careerName}.`,
      duration: "2-3 months",
      resources: ["Online courses", "Books", "YouTube tutorials"]
    },
    {
      step: 2,
      title: "Develop Core Skills",
      description: "Practice and develop the essential skills required for this career.",
      duration: "3-4 months",
      resources: ["Coursera", "Udemy", "edX"]
    },
    {
      step: 3,
      title: "Gain Practical Experience",
      description: "Work on real projects, internships, or freelance work to build experience.",
      duration: "3-6 months",
      resources: ["Internships", "Freelance platforms", "Open source projects"]
    },
    {
      step: 4,
      title: "Get Certified",
      description: "Obtain relevant certifications to validate your skills.",
      duration: "2-3 months",
      resources: ["Industry certifications", "Professional associations"]
    },
    {
      step: 5,
      title: "Build Portfolio & Network",
      description: "Create a portfolio showcasing your work and build professional connections.",
      duration: "Ongoing",
      resources: ["LinkedIn", "GitHub", "Professional meetups"]
    }
  ],
  tools: ["Industry-standard tools", "Relevant software", "Professional platforms"],
  degree: "Relevant bachelor's degree or equivalent experience",
  futureScope: "Senior roles, management positions, consulting",
  salary: "Varies by location and experience"
});

const getRoadmap = (careerName) => {
  return roadmaps[careerName] || getDefaultRoadmap(careerName);
};

module.exports = { getRoadmap, roadmaps };
