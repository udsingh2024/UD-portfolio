export interface SocialLinkConfig {
  id: 'github' | 'linkedin' | 'leetcode';
  label: string;
  handle: string;
  url: string | null;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const siteConfig = {
  brand: 'UD',
  brandFull: 'UD / DIGITAL UNIVERSE',
  portfolioTitle: 'UD — Digital Universe',
  owner: {
    name: 'Uday Singh',
    shortName: 'Uday',
    roleLine: 'Full Stack Developer · Creative Engineer · Problem Solver',
    degree: 'B.Tech Computer Science Engineering',
    institution: 'MIT Moradabad',
    university: 'Dr. A.P.J. Abdul Kalam Technical University',
    timeline: '2023–2027',
    expectedGraduation: '2027',
  },
  hero: {
    lineOne: 'I build products,',
    lineTwo: 'solve problems & ship code.',
    subtitle:
      'Computer Science Engineering student at MIT Moradabad (2023–2027) — crafting full-stack MERN apps & applied AI.',
    handwrittenNote: "Uday Singh, if we're being formal",
    speechBubble: "Hi, I'm UD",
  },
  about: {
    eyebrow: "That's me.",
    heading: "Here's how I work.",
    bio: [
      "I'm Uday, a Computer Science Engineering student at MIT Moradabad (2023–2027). I turn real-world ideas into working software through full-stack MERN architecture, clean REST APIs, and applied machine learning.",
      'From leading college tech operations at Hi-Tech 2026 to shipping multi-role platforms and competing in 3 national hackathons, I focus on engineering clarity and thoughtful user experience.',
    ],
  },
  contact: {
    eyebrow: "LET'S BUILD SOMETHING MEANINGFUL.",
    headline: "HAVE AN IDEA? LET'S MAKE IT REAL.",
    personalMessage:
      'Open to software engineering internships, full-stack product collaborations, and thoughtful engineering conversations.',
    email: 'udccnt@gmail.com',
    phone: '+91 8868081000',
    phoneHref: 'tel:+918868081000',
    formEndpoint: null as string | null,
  },
  resume: {
    url: '/Uday-Resume.pdf',
    fileName: 'Uday-Resume.pdf',
  },
  footer: {
    headline: 'Based in India. Building for web, AI & full-stack teams.',
    closingStatement: 'Designed & coded with intention by Uday Singh.',
  },
  navigation: [
    { id: 'about', label: 'About', href: '#about' },
    { id: 'process', label: 'Process', href: '#process' },
    { id: 'projects', label: 'Work', href: '#projects' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'journey', label: 'Journey', href: '#journey' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ] satisfies NavItem[],
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: '@udsingh2024',
      url: 'https://github.com/udsingh2024',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'uday-singh-440ba5394',
      url: 'https://www.linkedin.com/in/uday-singh-440ba5394/',
    },
    {
      id: 'leetcode',
      label: 'LeetCode',
      handle: '@udsingh',
      url: 'https://leetcode.com/u/udsingh/',
    },
  ] satisfies SocialLinkConfig[],
};
