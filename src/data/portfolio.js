import fishermanThumb from '../assets/art/card-fisherman.jpg'
import searescueThumb from '../assets/art/card-searescue.jpg'
import coderagThumb from '../assets/art/card-coderag.jpg'
import sscmockThumb from '../assets/art/card-sscmock.jpg'
import examtypeThumb from '../assets/art/card-examtype.jpg'
import worldcupThumb from '../assets/art/card-worldcup.jpg'

import fakereviewThumb from '../assets/art/lab-fakereview.jpg'
import dudhwalaLogo from '../assets/art/lab-dudhwala.jpg'
import bingetimeLogo from '../assets/art/lab-bingetime-logo.png'
import fridgeLogo from '../assets/art/lab-fridge-logo.png'
import focuslogLogo from '../assets/art/lab-focuslog-logo.png'
import expenseLogo from '../assets/art/lab-expense-logo.png'
import sscLogo from '../assets/art/lab-ssc-logo.png'

export const PROFILE = {
  monogram: 'PRANAV LAL',
  name: 'Pranav Lal K B',
  subtitle: 'Python · Applied AI · Full-Stack · Mobile',
  tagline: 'Building practical software and useful AI systems that solve real-world problems.',
  educationBadge: 'MCA',
  location: 'THRISSUR, KERALA',
  status: 'OPEN TO ROLES',
  email: 'pranavlal18@gmail.com',
  github: 'https://github.com/pranavlal18',
  githubLabel: 'github.com/pranavlal18',
  linkedin: 'https://www.linkedin.com/in/pranavlalkb',
  linkedinLabel: 'linkedin.com/in/pranavlalkb',
  sideTags: ['AI SYSTEMS', 'WEB APPS', 'MOBILE APPS', 'REAL WORLD'],
  aboutParagraphs: [
    "I'm a software developer who builds things that solve real problems, working across applied AI, machine learning, full-stack and cross-platform mobile development.",
    'From AI agents and predictive models to offline-first mobile apps and interactive experiences, I enjoy the whole process: understanding the problem, figuring out the pieces, and making them work together.',
  ],
}

export const SELECTED_WORK = [
  {
    id: 'fisherman',
    title: 'Fisherman Safety Agent',
    shortTitle: 'Fisherman Safety Agent',
    tags: ['AI', 'LangGraph', 'FastAPI'],
    category: 'Applied AI',
    year: '2026',
    image: fishermanThumb,
    tilt: -3,
    summary:
      'An AI-powered marine safety advisory system for fishermen along the Kerala coast. Combines real-time ocean data, INCOIS Potential Fishing Zone (PFZ) forecasts, IMD alerts, and boat-specific profiles to return GO / CAUTION / NO_GO decisions with fuel estimates and Malayalam voice advisories.',
    highlights: [
      '9-node LangGraph workflow with deterministic rule-based fallback if LLM providers are unavailable.',
      'Ranks PFZ fishing zones by a composite Relative Utility Score (SST gradient, fuel cost, current & wave alignment).',
      'Bilingual English / Malayalam Leaflet interface with Groq -> Gemini failover and Microsoft Edge TTS voice output.',
    ],
    pipeline: ['Boat Profile + Ocean Data', 'IMD / Red Alert Gate', '9-Node LangGraph Engine', 'PFZ Rank & Fuel Math', 'Malayalam Voice + Map'],
    stack: ['Python', 'LangGraph', 'FastAPI', 'Groq', 'Next.js', 'Leaflet', 'edge-tts'],
    repo: 'https://github.com/pranavlal18/fisherman-safety-agent',
    live: null,
  },
  {
    id: 'searescue',
    title: 'SeaRescue Agent',
    shortTitle: 'SeaRescue Agent',
    tags: ['CV', 'OpenCV', 'AWS'],
    category: 'Applied AI',
    year: '2026',
    image: searescueThumb,
    tilt: -1.5,
    summary:
      'An agentic maritime vision system built for the OpenCV AI Competition 2026 (powered by AWS) that detects people in water from UAV imagery, re-examines uncertain frame regions on demand, and leaves an auditable evidence trail for every decision.',
    highlights: [
      'Replaces expensive fixed high-resolution inference with adaptive zooming onto uncertain water regions.',
      'Built for aerial search-and-rescue where a swimmer occupies only a handful of pixels.',
      'Logs an auditable evidence trail behind every detection verdict.',
    ],
    pipeline: ['UAV Frame Ingest', 'Coarse Detection', 'Uncertainty Gate', 'On-Demand High-Res Zoom', 'Auditable Evidence Log'],
    stack: ['Python', 'OpenCV', 'AWS', 'Agentic Vision'],
    repo: 'https://github.com/pranavlal18/opencv-hackathon',
    live: null,
  },
  {
    id: 'coderag',
    title: 'CodeRAG',
    shortTitle: 'CodeRAG',
    tags: ['RAG', 'ChromaDB', 'BM25'],
    category: 'Applied AI',
    year: '2026',
    image: coderagThumb,
    tilt: 1,
    summary:
      'Multi-repository Retrieval-Augmented Generation (RAG) system for GitHub codebases enabling conversational Q&A over source code using AST-aware chunking, hybrid retrieval, and cross-encoder reranking.',
    highlights: [
      'AST-aware Python code chunking stored in isolated per-repository ChromaDB collections.',
      'Hybrid dense vector + BM25 lexical retrieval refined with cross-encoder reranking.',
      'Multi-turn conversational workflow orchestrated with LangGraph and served over FastAPI.',
    ],
    pipeline: ['GitHub Repo Ingest', 'AST Python Chunking', 'Dense + BM25 Retrieval', 'Cross-Encoder Rerank', 'Cited LangGraph Q&A'],
    stack: ['Python', 'LangGraph', 'ChromaDB', 'BM25', 'FastAPI'],
    repo: 'https://github.com/pranavlal18/coderag',
    live: null,
  },
  {
    id: 'sscmock',
    title: 'SSC Mock',
    shortTitle: 'SSC Mock',
    tags: ['Mobile', 'Expo', 'SQLite'],
    category: 'Mobile',
    year: '2026',
    image: sscmockThumb,
    tilt: 2,
    summary:
      'Cross-platform React Native exam preparation app built with Expo Router that bundles the complete question bank, notes, and previous-year papers in a local SQLite database so every core feature works offline.',
    highlights: [
      'Zero-network experience powered by an embedded SQLite question bank and notes store.',
      'Optional online refreshes for Current Affairs and dated official exam papers.',
      'Ships fixes rapidly via Expo EAS over-the-air updates.',
    ],
    pipeline: ['Bundled SQLite DB', 'Offline Mock Engine', 'Optional CA Refresh', 'EAS OTA Updates'],
    stack: ['TypeScript', 'React Native', 'Expo Router', 'SQLite', 'EAS Update'],
    repo: 'https://github.com/pranavlal18/ssc-cgl-rn',
    live: null,
  },
  {
    id: 'examtype',
    title: 'ExamType Practice',
    shortTitle: 'ExamType Practice',
    tags: ['TypeScript', 'Next.js'],
    category: 'Full-Stack',
    year: '2026',
    image: examtypeThumb,
    tilt: -1.5,
    summary:
      'Free, open-source typing practice platform tailored for Indian government competitive exams and general typing speed improvement.',
    highlights: [
      'Designed around real exam typing drills with instant speed and accuracy feedback.',
      'Completely free, open-source, and deployed live on Vercel.',
    ],
    pipeline: ['Exam Presets', 'Real-Time Keystroke Diff', 'WPM & Accuracy Metrics', 'Drill Summary'],
    stack: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS'],
    repo: 'https://github.com/pranavlal18/examtype-practice',
    live: 'https://examtype-practice.vercel.app/',
  },
  {
    id: 'worldcup',
    title: 'World Cup 2026 Forecast',
    shortTitle: 'World Cup 2026 Forecast',
    tags: ['ML', 'LightGBM'],
    category: 'ML / Data',
    year: '2026',
    image: worldcupThumb,
    tilt: 2.5,
    summary:
      'A live FIFA World Cup 2026 forecasting platform that predicts match outcomes with LightGBM (Elo + form features) and continuously updates tournament-winning odds via large-scale Monte Carlo simulations.',
    highlights: [
      'Estimates win, draw, and loss probabilities for every fixture from Group Stage to Final.',
      'Engineered Elo ratings, recent form, and team strength features for LightGBM.',
      'Re-runs tournament simulations live as actual match results arrive.',
    ],
    pipeline: ['Elo + Form Features', 'LightGBM Predictor', 'Monte Carlo Sim', 'Live Bracket Odds'],
    stack: ['Python', 'LightGBM', 'Monte Carlo', 'Vercel'],
    repo: 'https://github.com/pranavlal18/world-cup-forecast',
    live: 'https://world-cup-forecast.vercel.app',
  },
]

export const LAB_PROJECTS = [
  {
    id: 'dudhwala',
    title: 'DudhWala',
    subtitle: 'Dairy Distribution',
    tags: ['Expo', 'Supabase'],
    badges: ['MOBILE', 'BUSINESS OPERATIONS', 'OFFLINE-FIRST'],
    image: dudhwalaLogo,
    isLogo: true,
    posterStyle: 'dudhwala',
    summary:
      'A production-ready dairy distribution management application, deployed and used by a client to manage daily orders, delivery operations, staff coordination and payment collection through dedicated owner and driver workflows.',
    highlights: [
      'Bulk delivery planning and quantity adjustments across multiple shops.',
      'Separate owner and driver workflows for daily operations.',
      'Delivery tracking with optional GPS verification and payment collection.',
      'Offline-tolerant caching, cloud synchronization and PDF reporting.',
    ],
    pipeline: [
      'Owner Plans Deliveries',
      'Daily Orders Generated',
      'Driver Follows Delivery Route',
      'Delivery & Payment Recorded',
      'Reconciliation & PDF Reports',
    ],
    stack: [
      'React Native',
      'Expo',
      'Supabase',
      'PostgreSQL',
      'Expo Location',
      'Sentry',
      'EAS Updates',
    ],
    repo: null,
    privateRepo: true,
    live: null,
  },
  {
    id: 'fakereview',
    title: 'Fake Review Detector',
    subtitle: 'NLP Classifier',
    tags: ['ML', 'FastAPI'],
    image: fakereviewThumb,
    posterStyle: 'photo',
    summary:
      'ML system classifying product reviews as Fake or Original using a Logistic Regression pipeline served through FastAPI with PostgreSQL logging and Docker Compose bring-up.',
    stack: ['Python', 'scikit-learn', 'FastAPI', 'PostgreSQL', 'Docker'],
    repo: 'https://github.com/pranavlal18/fake-review-detector',
    live: null,
  },
  {
    id: 'bingetime',
    title: 'BingeTime',
    subtitle: 'TV & Movie Tracker',
    tags: ['Expo', 'TMDb'],
    image: bingetimeLogo,
    isLogo: true,
    posterStyle: 'bingetime',
    summary:
      'A personal TV show and movie tracker built with Expo, React Native, Supabase, and TMDb — designed for private, local-first tracking.',
    stack: ['TypeScript', 'React Native', 'Expo', 'Supabase', 'TMDb'],
    repo: 'https://github.com/pranavlal18/bingetime',
    live: null,
  },
  {
    id: 'fridge',
    title: "What's in My Fridge?",
    subtitle: 'Kitchen Companion',
    tags: ['Mobile', 'Kitchen'],
    badges: ['MOBILE', '3D EXPERIENCE', 'OFFLINE-FIRST'],
    image: fridgeLogo,
    isLogo: true,
    posterStyle: 'fridge',
    summary:
      'A mobile kitchen companion that brings fridge, freezer and pantry inventory together with recipe discovery, meal planning and smart shopping lists, featuring an interactive 3D refrigerator.',
    highlights: [
      'Unified fridge, freezer and pantry inventory with quantity and expiry tracking.',
      'Recipe matching based on available ingredients, quantities and dietary preferences.',
      'Weekly meal planning with automatically generated shopping lists.',
      'Interactive 3D refrigerator with shelf, door and freezer inspection.',
      'Local-first architecture with persistent inventory and preferences.',
    ],
    pipeline: [
      'Add & Manage Ingredients',
      'Local Inventory Store',
      'Recipe Matching & Use-Soon Tracking',
      'Weekly Meal Planning',
      'Automatic Shopping List',
    ],
    pipelineBranch: {
      from: 'Local Inventory Store',
      label: 'Interactive 3D Fridge Visualization',
    },
    stack: [
      'React Native',
      'Expo',
      'TypeScript',
      'Zustand',
      'AsyncStorage',
      'Three.js',
      'React Three Fiber',
      'Drei',
    ],
    repo: 'https://github.com/pranavlal18/whats-in-my-fridge',
    live: null,
  },
  {
    id: 'salespilot',
    title: 'SalesPilot AI',
    subtitle: 'Outreach Agent',
    tags: ['LangGraph', 'AI'],
    posterStyle: 'cobalt-rings',
    summary:
      'AI-powered sales assistant that analyzes leads and generates personalized outreach messages with a five-step LangGraph pipeline and human review gate.',
    stack: ['Python', 'LangGraph', 'FastAPI', 'PostgreSQL', 'Langfuse'],
    repo: 'https://github.com/pranavlal18/salespilot-ai',
    live: null,
  },
  {
    id: 'expense',
    title: 'Expense Tracker',
    subtitle: 'Finance & Loans',
    tags: ['Expo', 'Offline'],
    image: expenseLogo,
    isLogo: true,
    posterStyle: 'expense',
    summary:
      'Offline-first personal expense and loan tracker built with React Native (Expo) and TypeScript.',
    stack: ['TypeScript', 'React Native', 'Expo'],
    repo: 'https://github.com/pranavlal18/expense-tracker-app',
    live: null,
  },
  {
    id: 'attendance',
    title: 'Attendance System',
    subtitle: 'Workforce Tracker',
    tags: ['Next.js', 'Supabase'],
    posterStyle: 'ink-dial',
    summary:
      'Full-featured Next.js 16 attendance management system built with React 19, Tailwind CSS, and Supabase — tracking daily duties, workers, earnings, and complete audit trails.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Supabase'],
    repo: 'https://github.com/pranavlal18/attendence-system',
    live: 'https://attendence-system-cyan.vercel.app',
  },
  {
    id: 'ssc-wall',
    title: 'SSC Mock',
    subtitle: 'Offline Exam Prep',
    tags: ['Expo', 'SQLite'],
    image: sscLogo,
    isLogo: true,
    posterStyle: 'ssc',
    summary:
      'Cross-platform React Native exam preparation app built with Expo Router that bundles the complete question bank, notes, and previous-year papers in a local SQLite database.',
    stack: ['TypeScript', 'React Native', 'Expo Router', 'SQLite', 'EAS Update'],
    repo: 'https://github.com/pranavlal18/ssc-cgl-rn',
    live: null,
  },
  {
    id: 'jobsearch',
    title: 'Job Search Agent',
    subtitle: 'Market Intelligence',
    tags: ['Python', 'AI'],
    posterStyle: 'orange-bars',
    summary:
      'AI-powered job market intelligence platform combining web scraping, analytics, resume analysis, career guidance, and job matching in one workflow.',
    stack: ['Python', 'Applied AI', 'Scraping'],
    repo: 'https://github.com/pranavlal18/job-search-agent',
    live: null,
  },
  {
    id: 'focuslog',
    title: 'FocusLog',
    subtitle: 'Deep Work Streaks',
    tags: ['Expo', 'Habits'],
    image: focuslogLogo,
    isLogo: true,
    posterStyle: 'focuslog',
    summary:
      'Focus-tracking app built with React Native (Expo) to build deep-work habits through real-time session monitoring, streak tracking, and personal insights.',
    stack: ['TypeScript', 'React Native', 'Expo'],
    repo: 'https://github.com/pranavlal18/focuslog',
    live: null,
  },
  {
    id: 'churn',
    title: 'Customer Churn',
    subtitle: 'Telco ML API',
    tags: ['Python', 'ML'],
    posterStyle: 'bone-halftone',
    summary:
      'Machine learning project predicting customer churn on the Telco dataset, training classification models and serving predictions through a REST API.',
    stack: ['Python', 'ML', 'REST API'],
    repo: 'https://github.com/pranavlal18/customer-churn',
    live: null,
  },
  {
    id: 'stockvision',
    title: 'StockVision',
    subtitle: 'Market Analytics',
    tags: ['Django', 'Finance'],
    posterStyle: 'ink-sun',
    summary:
      'Django-based stock analysis platform powered by yfinance with dashboards, portfolio management, historical charts, comparisons, and news insights.',
    stack: ['Python', 'Django', 'yfinance', 'SQLite'],
    repo: 'https://github.com/pranavlal18/StockVision',
    live: null,
  },
  {
    id: 'bookmark',
    title: 'Bookmark Manager',
    subtitle: 'Link Library',
    tags: ['TypeScript', 'Web'],
    posterStyle: 'pastel-steps',
    summary:
      'Web-based bookmark management system for storing, tagging, searching, and organizing collections of links cleanly.',
    stack: ['TypeScript', 'Web App'],
    repo: 'https://github.com/pranavlal18/bookmark_manager',
    live: null,
  },
  {
    id: 'chatapp',
    title: 'Chatty',
    subtitle: 'Real-Time Chat',
    tags: ['MERN', 'Socket.io'],
    posterStyle: 'cobalt-amp',
    summary:
      'Full-stack real-time chat application built with MERN, Socket.io instant messaging, JWT authentication, and online user presence tracking.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'Socket.io', 'JWT'],
    repo: 'https://github.com/pranavlal18/chat-app',
    live: null,
  },
  {
    id: 'webscraper',
    title: 'Web Scraper AI',
    subtitle: 'Ollama Extractor',
    tags: ['Ollama', 'Python'],
    posterStyle: 'peach-smear',
    summary:
      'Ollama-powered tool for automated web scraping and structured data extraction across dynamic pages.',
    stack: ['Python', 'Ollama', 'Scraping'],
    repo: 'https://github.com/pranavlal18/Web-Scraper-AI',
    live: null,
  },
  {
    id: 'localchat',
    title: 'Local AI Chatbot',
    subtitle: 'Offline LLM',
    tags: ['Ollama', 'Python'],
    posterStyle: 'orange-crescent',
    summary:
      'Conversational chatbot running completely locally on downloaded Ollama models with instant text-based responses.',
    stack: ['Python', 'Ollama', 'Local LLM'],
    repo: 'https://github.com/pranavlal18/Ai-chatbot-locally-',
    live: null,
  },
  {
    id: 'epetition',
    title: 'e-Petition',
    subtitle: 'Signature Portal',
    tags: ['Python', 'Web'],
    posterStyle: 'bone-grid',
    summary:
      'Interactive e-signature portal empowering users to raise, share, and support community petitions.',
    stack: ['Python', 'Web App'],
    repo: 'https://github.com/pranavlal18/e-Petition',
    live: null,
  },
  {
    id: 'movieapp',
    title: 'Movie App',
    subtitle: 'Mobile Discovery',
    tags: ['React Native', 'TS'],
    posterStyle: 'cobalt-rings',
    summary:
      'Mobile app built with React Native for browsing, searching, and exploring movies, ratings, trailers, and cast details.',
    stack: ['TypeScript', 'React Native', 'REST API'],
    repo: 'https://github.com/pranavlal18/movie-app',
    live: null,
  },
  {
    id: 'cryptotracker',
    title: 'Crypto Tracker',
    subtitle: 'Live Prices',
    tags: ['Next.js', 'API'],
    posterStyle: 'lime-halves',
    summary:
      'Next.js web app to search and track live cryptocurrency prices by symbol or dropdown selector.',
    stack: ['Next.js', 'JavaScript', 'API'],
    repo: 'https://github.com/pranavlal18/Cypto-price-tracker',
    live: null,
  },
  {
    id: 'weatherapp',
    title: 'Weather App',
    subtitle: 'Live Forecast',
    tags: ['React', 'JS'],
    posterStyle: 'pastel-steps',
    summary:
      'Interactive React weather app displaying current conditions and forecasts.',
    stack: ['React', 'JavaScript', 'Weather API'],
    repo: 'https://github.com/pranavlal18/Weather-App',
    live: null,
  },
  {
    id: 'langgraph-agent',
    title: 'LangGraph Agent',
    subtitle: 'Workflow Lab',
    tags: ['Python', 'AI'],
    posterStyle: 'ink-sun',
    summary:
      'Experimental stateful agent workflow built with Python and LangGraph.',
    stack: ['Python', 'LangGraph'],
    repo: 'https://github.com/pranavlal18/langgraph-agent',
    live: null,
  },
]

export const HERO_FOLDER_WORK = [
  {
    ...SELECTED_WORK.find((p) => p.id === 'searescue'),
    heroSubtitle: 'Computer Vision & Agentic AI',
    heroTags: ['OpenCV', 'AWS'],
  },
  {
    ...LAB_PROJECTS.find((p) => p.id === 'dudhwala'),
    heroSubtitle: 'Dairy Distribution System',
    heroTags: ['React Native', 'Supabase'],
  },
  {
    ...SELECTED_WORK.find((p) => p.id === 'coderag'),
    heroSubtitle: 'AI Codebase Assistant',
    heroTags: ['RAG', 'LangGraph'],
  },
  {
    ...LAB_PROJECTS.find((p) => p.id === 'fridge'),
    heroSubtitle: '3D Kitchen Companion',
    heroTags: ['Mobile', 'Three.js'],
  },
  {
    ...SELECTED_WORK.find((p) => p.id === 'worldcup'),
    heroSubtitle: 'Machine Learning & Sports Analytics',
    heroTags: ['LightGBM', 'Monte Carlo'],
  },
]

export const AWARDS = [
  {
    id: 'yip',
    title: 'Young Innovators\nProgramme',
    badge: 'DISTRICT WINNER',
    kind: 'trophy',
    cardBg: 'var(--badge-kraft)',
    pillBg: 'var(--orange)',
    pillInk: '#0E0E10',
    tilt: -2.5,
  },
  {
    id: 'asap',
    title: 'ASAP Kerala\nAI / ML Developer',
    badge: 'CERTIFICATION',
    kind: 'asap',
    cardBg: 'var(--ai-tint)',
    pillBg: 'var(--cobalt)',
    pillInk: '#FAF8F2',
    tilt: 1.5,
  },
  {
    id: 'aws',
    title: 'AWS Cloud\nPractitioner',
    badge: 'CERTIFICATION',
    kind: 'aws',
    cardBg: 'var(--mb-tint)',
    pillBg: 'var(--orange)',
    pillInk: '#0E0E10',
    tilt: -1.2,
  },
]

export const JOURNEY = [
  {
    type: 'experience',
    period: 'November 2026 – Present',
    title: 'Software Developer',
    org: 'Odin Technologies',
    detail:
      'Developing and enhancing the Odin P2P Platform, implementing assigned frontend and backend features, supporting inventory workflows, stock transactions and API integrations, and contributing to bug fixes, testing and code improvements.',
  },
  {
    type: 'certification',
    period: 'April 2026 – October 2026',
    title: 'AI/ML Certification',
    org: 'ASAP Kerala',
    detail:
      'Completed an Artificial Intelligence and Machine Learning certification program through ASAP Kerala.',
  },
  {
    type: 'experience',
    period: 'November 2025 – March 2026',
    title: 'Software Engineer Trainee',
    org: 'Digicyfr',
    detail:
      'Odoo ERP customization, Next.js web applications, API integrations, debugging and testing.',
  },
  {
    type: 'experience',
    period: 'June 2025 – September 2025',
    title: 'Fullstack Developer Intern',
    org: 'Odin Technologies',
    detail:
      'FastAPI, PostgreSQL backend services, REST APIs, Next.js UI components and database optimization.',
  },
  {
    type: 'education',
    period: '2023 – 2025',
    title: 'Master of Computer Applications (MCA)',
    org: 'Vidya Academy of Science & Technology',
    detail: 'CGPA: 8.3',
  },
  {
    type: 'education',
    period: '2020 – 2023',
    title: 'Bachelor of Computer Applications (BCA)',
    org: 'Christ College (Autonomous), Thrissur',
    detail: 'CGPA: 7.6',
  },
]

export const TECH_STACK = [
  {
    id: 'ai',
    title: 'AI ENGINEERING',
    summary: 'Building agentic AI systems, RAG pipelines, and production-oriented LLM applications.',
    items: 'LangChain · LangGraph · RAG · ChromaDB · Vector Search · Embeddings · Semantic Search · Tool Calling · AWS Bedrock · Groq · Langfuse',
    bg: 'var(--ai-tint)',
    icon: 'cpu',
  },
  {
    id: 'backend',
    title: 'BACKEND & DATA',
    summary: 'Scalable API development, relational databases, schema migrations, and containerized deployment.',
    items: 'Python · FastAPI · PostgreSQL · SQLAlchemy · Alembic · Docker · REST APIs · AWS Lambda',
    bg: 'var(--be-tint)',
    icon: 'layers',
  },
  {
    id: 'web',
    title: 'WEB & MOBILE',
    summary: 'Full-stack web development and cross-platform mobile applications with modern frontend technologies.',
    items: 'TypeScript · React · Next.js · React Native · Expo · Supabase · SQLite · Tailwind CSS',
    bg: 'var(--mb-tint)',
    icon: 'smartphone',
  },
  {
    id: 'ml',
    title: 'MACHINE LEARNING & DEEP LEARNING',
    summary: 'Predictive modeling, text classification, computer vision, and data-driven intelligent systems.',
    items: 'Scikit-learn · LightGBM · Pandas · NumPy · PyTorch · OpenCV · NLP · TF-IDF · Model Evaluation',
    bg: 'var(--ml-tint)',
    icon: 'chart',
  },
]
