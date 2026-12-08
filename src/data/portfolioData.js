/**
 * Centralized Portfolio Configuration for Yuvraj.
 * Update personal links, projects, skills, and achievements here.
 */

export const PERSONAL_INFO = {
  name: 'Yuvraj',
  brandHandle: 'yuvraj.ai',
  headline: "HEY, I'M YUVRAJ",
  subHeadline: 'AI & ROBOTICS STUDENT | DEVELOPER | TECHNOLOGY ENTHUSIAST',
  heroQuote: 'Turning curiosity into code and ideas into intelligent solutions.',
  tagline: 'Building Intelligent Systems. Exploring the Future of Technology.',
  shortIntro:
    "I'm Yuvraj, a Computer Science and Engineering student specializing in AI & Robotics at VIT Chennai. I'm passionate about building intelligent systems, exploring artificial intelligence, developing software, and understanding how technology can solve real-world problems. I enjoy experimenting with new technologies, learning by building, and continuously improving my technical skills.",
  typingRoles: [
    'AI Engineer',
    'Robotics Enthusiast',
    'Software Developer',
    'Cybersecurity Learner',
  ],
  hometown: 'Ganganagar, Rajasthan, India',
  currentLocation: 'Chennai, Tamil Nadu, India',
  degree: 'B.Tech in Computer Science and Engineering – AI & Robotics',
  university: 'Vellore Institute of Technology (VIT), Chennai',
  status: 'Undergraduate Student',
  careerInterests: [
    'Artificial Intelligence and Machine Learning',
    'Robotics and Automation',
    'Cybersecurity and Ethical Hacking',
    'Software Development',
    'Web Development',
    'Data Science',
    'Intelligent Systems',
  ],
  socials: {
    github: 'https://github.com/yuvraj312020',
    githubLabel: 'github.com/yuvraj312020',
    linkedin: 'https://www.linkedin.com/in/yuvraj-panwar-91a215299/',
    linkedinLabel: 'linkedin.com/in/yuvraj-panwar-91a215299',
    email: 'yuvraj40000@gmail.com',
    isPlaceholder: false,
  },
  // Optional: configure a real endpoint (e.g. Formspree / Web3Forms) here
  contactFormEndpoint: '',
};

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Communities' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Education' },
  { id: 'beyond', label: 'Beyond Code' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'Curiosity-Driven Learning',
    description:
      'Diving deep into how algorithms, neural models, and physical systems work from first principles.',
    icon: 'Compass',
  },
  {
    title: 'Problem-Solving Mindset',
    description:
      'Breaking ambiguous real-world challenges into structured software architecture and testable experiments.',
    icon: 'Cpu',
  },
  {
    title: 'Continuous Experimentation',
    description:
      'Learning by building—prototyping Python tools, web interfaces, and AI concepts iteratively.',
    icon: 'FlaskConical',
  },
  {
    title: 'Team Collaboration',
    description:
      'Learning and building alongside fellow computer science, AI, and engineering peers at VIT Chennai.',
    icon: 'Users',
  },
  {
    title: 'Emerging Technologies',
    description:
      'Tracking advances across artificial intelligence, intelligent automation, cybersecurity, and embedded IoT.',
    icon: 'Radar',
  },
  {
    title: 'Technical & Creative Thinking',
    description:
      'Blending engineering rigor with visual communication, content writing, and design clarity.',
    icon: 'Sparkles',
  },
];

export const EDUCATION_TIMELINE = [
  {
    period: 'Current — Undergraduate',
    title: 'B.Tech in Computer Science & Engineering (AI & Robotics)',
    institution: 'Vellore Institute of Technology (VIT), Chennai',
    location: 'Chennai, Tamil Nadu, India',
    status: 'In Progress',
    description:
      'Focusing on core computer science, artificial intelligence, robotics systems, programming fundamentals, and hands-on engineering projects.',
  },
  {
    period: 'Foundation & Schooling',
    title: 'Senior Secondary & Early Tech Exploration',
    institution: 'Academic Record (Editable Placeholder)',
    location: 'Ganganagar, Rajasthan, India',
    status: 'Completed',
    isPlaceholder: true,
    description:
      'Built strong analytical foundations in mathematics and computing before relocating to Chennai for undergraduate engineering.',
  },
];

/**
 * Proficiency tiers are intentionally honest (no fake percentage bars):
 * - 'building': Solid working foundation & actively building with it
 * - 'learning': Actively studying & practicing through coursework/projects
 * - 'exploring': Exploring concepts, tools, and early experiments
 */
export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Languages powering scripts, logic & interfaces',
    accent: 'blue',
    items: [
      { name: 'Python', level: 'building', note: 'Automation, AI concepts & Flask' },
      { name: 'C++', level: 'building', note: 'Core programming & problem solving' },
      { name: 'HTML', level: 'building', note: 'Semantic web structure' },
      { name: 'CSS', level: 'building', note: 'Responsive layouts & styling' },
      { name: 'JavaScript', level: 'learning', note: 'Interactive frontend logic' },
    ],
  },
  {
    id: 'core-cs',
    title: 'Core Computer Science',
    subtitle: 'Foundational engineering principles',
    accent: 'violet',
    items: [
      { name: 'Programming Fundamentals', level: 'building', note: 'Clean logic & modular code' },
      { name: 'Object-Oriented Programming', level: 'building', note: 'Classes, abstraction & reuse' },
      { name: 'Problem Solving', level: 'building', note: 'Analytical decomposition' },
      { name: 'Data Structures & Algorithms', level: 'learning', note: 'Actively studying & practicing' },
    ],
  },
  {
    id: 'ai-data',
    title: 'AI & Data',
    subtitle: 'Specialization track & intelligent software',
    accent: 'cyan',
    items: [
      { name: 'Artificial Intelligence', level: 'learning', note: 'Core specialization at VIT' },
      { name: 'Machine Learning', level: 'learning', note: 'Models, patterns & evaluation' },
      { name: 'Data Science', level: 'learning', note: 'Data analysis & insight extraction' },
      { name: 'AI-based Applications', level: 'building', note: 'Turning models into usable tools' },
    ],
  },
  {
    id: 'development',
    title: 'Development',
    subtitle: 'Full-stack & application engineering',
    accent: 'blue',
    items: [
      { name: 'Web Development', level: 'building', note: 'Modern responsive web apps' },
      { name: 'Frontend Development', level: 'building', note: 'UI architecture & interactivity' },
      { name: 'Backend Development', level: 'learning', note: 'APIs, routing & server logic' },
      { name: 'Flask', level: 'learning', note: 'Python web services & dashboards' },
    ],
  },
  {
    id: 'other-interests',
    title: 'Other Technical Interests',
    subtitle: 'Cross-disciplinary domains under exploration',
    accent: 'violet',
    items: [
      { name: 'Robotics', level: 'exploring', note: 'Intelligent physical systems' },
      { name: 'Automation', level: 'building', note: 'Productivity & task workflows' },
      { name: 'IoT', level: 'exploring', note: 'Sensors & embedded connectivity' },
      { name: 'Cybersecurity', level: 'exploring', note: 'System defense & security mindset' },
      { name: 'Ethical Hacking', level: 'exploring', note: 'Understanding vulnerabilities responsibly' },
    ],
  },
];

export const ACTIVE_CLUBS = [
  {
    organization: 'Robotics Club – VIT Chennai',
    department: 'Robotics & Automation',
    role: 'Member',
    status: 'Active Member',
    description:
      'Engaging with robotics, automation, and engineering-based activities alongside fellow builders at VIT Chennai.',
    focusTags: ['Robotics', 'Automation', 'Embedded Systems', 'Engineering'],
    accent: 'cyan',
  },
];

export const COMMUNITY_INTERESTS = [
  {
    name: 'IEEE Computer Society',
    status: 'Community Interest',
    note: 'Interested in computing research, software standards, and technical publications.',
  },
  {
    name: 'IEEE Robotics and Automation Society (IEEE RAS)',
    status: 'Community Interest',
    note: 'Exploring academic and industry breakthroughs in autonomous systems and robotics.',
  },
];

export const PROJECT_CATEGORIES = [
  'All',
  'AI & Data',
  'Web & Software',
  'Automation',
  'Robotics & IoT',
];

export const PROJECTS = [
  {
    id: 'ai-market-pattern-analyzer',
    title: 'AI Market Pattern Analyzer',
    category: 'AI & Data',
    status: 'In Development',
    shortDescription:
      'An AI-powered platform designed to analyze Indian stock market patterns, identify trends, and explain market movements through an interactive dashboard.',
    architectureNote:
      'Designed around pattern recognition pipelines, structured time-series processing, and an interpretable dashboard layer that surfaces trend reasoning clearly.',
    tags: ['Python', 'AI / ML', 'Data Science', 'Flask', 'Interactive Dashboard'],
    githubUrl: 'https://github.com/yuvraj312020',
    liveDemoUrl: '',
    isPlaceholderLinks: true,
    visualType: 'market',
  },
  {
    id: 'personal-portfolio-website',
    title: 'Personal Portfolio Website',
    category: 'Web & Software',
    status: 'Active Build',
    shortDescription:
      'A responsive developer portfolio showcasing my technical journey, skills, projects, and achievements.',
    architectureNote:
      'Built with React, Vite, Tailwind CSS, Framer Motion, and custom 3D-projected HTML5 Canvas graphics with dark/light theme support and modular data config.',
    tags: ['React.js', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    githubUrl: 'https://github.com/yuvraj312020',
    liveDemoUrl: '#top',
    isPlaceholderLinks: true,
    visualType: 'portfolio',
  },
  {
    id: 'python-automation-projects',
    title: 'Python Automation Projects',
    category: 'Automation',
    status: 'In Development',
    shortDescription:
      'A collection of Python-based experiments and automation tools focused on improving productivity and solving practical problems.',
    architectureNote:
      'Iterative utility scripts exploring file workflows, repeatable task automation, and clean CLI ergonomics for everyday developer productivity.',
    tags: ['Python', 'Scripting', 'Automation', 'Problem Solving'],
    githubUrl: 'https://github.com/yuvraj312020',
    liveDemoUrl: '',
    isPlaceholderLinks: true,
    visualType: 'automation',
  },
  {
    id: 'robotics-iot-experiments',
    title: 'Robotics & IoT Experiments',
    category: 'Robotics & IoT',
    status: 'Exploring',
    shortDescription:
      'Exploring intelligent robotics systems, embedded technologies, sensors, and automation.',
    architectureNote:
      'Early-stage hardware-software exploration connecting sensor telemetry, embedded logic, and autonomous control fundamentals.',
    tags: ['Robotics', 'IoT', 'Sensors', 'C++', 'Automation'],
    githubUrl: 'https://github.com/yuvraj312020',
    liveDemoUrl: '',
    isPlaceholderLinks: true,
    visualType: 'robotics',
  },
];

export const ACHIEVEMENT_SLOTS = [
  {
    category: 'Academic Achievements',
    verified: false,
    title: 'Academic Milestones & Coursework Highlights',
    subtitle: 'Editable Placeholder',
    detail:
      'Space reserved for verified CGPA, academic honors, and standout AI & Robotics coursework once updated.',
  },
  {
    category: 'Certifications',
    verified: false,
    title: 'Verified Technical Certifications',
    subtitle: 'Editable Placeholder',
    detail:
      'Space reserved for completed AI, Python, Cybersecurity, or Cloud certifications with credential IDs.',
  },
  {
    category: 'Hackathons & Technical Events',
    verified: false,
    title: 'Hackathons, Workshops & Technical Summits',
    subtitle: 'Editable Placeholder',
    detail:
      'Space reserved for upcoming hackathons, robotics challenges, and technical symposium participation.',
  },
  {
    category: 'Future Accomplishments',
    verified: false,
    title: 'Research, Open Source & Engineering Goals',
    subtitle: 'Roadmap Slot',
    detail:
      'Dedicated slot for future open-source releases, intelligent systems prototypes, and engineering milestones.',
  },
];

export const BEYOND_CODING = [
  {
    title: 'Content Writing',
    description:
      'Distilling complex technical ideas, AI concepts, and learning notes into clear, engaging narratives.',
    icon: 'PenTool',
  },
  {
    title: 'Graphic Designing',
    description:
      'Crafting clean visual layouts, UI concepts, and crisp graphic compositions with modern typography.',
    icon: 'Palette',
  },
  {
    title: 'Video Editing',
    description:
      'Structuring pacing, motion, and storytelling for digital media and technical explainers.',
    icon: 'Film',
  },
  {
    title: 'Teaching & Mentoring',
    description:
      'Sharing what I learn with peers and breaking down intimidating topics into approachable steps.',
    icon: 'GraduationCap',
  },
  {
    title: 'Creative Problem-Solving',
    description:
      'Approaching challenges from unconventional angles by combining design intuition and engineering logic.',
    icon: 'Lightbulb',
  },
  {
    title: 'Technology Exploration',
    description:
      'Staying endlessly curious about emerging tools across robotics, security, and intelligent software.',
    icon: 'Telescope',
  },
];

export const TERMINAL_PRESETS = {
  whoami: [
    'name: Yuvraj',
    'degree: B.Tech CSE (AI & Robotics) @ VIT Chennai',
    'origin: Ganganagar, Rajasthan -> Chennai, Tamil Nadu',
    'mission: "Turning curiosity into code and ideas into intelligent solutions."',
  ],
  stack: [
    'languages: [Python, C++, HTML, CSS, JavaScript]',
    'building_with: [Web Dev, Flask, AI Applications, Automation]',
    'learning: [Data Structures & Algorithms, Machine Learning, Data Science]',
    'exploring: [Robotics, IoT, Cybersecurity, Ethical Hacking]',
  ],
  clubs: [
    '[ACTIVE] Robotics Club – VIT Chennai (Member)',
    '[INTEREST] IEEE Computer Society, IEEE Robotics and Automation Society (IEEE RAS)',
  ],
  help: [
    'Available commands: whoami | stack | clubs | focus | clear',
    'Click any quick-command chip below or type a command and press Enter.',
  ],
  focus: [
    'Current Focus:',
    '  1. Mastering Data Structures & Algorithms alongside C++ and Python',
    '  2. Developing the AI Market Pattern Analyzer dashboard',
    '  3. Hands-on AI/ML, Python automation, and Robotics/IoT exploration',
  ],
};
