export type ProjectVisualType =
  | 'xpertadvicehub'
  | 'shopsphere'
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
    subtitleTag: 'Final Year Project',
    category: 'Final Year Project · MERN Stack',
    year: '2025 – Present',
    shortDescription:
      'Role-based service marketplace with Customer, Expert, Admin and Super Admin dashboards, lead bidding with Lead Coins, Razorpay escrow with milestone payouts, and real-time chat.',
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT Auth', 'Razorpay', 'Socket.IO', 'Redis', 'Tailwind CSS'],
    status: 'Live',
    accentColor: '#2557FF',
    layoutVariant: 'wide',
    visualType: 'xpertadvicehub',
    overview:
      'My final year project: a live, multi-role service marketplace where customers post leads, experts bid on them, and payments are held in escrow until each milestone is done.',
    problemStatement:
      'A marketplace needs clear permission boundaries between customers, experts and admins, and customers need to trust that they only pay for work that is actually delivered.',
    objective:
      'Ship a working MERN platform with four role dashboards, protected APIs, a bidding economy, escrow payments and real-time communication.',
    architecture:
      'React frontend → Node.js / Express REST API with JWT role middleware → MongoDB (users, leads, bids, milestones, transactions). Razorpay handles payments, Socket.IO with Redis powers live chat.',
    features: [
      'Customer, Expert, Admin and Super Admin dashboards',
      'JWT role authentication and protected API routes',
      'Lead bidding system using Lead Coins',
      'Razorpay escrow with milestone-based release',
      'Reconciled transaction ledger for every payment movement',
      'Real-time customer–expert chat with Socket.IO and Redis',
    ],
    implementationDetails: [
      'Role checks live in Express middleware, so every route declares which roles may call it.',
      'Escrow funds are released per milestone and each movement is written to a ledger that reconciles against Razorpay.',
    ],
    challengesAndSolutions: [
      'Challenge: Keeping money movements consistent across escrow, payouts and refunds. Solution: A single transaction ledger that every payment step writes to and that is reconciled with Razorpay records.',
    ],
    verifiedResults: [
      'Live deployment at xpertadvicehub.vercel.app',
      'Four working role dashboards with escrow payments and live chat',
    ],
    githubUrl: 'https://github.com/udsingh2024/XpertAdviceHub-showcase',
    liveUrl: 'https://xpertadvicehub.vercel.app/',
  },
  {
    id: 'shopsphere',
    number: '02',
    title: 'ShopSphere',
    subtitleTag: 'IBM Internship Project',
    category: 'IBM Internship Project · MERN + TypeScript',
    year: '2026',
    shortDescription:
      'Real-time e-commerce platform in React 19 + TypeScript with live cart sync and stock updates, Razorpay checkout, an admin analytics dashboard, automated tests, Docker and CI/CD.',
    techStack: ['React 19', 'TypeScript', 'Express.js', 'MongoDB', 'Socket.IO', 'Razorpay', 'Vitest', 'Playwright', 'Docker', 'GitHub Actions'],
    status: 'Live',
    accentColor: '#FF6B35',
    layoutVariant: 'wide',
    visualType: 'shopsphere',
    overview:
      'Built during my IBM SkillsBuild virtual internship, ShopSphere is a full e-commerce store where carts and stock levels update in real time across every open tab.',
    problemStatement:
      'Shoppers lose trust when an item they added turns out to be sold out at checkout, and stores need reliable payments and a view of what is selling.',
    objective:
      'Build a typed, tested and containerized MERN store with real-time inventory, secure payments and an admin dashboard.',
    architecture:
      'React 19 + TypeScript frontend → Express REST API + Socket.IO events → MongoDB. Razorpay checkout verified server-side with HMAC signatures. Docker images built and tested in GitHub Actions.',
    features: [
      'Real-time cart sync and live stock updates with Socket.IO',
      'Razorpay checkout with HMAC signature validation',
      'Product search and filtering',
      'Admin analytics dashboard',
      'Unit and API tests with Vitest and Supertest, end-to-end tests with Playwright',
      'Dockerized services with GitHub Actions CI',
    ],
    implementationDetails: [
      'Payment confirmations are only accepted after the server recomputes and matches the Razorpay HMAC signature.',
      'Stock changes are broadcast over Socket.IO so every client sees the same inventory.',
    ],
    challengesAndSolutions: [
      'Challenge: Two shoppers buying the last item at once. Solution: Stock is checked and decremented on the server and the new count is pushed to all clients immediately.',
    ],
    verifiedResults: [
      'Live deployment at shop-sphere-black-iota.vercel.app',
      'Automated test suite and CI pipeline on every push',
    ],
    githubUrl: 'https://github.com/udsingh2024/ShopSphere',
    liveUrl: 'https://shop-sphere-black-iota.vercel.app/',
  },
  {
    id: 'ecointellect',
    number: '03',
    title: 'EcoIntellect',
    subtitleTag: 'Hackathon 4.0 (SRMS)',
    category: 'Team Project · Hackathon 4.0 (SRMS)',
    year: '2026',
    shortDescription:
      'Smart waste management system built in a 36-hour hackathon: a React image-upload interface and a Node.js REST API that return waste categories and disposal recommendations.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'Python', 'MongoDB'],
    status: 'Hackathon Build',
    accentColor: '#9CEE2E',
    layoutVariant: 'standard',
    visualType: 'ecointellect',
    overview:
      'A team project from Hackathon 4.0 at SRMS CET. Users upload a photo of their waste and get its category and how to dispose of it.',
    problemStatement:
      'People often don’t know which bin something belongs in, which hurts recycling.',
    objective:
      'Give users a quick upload-and-answer flow for waste segregation within a 36-hour build.',
    architecture:
      'React.js upload client → Node.js / Express REST API → category and disposal recommendation returned to the UI.',
    features: [
      'React.js image-upload interface',
      'Node.js REST API returning waste categories',
      'Disposal and recycling recommendations',
    ],
    implementationDetails: [
      'Kept the React client thin and put the category lookup behind a single REST endpoint.',
    ],
    challengesAndSolutions: [
      'Challenge: Shipping a working end-to-end flow inside 36 hours as a team. Solution: Agreed on the REST contract first so frontend and backend could be built in parallel.',
    ],
    verifiedResults: ['Built and presented at Hackathon 4.0, SRMS CET (April 2026)'],
    githubUrl: 'https://github.com/udsingh2024/EcoIntellect-SwachhaNet',
    liveUrl: null,
  },
  {
    id: 'virtual-assistant',
    number: '04',
    title: 'Virtual Assistant',
    subtitleTag: 'Personal Project',
    category: 'Personal Project · MERN + Gemini API',
    year: '2026',
    shortDescription:
      'Voice-and-text assistant web app using the Web Speech API for voice input and the Gemini API for replies, with JWT auth, MongoDB and Cloudinary.',
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Web Speech API', 'Gemini API', 'Cloudinary', 'JWT'],
    status: 'Personal Build',
    accentColor: '#7C5CFF',
    layoutVariant: 'standard',
    visualType: 'virtual-assistant',
    overview:
      'A personal assistant in the browser: speak or type a request and the app answers, with user accounts and a customizable assistant.',
    problemStatement:
      'Quick everyday lookups are faster by voice than by clicking through pages.',
    objective:
      'Build a full MERN app with voice input, user accounts and image uploads.',
    architecture:
      'React client with the Web Speech API → Express API with JWT auth → Gemini API for replies; MongoDB for users and Cloudinary for assistant images.',
    features: [
      'Voice input with the browser Web Speech API',
      'Typed input as an alternative',
      'Replies from the Gemini API',
      'JWT authentication and MongoDB user data',
      'Cloudinary image uploads for the assistant avatar',
    ],
    implementationDetails: [
      'Voice transcripts and typed text go through the same request path to the backend.',
    ],
    challengesAndSolutions: [
      'Challenge: Browsers differ in Web Speech support. Solution: The same flow works with typed input when voice isn’t available.',
    ],
    verifiedResults: ['Working voice and text input with authenticated users'],
    githubUrl: 'https://github.com/udsingh2024/Virtual-Assistant',
    liveUrl: null,
  },
  {
    id: 'animated-portfolio',
    number: '05',
    title: 'Animated Portfolio',
    subtitleTag: 'This Website',
    category: 'Personal Project · React + Three.js + GSAP',
    year: '2026',
    shortDescription:
      'This site: React + TypeScript with interactive Three.js scenes, GSAP scroll-triggered animations and Lenis smooth scroll, tuned for 90+ Lighthouse performance.',
    techStack: ['React', 'TypeScript', 'Three.js', 'GSAP', 'Tailwind CSS', 'Lenis', 'Vite'],
    status: 'Live',
    accentColor: '#2557FF',
    layoutVariant: 'wide',
    visualType: 'portfolio',
    overview:
      'My portfolio, built from scratch to show my projects with motion and interactive 3D while staying fast.',
    problemStatement:
      'Template portfolios look alike and heavy animation often makes sites slow.',
    objective:
      'Build an original, fast portfolio with code-driven 3D and scroll animation.',
    architecture:
      'React + TypeScript + Vite, content in typed data files, Lenis synced with GSAP ScrollTrigger, and lazy-loaded React Three Fiber scenes.',
    features: [
      'Interactive 3D hero and monogram built with React Three Fiber',
      'GSAP ScrollTrigger animations with Lenis smooth scroll',
      '3D tilt cards and magnetic buttons',
      'Reduced-motion support and responsive layouts',
    ],
    implementationDetails: [
      'Three.js scenes are code-split and lazy-loaded so the first paint stays light.',
    ],
    challengesAndSolutions: [
      'Challenge: Rich animation without hurting Core Web Vitals. Solution: Animate only transforms and opacity, lazy-load WebGL and cap device pixel ratio.',
    ],
    verifiedResults: ['Lighthouse performance 90+ via lazy loading, code splitting and optimized assets'],
    githubUrl: 'https://github.com/udsingh2024/UD-portfolio',
    liveUrl: 'https://ud-portfolio-sigma.vercel.app/',
  },
  {
    id: 'youtube-clone',
    number: '06',
    title: 'YouTube Clone',
    subtitleTag: 'Personal Project',
    category: 'Personal Project · Next.js + TypeScript',
    year: '2026',
    shortDescription:
      'YouTube-style video platform frontend built with Next.js, TypeScript and shadcn/ui, using mock data for videos and channels.',
    techStack: ['Next.js', 'TypeScript', 'shadcn/ui', 'Tailwind CSS'],
    status: 'Frontend Build',
    accentColor: '#FF3B9A',
    layoutVariant: 'standard',
    visualType: 'youtube-clone',
    overview:
      'A frontend practice build of a video platform: home feed, video page and channel views.',
    problemStatement:
      'Practising complex responsive layouts and component structure in Next.js.',
    objective:
      'Rebuild a familiar video platform UI with Next.js, TypeScript and shadcn/ui.',
    architecture: 'Next.js app with TypeScript components, shadcn/ui primitives and mock data.',
    features: [
      'Responsive video grid feed',
      'Video watch page and channel views',
      'Reusable shadcn/ui components',
    ],
    implementationDetails: ['Mock data kept in typed modules so it can be swapped for a real API.'],
    challengesAndSolutions: [
      'Challenge: Keeping a dense grid readable on every screen size. Solution: Breakpoint-driven grid with Tailwind CSS.',
    ],
    verifiedResults: [],
    githubUrl: 'https://github.com/udsingh2024/Youtube-clone',
    liveUrl: null,
  },
  {
    id: 'spotify-backend-clone',
    number: '07',
    title: 'Spotify Backend',
    subtitleTag: 'Backend API Project',
    category: 'Backend · Node.js + Express',
    year: '2024',
    shortDescription:
      'Music platform REST API: user auth, song upload, playlist CRUD and a streaming endpoint simulation with Express.js and MongoDB.',
    techStack: ['Node.js', 'Express.js', 'MongoDB', 'JWT'],
    status: 'Backend API',
    accentColor: '#FF6B35',
    layoutVariant: 'standard',
    visualType: 'spotify-backend',
    overview:
      'A backend build covering the core APIs of a music platform: accounts, track uploads, playlists and streaming.',
    problemStatement:
      'Music platforms need clean REST contracts across users, uploaded tracks and playlists.',
    objective: 'Implement Express.js endpoints and MongoDB models for core music platform workflows.',
    architecture: 'Node.js + Express.js REST API backed by MongoDB collections for users, songs and playlists.',
    features: [
      'User authentication routes',
      'Song upload endpoints and track metadata',
      'Playlist CRUD',
      'Streaming endpoint simulation',
    ],
    implementationDetails: ['Routes separated into auth, tracks and playlists modules.'],
    challengesAndSolutions: [
      'Challenge: Modelling songs inside user playlists. Solution: Referenced song documents from playlist schemas with Mongoose population.',
    ],
    verifiedResults: ['Auth, upload, playlist CRUD and streaming simulation endpoints implemented'],
    githubUrl: 'https://github.com/udsingh2024/spotify-backend',
    liveUrl: null,
  },
];
