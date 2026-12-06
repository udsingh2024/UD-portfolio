export type SkillCategoryId =
  | 'programming'
  | 'frontend'
  | 'backend'
  | 'database'
  | 'tools';

export interface SkillNode {
  name: string;
  badge?: string;
  summary: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  label: string;
  accent: string;
  accentInk?: string;
  description: string;
  skills: SkillNode[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    label: 'Programming',
    accent: '#1F4BFF',
    accentInk: '#FFFFFF',
    description: 'Core languages for full-stack logic, data structures, and ML workflows.',
    skills: [
      {
        name: 'JavaScript',
        badge: 'ES6+',
        summary: 'Primary language across React frontends, Node.js APIs, async flows, and interactive DOM motion.',
      },
      {
        name: 'Java',
        summary: 'Used extensively for object-oriented design and solving DSA problems on LeetCode across arrays, strings, hashmaps, and linked lists.',
      },
      {
        name: 'Python',
        summary: 'Applied in machine learning classification pipelines (EcoIntellect) and exploratory data analysis.',
      },
      {
        name: 'C',
        summary: 'Foundational systems programming, memory concepts, and algorithmic problem-solving.',
      },
      {
        name: 'TypeScript',
        badge: 'Learning',
        summary: 'Actively adopting strict static typing for scalable React and Vite architectures.',
      },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    accent: '#C8F169',
    accentInk: '#111111',
    description: 'Editorial interfaces, component systems, and smooth scroll choreography.',
    skills: [
      {
        name: 'React.js',
        summary: 'Component-driven UI engineering across XpertAdviceHub, EcoIntellect, and this portfolio.',
      },
      {
        name: 'Next.js',
        summary: 'React framework for routing, structured page composition, and modern web delivery.',
      },
      {
        name: 'HTML5',
        summary: 'Semantic landmarks, accessible document structure, and SEO-friendly markup.',
      },
      {
        name: 'CSS3',
        summary: 'Modern grid/flexbox layouts, custom properties, clip-path masks, and responsive sizing.',
      },
      {
        name: 'Tailwind CSS',
        summary: 'Utility-first design token implementation for rapid, consistent UI systems.',
      },
      {
        name: 'GSAP',
        summary: 'ScrollTrigger choreography, timeline sequencing, and precision motion control.',
      },
      {
        name: 'Responsive Design',
        summary: 'Intentional layouts adapting cleanly across large desktops, laptops, tablets, and mobile.',
      },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    accent: '#7C5CFF',
    accentInk: '#FFFFFF',
    description: 'API design, authentication, and real-time server communication.',
    skills: [
      {
        name: 'Node.js',
        summary: 'Event-driven runtime powering REST backends, NLP command layers, and ML service bridges.',
      },
      {
        name: 'Express.js',
        summary: 'Modular middleware, protected role routes, and 20+ structured REST endpoints in XpertAdviceHub.',
      },
      {
        name: 'REST APIs',
        summary: 'Clean resource contracts, status semantics, and query-optimized endpoint design.',
      },
      {
        name: 'JWT',
        summary: 'Stateless token authentication and multi-role access enforcement (Customer, Expert, Admin, Super Admin).',
      },
      {
        name: 'Socket.io',
        summary: 'Real-time bidirectional communication integrated into full-stack marketplace workflows.',
      },
    ],
  },
  {
    id: 'database',
    label: 'Database',
    accent: '#FF6B35',
    accentInk: '#FFFFFF',
    description: 'Document modeling, relational schemas, and caching layers.',
    skills: [
      {
        name: 'MongoDB',
        summary: 'Primary NoSQL database for nested user, service, playlist, and transaction collections.',
      },
      {
        name: 'Mongoose ODM',
        summary: 'Schema validation, population across nested references, and structured query modeling.',
      },
      {
        name: 'Redis',
        summary: 'In-memory caching layer integrated in XpertAdviceHub to keep response times fast.',
      },
      {
        name: 'MySQL',
        summary: 'Relational SQL schema design, joins, and structured querying.',
      },
      {
        name: 'NoSQL Schema Design',
        summary: 'Balancing embedded documents and references for read-heavy full-stack workloads.',
      },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    accent: '#FF4D8D',
    accentInk: '#FFFFFF',
    description: 'Version control, containers, API inspection, and developer IDEs.',
    skills: [
      {
        name: 'Git',
        summary: 'Branching, history hygiene, and collaborative source control.',
      },
      {
        name: 'GitHub',
        summary: 'Repository hosting, pull request workflows, and project collaboration.',
      },
      {
        name: 'Docker',
        summary: 'Containerizing services for consistent local and deployment environments.',
      },
      {
        name: 'VS Code',
        summary: 'Primary editor for TypeScript, React, Node.js, and Python workflows.',
      },
      {
        name: 'IntelliJ IDEA',
        summary: 'Primary IDE for Java development and DSA practice.',
      },
      {
        name: 'Postman',
        summary: 'Testing, documenting, and validating REST API routes and auth headers.',
      },
    ],
  },
];
