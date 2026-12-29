export const PROFILE = {
  fullName: 'Mahesh Kumar Devarakonda',
  firstName: 'Mahesh',
  monogram: 'MKD',
  role: 'Full-Stack & AI Developer',
  location: 'Anantapur, Andhra Pradesh, India',
  phone: '+91-9014209263',
  phoneHref: 'tel:+919014209263',
  email: 'maheshdevarakonda678@gmail.com',
  githubUsername: 'Maheshdevarakonda',
  githubUrl: 'https://github.com/Maheshdevarakonda',
  linkedinUrl: 'https://linkedin.com/in/mahesh-devarakonda-247178327',
  heroSummary:
    'Computer Science undergraduate building responsive web applications, secure backend systems, and AI-powered applications.',
  aboutBio:
    'Mahesh Kumar Devarakonda is a B.Tech Computer Science and Engineering undergraduate at SRM University-AP (expected graduation May 2028, CGPA 8.1/10). He builds full-stack web applications using React, TypeScript, Node.js, Express.js, and MongoDB, with hands-on experience in secure authentication, real-time systems, database optimization, and CNN-based machine learning research.',
  careerInterests: [
    'Software Development Engineer',
    'Software Engineering Intern',
    'AI/ML Engineering',
    'Backend Development',
    'Full-Stack Development',
    'AI Application Development',
    'Product-Based Technology Companies',
  ],
};

export const EDUCATION = {
  university: 'SRM University – AP',
  location: 'Amaravati, Andhra Pradesh',
  degree: 'Bachelor of Technology (B.Tech)',
  branch: 'Computer Science and Engineering',
  duration: 'August 2024 – May 2028',
  expectedGraduation: 'May 2028',
  cgpa: '8.1 / 10',
  coursework: [
    'Data Structures and Algorithms',
    'Object-Oriented Programming',
    'Database Management Systems',
    'Artificial Intelligence',
    'Machine Learning',
    'Deep Learning',
    'Natural Language Processing',
    'Computer Vision',
    'Probability and Statistics',
    'Linear Algebra',
  ],
};

export const EXPERIENCE = [
  {
    number: '01',
    role: 'Research Intern – Machine Learning',
    organization: 'SRM University-AP',
    duration: 'Summer 2025',
    highlights: [
      'Built and trained a CNN-based image classification model to detect and classify corn leaf diseases from leaf image datasets.',
      'Applied data preprocessing techniques and data augmentation to improve model accuracy and robustness.',
      'Evaluated model performance under faculty guidance and documented research findings.',
    ],
  },
  {
    number: '02',
    role: 'Independent Developer',
    organization: 'Self-Initiated Projects, SRM University-AP',
    duration: 'August 2024 – Present',
    highlights: [
      'Built and shipped 4+ projects spanning full-stack development and AI API integration.',
      'Worked across frontend and backend development, designing and integrating REST APIs.',
      'Explored AI and LLM integration while actively studying machine learning fundamentals.',
      'Developed the AI Placement Preparation Platform with AI-powered feedback and study recommendations.',
    ],
  },
];

export const CERTIFICATIONS = [
  {
    title: 'MongoDB Certified Associate Developer',
    issuer: 'MongoDB',
  },
  {
    title: 'Google Student Ambassador Program – Certificate of Participation',
    issuer: 'Google',
  },
];

export const ACHIEVEMENTS = [
  {
    metric: '150+',
    label: 'LeetCode problems solved',
  },
  {
    metric: '10',
    label: 'Public GitHub repositories across Full-Stack, AI/ML & Systems',
  },
  {
    metric: 'CNN',
    label: 'Corn leaf disease detection research project at SRM University-AP',
  },
  {
    metric: 'SIH',
    label: 'Smart India Hackathon participant plus 3+ other hackathons',
  },
];

export const HACKATHON_TEAM = {
  teamName: 'NexoraAi',
  project: 'WattWise AI',
  note: 'Team Member: Devarakonda Mahesh Kumar.',
};

export const SKILL_CATEGORIES = [
  {
    number: '01',
    category: 'Programming Languages',
    skills: ['Python', 'C', 'C++', 'JavaScript', 'TypeScript', 'SQL', 'HTML', 'CSS'],
  },
  {
    number: '02',
    category: 'Frontend Development',
    skills: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive Web Design', 'Vite'],
  },
  {
    number: '03',
    category: 'Backend Development',
    skills: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'Socket.IO',
      'JWT Authentication',
      'Role-Based Access Control (RBAC)',
      'Zod',
    ],
  },
  {
    number: '04',
    category: 'Databases',
    skills: ['MongoDB', 'Mongoose', 'MongoDB Indexing', 'MySQL'],
  },
  {
    number: '05',
    category: 'AI & Machine Learning',
    skills: [
      'NumPy',
      'Pandas',
      'Matplotlib',
      'Scikit-learn',
      'Convolutional Neural Networks (CNN)',
      'Gemini API',
      'OpenAI API',
      'LLM Integration',
      'Prompt Engineering',
      'Retrieval-Augmented Generation (RAG)',
      'Supervised Learning',
      'Unsupervised Learning',
      'Neural Network Fundamentals',
    ],
  },
  {
    number: '06',
    category: 'Developer Tools',
    skills: [
      'Git',
      'GitHub',
      'Jupyter Notebook',
      'Visual Studio Code',
      'Postman',
      'Automated Testing',
    ],
  },
  {
    number: '07',
    category: 'Computer Science Concepts',
    skills: [
      'Data Structures and Algorithms',
      'Object-Oriented Programming',
      'Database Management Systems',
      'RESTful API Design',
      'Authentication and Authorization',
      'Role-Based Access Control',
      'JWT Authentication',
      'Software Development',
    ],
  },
];

export interface PortfolioProject {
  number: string;
  name: string;
  shortName: string;
  category: string;
  language: string;
  summary: string;
  stack: string[];
  highlights: string[];
  stats: { value: string; label: string }[];
  image?: string;
  visualKind?: 'car-rental' | 'cpu-ml' | 'student-rms';
  githubUrl: string;
  liveUrl?: string;
}

export const ALL_PROJECTS: PortfolioProject[] = [
  {
    number: '01',
    name: 'ResolveX',
    shortName: 'ResolveX',
    category: 'Multi-Tenant SaaS • Full-Stack',
    language: 'TypeScript',
    summary:
      'Multi-tenant complaint and service management platform where multiple organizations (ISP, bank, college) share one app while keeping every tenant’s data strictly isolated.',
    stack: ['React 18', 'TypeScript', 'Node 20', 'Express', 'MongoDB', 'Socket.IO', 'JWT', 'Zod'],
    highlights: [
      'Tenant-isolated complaint lifecycle for Customer, Employee, and Admin roles with SLA tracking and audit logs.',
      'JWT auth with bcrypt, Helmet, rate limiting, Zod validation, and server-assigned Socket.IO rooms.',
      'Includes node-cron SLA jobs, k6 load testing script, query explain tooling, Jest + Supertest, Vitest, and CI workflow.',
    ],
    stats: [
      { value: '3 Roles', label: 'Customer • Employee • Admin' },
      { value: 'Isolated', label: 'Multi-Tenant Data' },
      { value: 'Real-Time', label: 'Socket.IO + Cron SLA' },
    ],
    image: '/projects/resolvex.jpg',
    githubUrl: 'https://github.com/Maheshdevarakonda/ResolveX',
  },
  {
    number: '02',
    name: 'PlaceAI — Placement Prep',
    shortName: 'PlaceAI',
    category: 'Full-Stack SaaS • AI Platform',
    language: 'JavaScript',
    summary:
      'SaaS web application for placement preparation combining AI resume ATS analysis, mock interviews, DSA tracking, company-wise prep, study planning, career coaching, and gamification.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Redux Toolkit', 'Node.js', 'MongoDB Atlas', 'Gemini / OpenAI', 'Google OAuth'],
    highlights: [
      'AI Resume ATS Analyzer (PDF upload, score, keywords) and Resume Builder with PDF/DOCX export.',
      'Voice-enabled HR/Technical/Behavioral AI Mock Interviews and ChatGPT-style AI Career Coach.',
      'DSA Progress Tracker (Striver/Blind75/LeetCode), company prep (Google, Microsoft, Amazon, Adobe), XP/leaderboards & admin panel.',
    ],
    stats: [
      { value: '9 Modules', label: 'End-to-End Prep Suite' },
      { value: 'ATS + Voice', label: 'AI Resume & Interviews' },
      { value: 'OAuth + JWT', label: 'Vercel + Render Ready' },
    ],
    image: '/projects/placeai.jpg',
    githubUrl: 'https://github.com/Maheshdevarakonda/Ai-placement-preparation-platform',
  },
  {
    number: '03',
    name: 'Fraud Investigation Agent',
    shortName: 'Fraud Agent',
    category: 'Agentic AI • RAG • PyTorch',
    language: 'Python',
    summary:
      'Explainable AI/ML fraud investigation agent on the PaySim dataset where a PyTorch classifier flags suspicious transactions and a LangGraph agent investigates them with mandatory human approval.',
    stack: ['PyTorch MLP', 'LangGraph', 'FAISS', 'MiniLM RAG', 'SQLite (RO)', 'Gemini / Groq / Ollama', 'Streamlit'],
    highlights: [
      '3-tool LangGraph workflow: PyTorch MLP risk score, strictly read-only SQLite history query, and FAISS policy RAG search.',
      'Produces short cited case reports (`clear`, `review`, or `block`) with guardrails and deterministic fallback.',
      'Every proposed `block` decision pauses via LangGraph `interrupt` for mandatory human-in-the-loop approval.',
    ],
    stats: [
      { value: '3 Tools', label: 'MLP • SQLite RO • FAISS' },
      { value: 'HITL', label: 'Human Approval Interrupt' },
      { value: '1 ★', label: 'GitHub Star' },
    ],
    image: '/projects/fraud-agent.jpg',
    githubUrl: 'https://github.com/Maheshdevarakonda/Fraud-Investigation-Agent',
  },
  {
    number: '04',
    name: 'EchoLab — Fan Anomaly Detection',
    shortName: 'EchoLab',
    category: 'Acoustic ML • Edge AI',
    language: 'Python',
    summary:
      'Real-ML Streamlit web app detecting faulty industrial fans from audio using the MIMII / DCASE 2020 Task 2 (`fan id_00`) dataset, complete with training pipeline and Raspberry Pi version.',
    stack: ['Python', 'MobileNetV2 TFLite', 'GBDT + MLP', 'PCA', 'Streamlit', '515 Audio Features'],
    highlights: [
      'Trained on 1,418 real industrial fan recordings (1,011 healthy, 407 faulty; 16 kHz mono 10 s clips).',
      'Achieves 92.84% ± 1.27% ROC-AUC, 84.02% pAUC (FPR ≤ 0.1), and 88.51% Average Precision in 5-fold CV.',
      'Ultra-compact 2.82 MB live stack (2.24 MB ensemble + 0.58 MB quantized TFLite MobileNetV2) with spectrogram & 2D PCA plots.',
    ],
    stats: [
      { value: '92.84%', label: 'ROC-AUC (5-Fold CV)' },
      { value: '2.82 MB', label: 'Total Live Model Stack' },
      { value: '1,418', label: 'MIMII Fan Recordings' },
    ],
    image: '/projects/echolab.jpg',
    githubUrl: 'https://github.com/Maheshdevarakonda/EchoLab',
    liveUrl: 'https://echolab11.streamlit.app/',
  },
  {
    number: '05',
    name: 'Distributed Job Scheduler',
    shortName: 'Job Scheduler',
    category: 'Distributed Systems • Backend',
    language: 'Java',
    summary:
      'PostgreSQL-backed distributed job scheduler built with Java 21 and Spring Boot featuring DAG dependencies, multi-worker concurrency, leases, heartbeats, fencing tokens, and DLQ handling.',
    stack: ['Java 21', 'Spring Boot', 'PostgreSQL 16', 'Flyway', 'Docker Compose', 'JUnit 5', 'Testcontainers'],
    highlights: [
      'Safe concurrent job claiming via PostgreSQL `SELECT ... FOR UPDATE SKIP LOCKED` with partial queue indexes.',
      'DAG dependency scheduling with BFS cycle detection, priority ordering, delayed execution, and idempotency keys.',
      'Worker leases, heartbeats, `LeaseReaper`, monotonic `fence_token` against zombie completions, exponential backoff & DLQ.',
    ],
    stats: [
      { value: 'Java 21', label: 'Spring Boot + PG 16' },
      { value: 'DAG + DLQ', label: 'BFS Cycle Detection' },
      { value: 'Fenced', label: 'Leases & Heartbeats' },
    ],
    image: '/projects/job-scheduler.jpg',
    githubUrl: 'https://github.com/Maheshdevarakonda/distributed-job-scheduler',
  },
  {
    number: '06',
    name: 'Sign Ready — ISL Coach',
    shortName: 'Sign Ready',
    category: 'On-Device Android • Computer Vision',
    language: 'Kotlin',
    summary:
      '100% offline, privacy-first Indian Sign Language (ISL) practice coach for hearing parents and deaf children — zero cloud calls, zero accounts, with `INTERNET` permission explicitly removed.',
    stack: ['Kotlin', 'Android', 'CameraX', 'MediaPipe', 'TFLite 1D-CNN', 'Room DB', 'Offline TTS'],
    highlights: [
      'Real-time 30 fps pipeline: MediaPipe Hand (21×2) & Pose Landmarker → 45-frame ring buffer → 114.5 KB quantized TFLite 1D-CNN.',
      'Covers 12-sign vocabulary (`HELLO`, `THANK_YOU`, `YES`, `NO`, `PLEASE`, `SORRY`, `HELP`, `WATER`, `FOOD`, `MOTHER`, `FATHER`, `MORE`).',
      'Confidence thresholding with single corrective cues, Demo Mode, and Guided Practice backup when camera permission is denied.',
    ],
    stats: [
      { value: 'Offline', label: 'Zero INTERNET Permission' },
      { value: '114.5 KB', label: 'Quantized TFLite Model' },
      { value: '12 Signs', label: '30 fps Hand + Pose' },
    ],
    image: '/projects/sign-ready.jpg',
    githubUrl: 'https://github.com/Maheshdevarakonda/sign-ready',
  },
  {
    number: '07',
    name: 'BriefReady',
    shortName: 'BriefReady',
    category: 'AI Requirements Platform • Full-Stack',
    language: 'JavaScript',
    summary:
      'AI-powered requirement clarification and specification platform for freelancers and small teams — converts ambiguous client briefs into evidence-backed specs without turning assumptions into facts.',
    stack: ['React 19', 'Vite', 'Tailwind v4', 'Framer Motion', 'jsPDF', 'Node.js', 'MongoDB', 'Gemini 2.5 Flash', 'Zod'],
    highlights: [
      'AI modules for requirement extraction, ambiguity detection, clarification questions, contradiction checks, and spec drafting.',
      'Deterministic safeguards: verbatim substring evidence verification, contradiction preservation, and weighted readiness scoring.',
      'Structured Zod AI output validation, JWT auth, Helmet, rate limiting, and client-side PDF generation via jsPDF.',
    ],
    stats: [
      { value: 'Verified', label: 'Substring Evidence Check' },
      { value: 'React 19', label: 'Gemini 2.5 Flash + Zod' },
      { value: 'PDF Export', label: 'Client-Side via jsPDF' },
    ],
    image: '/projects/briefready.jpg',
    githubUrl: 'https://github.com/Maheshdevarakonda/BreifReady',
  },
  {
    number: '08',
    name: 'Smart Car Rental System',
    shortName: 'Car Rental',
    category: 'Full-Stack • Greedy Optimization',
    language: 'JavaScript',
    summary:
      'Full-stack car rental platform using data structures and a greedy algorithm to optimize vehicle selection based on lowest rental price, availability, and customer requirements.',
    stack: ['JavaScript', 'HTML5', 'CSS3', 'Node.js', 'Express.js', 'MongoDB'],
    highlights: [
      'Customer features: browse, search by model/type/price, instant booking, cancellation, and booking history.',
      'Admin dashboard: add/update/remove vehicles, monitor active bookings, and manage customer records.',
      'Greedy selection algorithm balances lowest price and maximum availability to speed bookings and cut conflicts.',
    ],
    stats: [
      { value: 'Greedy', label: 'Optimal Car Selection' },
      { value: '2 Portals', label: 'User & Admin Flows' },
      { value: 'Real-Time', label: 'MongoDB Availability' },
    ],
    image: undefined,
    visualKind: 'car-rental',
    githubUrl: 'https://github.com/Maheshdevarakonda/car-_rental-_sysytem',
  },
  {
    number: '09',
    name: 'CPU Performance Prediction',
    shortName: 'CPU Perf ML',
    category: 'Machine Learning • COA Project',
    language: 'Python',
    summary:
      'Predicts published relative CPU performance (PRP) from computer hardware specifications using Linear Regression trained on the real UCI Computer Hardware dataset (209 systems).',
    stack: ['Python', 'Pandas', 'Scikit-learn', 'Linear Regression', 'Matplotlib', 'Streamlit'],
    highlights: [
      'Uses the classic UCI dataset (Ein-Dor & Feldmesser, 1987) with 209 real CPUs and zero missing values.',
      'Models MYCT (converted to MHz), MMIN, MMAX, CACH, CHMIN, and CHMAX while excluding ERP to prevent target leakage.',
      'Trains and compares 3 models, saves the best artifact, and serves interactive predictions via Streamlit.',
    ],
    stats: [
      { value: '209 CPUs', label: 'Real UCI Hardware Data' },
      { value: '6 Features', label: 'Leak-Free Regression' },
      { value: 'Live App', label: 'Deployed on Streamlit' },
    ],
    image: undefined,
    visualKind: 'cpu-ml',
    githubUrl: 'https://github.com/Maheshdevarakonda/CPU-performance-using-Machine-learning',
    liveUrl:
      'https://cpu-performance-using-machine-learning-mxnfj4tgoc9x7dyjosz2id.streamlit.app/',
  },
  {
    number: '10',
    name: 'Students Resource Management',
    shortName: 'Student RMS',
    category: 'Systems Programming • Academic Project',
    language: 'C',
    summary:
      'Structured C-based academic project for managing student resources and records with clean modular logic and core programming fundamentals.',
    stack: ['C', 'Data Structures', 'File / Record Handling'],
    highlights: [
      'Built in C as a dedicated student resource management application.',
      'Focuses on core structured programming, modular record handling, and fundamental data organization.',
      'Source repository maintained publicly on GitHub.',
    ],
    stats: [
      { value: 'C Lang', label: 'Core Systems Code' },
      { value: 'Modular', label: 'Structured Design' },
      { value: 'GitHub', label: 'Public Repository' },
    ],
    image: undefined,
    visualKind: 'student-rms',
    githubUrl: 'https://github.com/Maheshdevarakonda/Students-Resource-Management-System',
  },
];
