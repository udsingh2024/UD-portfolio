export type ProjectVisualType =
  | 'xpertadvicehub'
  | 'ecointellect'
  | 'virtual-assistant'
  | 'portfolio'
  | 'spotify-backend'
  | 'youtube-clone';

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitleTag: string;
  category: string;
  year: string;
  shortDescription: string;
  techStack: string[];
  isStackConfigurable?: boolean;
  status: string;
  accentColor: string;
  layoutVariant: 'wide' | 'tall' | 'standard';
  visualType: ProjectVisualType;
  overview: string;
  problemStatement: string;
  objective: string;
  architecture: string;
  features: string[];
  implementationDetails: string[];
  challengesAndSolutions: string[];
  verifiedResults: string[];
  githubUrl: string | null;
  liveUrl: string | null;
}

export const projectsData: ProjectItem[] = [
  {
    id: 'xpertadvicehub',
    number: '01',
    title: 'XpertAdviceHub',
    subtitleTag: 'College Major Project',
    category: 'College Major Project · MERN Stack',
    year: '2025',
    shortDescription:
      'Role-Based Service Marketplace — architected a multi-role MERN app (Customer, Expert, Admin, Super Admin dashboards) with JWT auth, 20+ REST endpoints, and sub-200ms average response time.',
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT Auth', 'Redis', 'Socket.io', 'Tailwind CSS'],
    status: 'Working (Major Project)',
    accentColor: '#2557FF',
    layoutVariant: 'wide',
    visualType: 'xpertadvicehub',
    overview:
      'Developed as my college major project, XpertAdviceHub is a role-based hyperlocal service marketplace connecting customers with domain experts through structured dashboards and protected REST APIs.',
    problemStatement:
      'Service marketplaces require clear authorization boundaries across customers, experts, and platform administrators while keeping nested multi-collection queries responsive.',
    objective:
      'Architect and ship a working full-stack MERN platform featuring four distinct role dashboards, JWT route protection, and optimized Express.js endpoints.',
    architecture:
      'React frontend communicating with a Node.js / Express.js REST API layer (20+ endpoints), MongoDB with nested references across user, service, and transaction collections, plus middleware caching.',
    features: [
      'Customer, Expert, Admin, and Super Admin dashboards',
      'JWT role authentication and protected API routes',
      'MongoDB schema with nested references across user, service & transaction collections',
      '20+ RESTful endpoints in Express.js with query optimization and middleware caching',
      'Redis caching and Socket.io support in the application stack',
    ],
    implementationDetails: [
      'Structured nested MongoDB references for complex cross-collection marketplace queries.',
      'Optimized Express.js endpoints with query tuning and middleware caching.',
    ],
    challengesAndSolutions: [
      'Challenge: Maintaining fast API responses across nested user, service, and transaction lookups. Solution: Applied query optimization and middleware caching to achieve sub-200ms average response time.',
    ],
    verifiedResults: [
      '20+ RESTful endpoints built in Express.js',
      'Sub-200ms average response time via query optimization and middleware caching',
    ],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'ecointellect',
    number: '02',
    title: 'EcoIntellect',
    subtitleTag: 'SRMS Hackathon Project',
    category: 'SRMS Hackathon Project · AI + ML',
    year: '2025',
    shortDescription:
      'AI Waste Management System built for the SRMS hackathon — integrates a Python ML classifier with a Node.js backend via REST API (~85% accuracy) and React upload UI.',
    techStack: ['React.js', 'Node.js', 'Python', 'MERN Stack', 'Machine Learning'],
    status: '~85% ML Accuracy',
    accentColor: '#9CEE2E',
    layoutVariant: 'tall',
    visualType: 'ecointellect',
    overview:
      'Built as an SRMS hackathon project, EcoIntellect is an AI-powered waste management system that classifies waste images in real time and gives immediate disposal recommendations.',
    problemStatement:
      'Improper waste segregation prevents effective recycling because people lack quick, actionable classification guidance at the point of disposal.',
    objective:
      'Connect a Python machine learning image classifier to a Node.js REST backend and deploy a React.js upload interface delivering instant disposal recommendations.',
    architecture:
      'React.js image upload client → Node.js REST API orchestration layer → Python ML classifier returning waste category predictions (~85% accuracy) and disposal guidance.',
    features: [
      'Python ML classifier categorizing waste images in real time (~85% accuracy)',
      'Node.js backend integration exposed via REST API',
      'Deployed React.js interface for instant image upload',
      'AI-powered waste disposal and recycling recommendations',
    ],
    implementationDetails: [
      'Integrated Python inference cleanly behind Node.js REST endpoints so the React client stays lightweight.',
    ],
    challengesAndSolutions: [
      'Challenge: Bridging a React/Node web stack with Python ML classification in real time during a hackathon sprint. Solution: Decoupled inference via a structured REST API handoff.',
    ],
    verifiedResults: [
      '~85% real-time waste image classification accuracy (per resume)',
    ],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'virtual-assistant',
    number: '03',
    title: 'Virtual Assistant Web App',
    subtitleTag: 'UD Personal Agent',
    category: 'UD Personal Agent · MERN + NLP',
    year: '2024',
    shortDescription:
      'UD Personal Agent — a voice-and-text AI assistant with natural language command parsing using the browser Web Speech API and a Node.js NLP layer.',
    techStack: ['MERN Stack', 'Web Speech API', 'Node.js', 'NLP'],
    status: 'Personal Agent Build',
    accentColor: '#7C5CFF',
    layoutVariant: 'standard',
    visualType: 'virtual-assistant',
    overview:
      'Designed as my UD personal agent, this MERN web application handles both spoken voice commands and text prompts using the Web Speech API and a Node.js natural language processing layer.',
    problemStatement:
      'Standard web interfaces require repetitive manual navigation where conversational voice or text commands can execute tasks faster.',
    objective:
      'Build a personal browser-based assistant supporting seamless voice recognition and typed natural-language commands backed by Node.js NLP parsing.',
    architecture:
      'Browser Web Speech API + text prompt interface connected to a Node.js NLP command-parsing backend within the MERN stack.',
    features: [
      'UD personal agent supporting both voice and text commands',
      'Browser speech capture via the Web Speech API',
      'Natural language command parsing via a Node.js NLP layer',
      'Interactive audio waveform & assistant status interface',
    ],
    implementationDetails: [
      'Unified voice transcripts and typed input into one Node.js NLP command pipeline.',
    ],
    challengesAndSolutions: [
      'Challenge: Handling environments where microphone access or Web Speech support varies. Solution: Built parallel text-command execution through the same NLP layer.',
    ],
    verifiedResults: [
      'Working voice-and-text natural language command parsing via Web Speech API and Node.js NLP',
    ],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'animated-portfolio',
    number: '04',
    title: 'Animated Portfolio Website',
    subtitleTag: 'Currently Creating',
    category: 'Creative Frontend · In Creation',
    year: '2024–Now',
    shortDescription:
      'The interactive portfolio I am creating now — combining editorial typography, GSAP scroll-triggered choreography, Lenis smooth scroll, and 3D interactions (building on a 90+ Lighthouse foundation).',
    techStack: ['React.js', 'GSAP', 'Tailwind CSS', 'Lenis', 'Three.js'],
    status: 'Currently Creating',
    accentColor: '#2557FF',
    layoutVariant: 'wide',
    visualType: 'portfolio',
    overview:
      'Following an earlier 2024 React.js + GSAP + Tailwind build that reached 90+ Lighthouse performance, this is the new UD — Digital Universe portfolio I am actively creating to bring together editorial art direction, Lenis + GSAP ScrollTrigger storytelling, and interactive 3D.',
    problemStatement:
      'Generic developer templates rarely showcase genuine engineering craft, visual hierarchy, or purposeful motion control.',
    objective:
      'Create an original, high-performance creative-developer portfolio showcasing my real projects, portraits, skills playground, and engineering journey.',
    architecture:
      'React + TypeScript + Vite architecture with centralized data modules, Lenis synchronized with GSAP ScrollTrigger, and code-split lazy-loaded Three.js 3D scenes.',
    features: [
      'Tactile editorial UI with inline pill statements and portrait mask transitions',
      'GSAP ScrollTrigger + Lenis smooth scrolling with clean React lifecycle cleanup',
      'Lazy-loaded interactive 3D monogram & code-split asset chunks',
      'Full reduced-motion and mobile responsiveness support',
    ],
    implementationDetails: [
      'Code-split Three.js and motion chunks via Vite manualChunks and React.lazy.',
    ],
    challengesAndSolutions: [
      'Challenge: Delivering expressive animations without sacrificing Core Web Vitals. Solution: Animated transforms/opacity, code-split WebGL, and optimized asset loading.',
    ],
    verifiedResults: [
      '90+ Lighthouse performance achieved on the 2024 GSAP + Tailwind build via lazy loading, code splitting, and optimized assets; current redesign actively in creation',
    ],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'spotify-backend-clone',
    number: '05',
    title: 'Spotify Backend Clone',
    subtitleTag: 'Backend API Project',
    category: 'Backend · Node.js + Express',
    year: '2024',
    shortDescription:
      'Implemented Spotify-like API routes: user auth, song upload, playlist CRUD and streaming endpoint simulation using Express.js and MongoDB.',
    techStack: ['Node.js', 'Express.js', 'MongoDB'],
    status: 'Backend API Built',
    accentColor: '#FF6B35',
    layoutVariant: 'standard',
    visualType: 'spotify-backend',
    overview:
      'A focused backend engineering build implementing core music platform REST APIs—covering user authentication, track uploads, playlist CRUD operations, and streaming endpoint simulation.',
    problemStatement:
      'Music platforms require clean REST contracts and MongoDB document relationships across user accounts, uploaded audio files, and user-managed playlists.',
    objective:
      'Implement reliable Express.js API endpoints and MongoDB models covering core audio platform workflows.',
    architecture:
      'Node.js + Express.js REST API layer backed by MongoDB collections for users, songs, and playlists.',
    features: [
      'User authentication routes',
      'Song upload endpoints and track metadata persistence',
      'Complete Playlist CRUD API operations',
      'Streaming endpoint simulation in Express.js',
    ],
    implementationDetails: [
      'Designed REST endpoints cleanly separated by auth, track uploads, and playlist CRUD.',
    ],
    challengesAndSolutions: [
      'Challenge: Modeling song references inside dynamic user playlists. Solution: Structured clean MongoDB schemas and CRUD controllers in Express.js.',
    ],
    verifiedResults: [
      'Implemented auth, song upload, playlist CRUD, and streaming simulation endpoints',
    ],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'youtube-clone',
    number: '06',
    title: 'YouTube Clone',
    subtitleTag: 'Practice Project',
    category: 'Practice Project',
    year: 'Practice',
    shortDescription:
      'A YouTube-inspired video platform practice project focused on core video browsing UI and frontend layout practice.',
    techStack: ['Configurable Stack'],
    isStackConfigurable: true,
    status: 'Practice Project',
    accentColor: '#FF3B9A',
    layoutVariant: 'standard',
    visualType: 'youtube-clone',
    overview:
      'A hands-on practice project inspired by YouTube, reserved cleanly in the portfolio for documenting practice builds without overstating scope.',
    problemStatement:
      'Practicing multi-view video feed layouts, responsive grids, and player-page structure.',
    objective:
      'Maintain an honest slot for this practice project with configurable technology tags and links in src/data/projects.ts.',
    architecture:
      'Practice project entry — add verified stack tags, screenshots, and repo links in src/data/projects.ts when ready.',
    features: [
      'Video-platform-inspired practice build',
      'Configurable stack tags, screenshots, and links in src/data/projects.ts',
    ],
    implementationDetails: [
      'Editable directly in src/data/projects.ts and src/data/media.ts.',
    ],
    challengesAndSolutions: [
      'Kept scoped accurately as a practice project with no fabricated deployment or feature claims.',
    ],
    verifiedResults: [],
    githubUrl: null,
    liveUrl: null,
  },
];
