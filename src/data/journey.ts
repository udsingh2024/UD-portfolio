export type JourneyCategory =
  | 'experience'
  | 'achievement'
  | 'education'
  | 'certification'
  | 'project';

export interface JourneyMilestone {
  id: string;
  year: string;
  dateLabel: string;
  category: JourneyCategory;
  categoryLabel: string;
  title: string;
  organization: string;
  summary: string;
  highlights: string[];
  accent: string;
}

export const journeyMilestones: JourneyMilestone[] = [
  {
    id: 'basketball-zonal-2026',
    year: '2026',
    dateLabel: 'Nov 20–21, 2026',
    category: 'achievement',
    categoryLabel: 'Sports & Leadership',
    title: 'Silver Medal — Zonal Men’s Basketball',
    organization: 'Dr. A.P.J. Abdul Kalam Sports Fest 2026–27 · SRMS CET, Bareilly',
    summary:
      'Represented MIT Moradabad in the zonal-level men’s basketball tournament, earning 2nd place (Silver).',
    highlights: ['Zonal Level', '2nd Place (Silver)', 'Team Representation'],
    accent: '#FF6B35',
  },
  {
    id: 'hacknation-2026',
    year: '2026',
    dateLabel: 'Oct 7–8, 2026',
    category: 'achievement',
    categoryLabel: 'National Hackathon',
    title: 'HackNation 2.0 — Team Zeus',
    organization: 'Shivalik University, Dehradun',
    summary:
      'Competed in a national 30-hour hackathon under Team Zeus (ACM-HACK-107), shipping a working prototype under strict time constraints.',
    highlights: ['30-Hour National Hackathon', 'Team Zeus', 'ACM-HACK-107'],
    accent: '#7C5CFF',
  },
  {
    id: 'ibm-internship-2026',
    year: '2026',
    dateLabel: 'Jun – Aug 2026',
    category: 'experience',
    categoryLabel: 'Virtual Internship',
    title: 'IBM SkillsBuild Virtual Intern — Web, Mobile Dev & Marketing',
    organization: 'IBM SkillsBuild (via IBMMOOC / FSP) · Remote',
    summary:
      'Completed an IBM-certified virtual internship covering full-cycle web and mobile development and digital marketing.',
    highlights: ['Issued Aug 29, 2026', 'Cert ID: PBELWMM321IN', 'Remote'],
    accent: '#1F4BFF',
  },
  {
    id: 'nasscom-eda-2026',
    year: '2026',
    dateLabel: 'Jul 23, 2026',
    category: 'certification',
    categoryLabel: 'Certification · Gold',
    title: 'NASSCOM FutureSkills Prime — Exploratory Data Analysis',
    organization: 'NASSCOM FutureSkills Prime',
    summary:
      'Earned Gold recognition with an 87% assessment score in Exploratory Data Analysis.',
    highlights: ['Gold Recognition', '87% Score', 'ID: FSP/2026/7/10337280'],
    accent: '#C8F169',
  },
  {
    id: 'hitech-coordinator-2026',
    year: '2026',
    dateLabel: '2026',
    category: 'experience',
    categoryLabel: 'Leadership',
    title: 'Tech Event Coordinator — Hi-Tech 2026',
    organization: 'MIT Moradabad',
    summary:
      'Coordinated logistics and technical operations for the college technology fest, managing cross-functional student teams and vendor relationships.',
    highlights: ['Technical Operations', 'Team Coordination', 'Vendor Management'],
    accent: '#1F4BFF',
  },
  {
    id: 'ideathon-2026',
    year: '2026',
    dateLabel: '2026',
    category: 'achievement',
    categoryLabel: 'Competition Win',
    title: 'First Place — Ideathon 2026',
    organization: 'MIT Moradabad',
    summary:
      'Awarded 1st Place for Smart Traffic Innovation, presenting a practical technology concept for urban traffic challenges.',
    highlights: ['1st Place', 'Smart Traffic Innovation'],
    accent: '#1F4BFF',
  },
  {
    id: 'hackathon-4-2026',
    year: '2026',
    dateLabel: 'Apr 2–4, 2026',
    category: 'achievement',
    categoryLabel: 'Hackathon',
    title: 'Hackathon 4.0 — 36-Hour SDG Build',
    organization: 'SRMS CET, Bareilly · Organized by IIC (MoE)',
    summary:
      'Built and pitched solutions aligned with "Tech Solutions for Advancing SDGs" during a 36-hour engineering sprint.',
    highlights: ['36-Hour Hackathon', 'Advancing SDGs', 'IIC (MoE)'],
    accent: '#FF4D8D',
  },
  {
    id: 'hyperspace-2026',
    year: '2026',
    dateLabel: 'Feb 7–8, 2026',
    category: 'achievement',
    categoryLabel: 'Hackathon',
    title: 'Hyperspace Innovation Hackathon — Team Agrim-path',
    organization: 'IPEC',
    summary:
      'Participated across Space Tech, Drone Tech, and AI innovation tracks as part of Team Agrim-path.',
    highlights: ['Team Agrim-path', 'Space Tech, Drone Tech & AI'],
    accent: '#7C5CFF',
  },
  {
    id: 'xpert-eco-projects-2025',
    year: '2025',
    dateLabel: '2025',
    category: 'project',
    categoryLabel: 'Project Milestones',
    title: 'XpertAdviceHub (Major Project) & EcoIntellect (SRMS Hackathon)',
    organization: 'Full-Stack MERN & Python ML Builds',
    summary:
      'Architected XpertAdviceHub (20+ Express REST endpoints, sub-200ms avg response, multi-role JWT auth) and EcoIntellect (~85% Python ML waste image classifier + Node.js API).',
    highlights: ['Major Project', 'SRMS Hackathon', '~85% ML Accuracy'],
    accent: '#1F4BFF',
  },
  {
    id: 'cisco-nptel-2024',
    year: '2024',
    dateLabel: 'Oct 21, 2024',
    category: 'certification',
    categoryLabel: 'Certifications',
    title: 'Cisco JavaScript Essentials 2 & NPTEL Machine Learning',
    organization: 'Cisco Networking Academy · IIT Madras (NPTEL)',
    summary:
      'Completed JavaScript Essentials 2 (OOP, async programming, algorithmic thinking) and NPTEL Machine Learning from IIT Madras (70% score).',
    highlights: ['Cisco JS Essentials 2', 'NPTEL ML · 70% Score'],
    accent: '#C8F169',
  },
  {
    id: 'btech-start-2023',
    year: '2023–2027',
    dateLabel: '2023 – 2027',
    category: 'education',
    categoryLabel: 'Undergraduate Degree',
    title: 'B.Tech — Computer Science Engineering',
    organization: 'MIT Moradabad · Dr. A.P.J. Abdul Kalam Technical University',
    summary:
      'Expected graduation in 2027. Steady upward academic trajectory across First Year (74.44%), Second Year (76.35%), and Third Year (78.41%).',
    highlights: ['1st Yr: 74.44%', '2nd Yr: 76.35%', '3rd Yr: 78.41%'],
    accent: '#111111',
  },
  {
    id: 'schooling-2020-2022',
    year: '2020–2022',
    dateLabel: '2020 & 2022',
    category: 'education',
    categoryLabel: 'Schooling',
    title: 'Higher Secondary (84%) & Secondary (82%)',
    organization: 'SVM Sambhal · CBSE',
    summary:
      'Completed CBSE Secondary (82% in 2020) and Higher Secondary (84% in 2022) education prior to pursuing Computer Science Engineering.',
    highlights: ['Class XII (2022): 84%', 'Class X (2020): 82%'],
    accent: '#777777',
  },
];

