import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Code2, Cpu, Database, Layers, Rocket } from 'lucide-react';
import { useReducedMotionPref } from '../hooks/useMediaQuery';

gsap.registerPlugin(ScrollTrigger);

interface ProcessStep {
  id: string;
  label: string;
  icon: typeof Layers;
  windowTitle: string;
  windowBadge: string;
  headline: string;
  detail: string;
  rows: Array<{ label: string; value: string; accent?: string }>;
  notes: Array<{ author: string; text: string; pos: string; rot: string }>;
}

const STEPS: ProcessStep[] = [
  {
    id: 'scope',
    label: 'Scope',
    icon: Layers,
    windowTitle: 'XpertAdviceHub — role-architecture.spec',
    windowBadge: '4 user roles',
    headline: 'Map real user workflows first',
    detail:
      'Before writing routes or components, define who accesses what—like separating Customer, Expert, Admin, and Super Admin boundaries in XpertAdviceHub.',
    rows: [
      { label: 'Customer Flow', value: 'Discover experts & request services' },
      { label: 'Expert Flow', value: 'Manage availability & fulfill advice' },
      { label: 'Admin / Super Admin', value: 'Role-protected moderation & ops', accent: '#2557FF' },
    ],
    notes: [
      {
        author: 'Architecture',
        text: 'Separate role permissions cleanly before writing controllers.',
        pos: '-left-4 lg:-left-16 top-6',
        rot: '-rotate-3',
      },
      {
        author: 'Security',
        text: 'JWT verification guards every protected endpoint.',
        pos: '-right-4 lg:-right-16 top-16',
        rot: 'rotate-2',
      },
    ],
  },
  {
    id: 'model',
    label: 'Model',
    icon: Database,
    windowTitle: 'MongoDB + Redis — schema.config',
    windowBadge: 'NoSQL + Cache',
    headline: 'Design schemas for real queries',
    detail:
      'Structure nested MongoDB references across user, service, and transaction collections, backed by Redis where fast reads matter.',
    rows: [
      { label: 'MongoDB Collections', value: 'Users · Services · Transactions · Playlists' },
      { label: 'Mongoose ODM', value: 'Nested references & schema validation' },
      { label: 'Redis Layer', value: 'Middleware caching for repeated lookups', accent: '#7C5CFF' },
    ],
    notes: [
      {
        author: 'Data Layer',
        text: 'Model around actual read paths, not abstract diagrams.',
        pos: '-left-4 lg:-left-16 top-10',
        rot: '-rotate-2',
      },
      {
        author: 'Speed',
        text: 'Query optimization + caching keeps responses snappy.',
        pos: '-right-4 lg:-right-14 bottom-12',
        rot: 'rotate-3',
      },
    ],
  },
  {
    id: 'build-api',
    label: 'Build API',
    icon: Code2,
    windowTitle: 'Express.js — REST & NLP services',
    windowBadge: '20+ endpoints',
    headline: 'Clean contracts & predictable routes',
    detail:
      'Build modular Express.js REST endpoints, Socket.io real-time events, and Python ML / Node.js NLP bridges.',
    rows: [
      { label: 'XpertAdviceHub', value: '20+ Express endpoints · <200ms avg (reported)' },
      { label: 'EcoIntellect Bridge', value: 'Node.js REST → Python ML classifier' },
      { label: 'Spotify Backend Clone', value: 'Auth · Song upload · Playlist CRUD', accent: '#2557FF' },
    ],
    notes: [
      {
        author: 'Express.js',
        text: 'Consistent error shapes and JWT auth middleware.',
        pos: '-left-4 lg:-left-14 bottom-10',
        rot: '-rotate-2',
      },
      {
        author: 'Postman',
        text: 'Every route verified with structured request suites.',
        pos: '-right-4 lg:-right-16 top-8',
        rot: 'rotate-2',
      },
    ],
  },
  {
    id: 'craft-ui',
    label: 'Craft UI',
    icon: Cpu,
    windowTitle: 'React + Tailwind + GSAP — frontend',
    windowBadge: 'Responsive',
    headline: 'Interfaces with clarity and rhythm',
    detail:
      'Pair React.js and Tailwind CSS with GSAP ScrollTrigger and Lenis so layouts stay legible on mobile and expressive on desktop.',
    rows: [
      { label: 'Component System', value: 'React 19 + TypeScript + Tailwind CSS' },
      { label: 'Motion Engine', value: 'GSAP 3 + ScrollTrigger + Lenis' },
      { label: 'Accessibility', value: 'Keyboard nav + prefers-reduced-motion', accent: '#9CEE2E' },
    ],
    notes: [
      {
        author: 'Motion',
        text: 'Transforms & opacity only — smooth at 60fps.',
        pos: '-left-4 lg:-left-16 top-8',
        rot: '-rotate-3',
      },
      {
        author: 'Responsive',
        text: 'Intentional mobile & tablet layouts, never shrunk.',
        pos: '-right-4 lg:-right-14 bottom-10',
        rot: 'rotate-2',
      },
    ],
  },
  {
    id: 'ship',
    label: 'Ship',
    icon: Rocket,
    windowTitle: 'Verified Outcomes — production mindset',
    windowBadge: 'Tested',
    headline: 'Validate accuracy, speed & usability',
    detail:
      'Test endpoints, measure real outputs, and iterate—from EcoIntellect’s ~85% ML accuracy to Ideathon 2026 1st place.',
    rows: [
      { label: 'EcoIntellect ML', value: '~85% image classification accuracy (reported)' },
      { label: 'XpertAdviceHub API', value: 'Sub-200ms average response time (reported)' },
      { label: 'Prior Portfolio', value: '90+ Lighthouse via lazy loading & splitting', accent: '#2557FF' },
    ],
    notes: [
      {
        author: 'Ideathon 2026',
        text: '1st Place at MIT Moradabad — Smart Traffic Innovation.',
        pos: '-left-4 lg:-left-14 top-10',
        rot: '-rotate-2',
      },
      {
        author: 'NASSCOM EDA',
        text: 'Gold recognition · 87% verified assessment score.',
        pos: '-right-4 lg:-right-14 bottom-12',
        rot: 'rotate-2',
      },
    ],
  },
];

const PRINCIPLES = [
  {
    num: '01',
    title: 'Define the real problem',
    body: 'Start from user friction—who is blocked, what role they hold, and what data actually solves their task.',
    pill: 'Role clarity',
    pillBg: 'bg-[#111111] text-white',
  },
  {
    num: '02',
    title: 'Model clean schemas',
    body: 'Structure MongoDB collections, SQL tables, and Redis caches around the queries the product runs most.',
    pill: 'A / B schema',
    pillBg: 'bg-[#2557FF] text-white',
  },
  {
    num: '03',
    title: 'Ship full-stack',
    body: 'Connect React UIs, Express REST routes, and Python ML services end-to-end instead of stopping at static mocks.',
    pill: 'MERN + AI',
    pillBg: 'bg-[#FF3B9A] text-white',
  },
  {
    num: '04',
    title: 'Measure & refine',
    body: 'Verify response times, model accuracy, bundle splitting, and responsive polish before calling any build complete.',
    pill: 'Verified',
    pillBg: 'bg-[#9CEE2E] text-[#111111]',
  },
];

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-principle-card]', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-principles-grid]',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const current = STEPS[activeIdx];

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#F2F4F8] border-t border-[#111111]/8 overflow-hidden"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8 space-y-14">
        {/* Heading */}
        <div className="text-center space-y-6">
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.6rem)] font-extrabold leading-[1.05] tracking-[-0.04em] text-[#111111]">
            Many hats,
            <br />
            one goal: software that works.
          </h2>

          {/* 5-Step Interactive Pill Bar with Curved Connector Arrows */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 pt-2">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isActive = idx === activeIdx;
              return (
                <div key={step.id} className="flex items-center gap-2 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      isActive
                        ? 'dj-pill bg-white text-[#111111] scale-105'
                        : 'border border-transparent text-[#6E6E73] hover:text-[#111111] hover:bg-white/70'
                    }`}
                  >
                    <Icon
                      className={`h-3.5 w-3.5 ${
                        isActive ? 'text-[#2557FF]' : 'text-[#8E8E93]'
                      }`}
                    />
                    <span>{step.label}</span>
                  </button>

                  {idx < STEPS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden md:inline-block text-[#98989E] font-mono text-xs select-none"
                    >
                      ↝
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Center Interactive Engineering Window + Floating Sticky Notes */}
        <div className="relative mx-auto max-w-3xl">
          {/* Floating Sticky Notes around the window (desktop) */}
          {current.notes.map((note) => (
            <div
              key={note.author}
              className={`hidden md:block absolute z-20 w-52 rounded-2xl dj-sticky-note p-3.5 ${note.pos} ${note.rot} transition-all duration-300`}
            >
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#2557FF] font-semibold">
                {note.author}
              </p>
              <p className="mt-1 text-xs leading-snug text-[#111111] font-medium">
                {note.text}
              </p>
            </div>
          ))}

          {/* Crisp Browser / IDE Window */}
          <div className="relative z-10 rounded-[26px] bg-white border border-[#111111]/12 shadow-[0_24px_64px_rgba(17,17,17,0.08)] overflow-hidden">
            {/* Window Chrome */}
            <div className="flex items-center justify-between gap-3 px-5 py-3.5 bg-[#FAFAFA] border-b border-[#111111]/8">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
                <span className="ml-2 font-mono text-[11px] text-[#6E6E73] truncate">
                  {current.windowTitle}
                </span>
              </div>

              <span className="rounded-full bg-[#111111] text-white px-3 py-0.5 font-mono text-[10px]">
                {current.windowBadge}
              </span>
            </div>

            {/* Window Body */}
            <div className="p-6 sm:p-10 space-y-6">
              <div className="space-y-2 text-center max-w-xl mx-auto">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#2557FF]">
                  Step 0{activeIdx + 1} // {current.label}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111111]">
                  {current.headline}
                </h3>
                <p className="text-sm sm:text-base text-[#52524E]">{current.detail}</p>
              </div>

              <div className="rounded-2xl bg-[#F7F7F4] border border-[#111111]/8 divide-y divide-[#111111]/8">
                {current.rows.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-4 py-3 text-xs sm:text-sm"
                  >
                    <span className="font-mono font-semibold text-[#111111]">
                      {row.label}
                    </span>
                    <span
                      style={row.accent ? { color: row.accent } : undefined}
                      className="font-medium text-[#52524E]"
                    >
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 4 Numbered Engineering Principles (DeckerJ Frame 00:07) */}
        <div
          data-principles-grid
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2"
        >
          {PRINCIPLES.map((item) => (
            <article
              key={item.num}
              data-principle-card
              className="dj-card rounded-[24px] p-5 sm:p-6 flex flex-col justify-between gap-6"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#111111]/15 font-mono text-[11px] font-semibold text-[#111111]">
                  {item.num}
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-mono text-[10px] font-semibold ${item.pillBg}`}
                >
                  {item.num === '04' && <Check className="h-3 w-3" />}
                  {item.pill}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-display text-lg font-extrabold text-[#111111]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-[#6E6E73]">
                  {item.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

