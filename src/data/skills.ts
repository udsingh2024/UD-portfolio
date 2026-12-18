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
    description: 'Core languages for full-stack logic, data structures and problem-solving.',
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
        summary: 'Used for scripting, exploratory data analysis (NASSCOM EDA Gold) and the EcoIntellect hackathon backend.',
      },
      {
        name: 'C',
        summary: 'Foundational systems programming, memory concepts, and algorithmic problem-solving.',
      },
      {
        name: 'TypeScript',
        summary: 'Typed React 19 and Express code in ShopSphere and this portfolio.',
      },
      {
        name: 'SQL',
        summary: 'Relational queries, joins and schema design with MySQL.',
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
        summary: 'Component-driven UI across XpertAdviceHub, ShopSphere, EcoIntellect and this portfolio.',
      },
      {
        name: 'Next.js',
        summary: 'React framework for routing and page composition, used in the YouTube Clone.',
      },
      {
        name: 'shadcn/ui',
        summary: 'Accessible component primitives used with Tailwind CSS in Next.js builds.',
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
    description: 'API design, authentication, payments and real-time server communication.',
    skills: [
      {
        name: 'Node.js',
        summary: 'Event-driven runtime powering the REST and real-time backends of every project here.',
      },
      {
        name: 'Express.js',
        summary: 'Modular middleware and role-protected REST routes in XpertAdviceHub and ShopSphere.',
      },
      {
        name: 'REST APIs',
        summary: 'Clean resource contracts, status semantics, and query-optimized endpoint design.',
      },
      {
        name: 'JWT + RBAC',
        summary: 'Token authentication and role-based access control for Customer, Expert, Admin and Super Admin.',
      },
      {
        name: 'Razorpay',
        summary: 'Checkout with HMAC signature validation (ShopSphere) and milestone-based escrow (XpertAdviceHub).',
      },
      {
        name: 'Socket.IO',
        summary: 'Real-time chat in XpertAdviceHub and live cart and stock sync in ShopSphere.',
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
        summary: 'Used with Socket.IO for real-time chat in XpertAdviceHub.',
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
    label: 'DevOps & Tools',
    accent: '#FF4D8D',
    accentInk: '#FFFFFF',
    description: 'Version control, testing, containers, CI/CD and deployment.',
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
        name: 'GitHub Actions',
        summary: 'CI pipelines that build and test on every push.',
      },
      {
        name: 'Docker',
        summary: 'Containerizing services for consistent local and deployment environments.',
      },
      {
        name: 'Vitest · Supertest · Playwright',
        summary: 'Unit, API and end-to-end tests, as used in ShopSphere.',
      },
      {
        name: 'Vercel',
        summary: 'Deployment for XpertAdviceHub, ShopSphere and this portfolio.',
      },
      {
        name: 'VS Code',
        summary: 'Primary editor for TypeScript, React and Node.js work.',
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
