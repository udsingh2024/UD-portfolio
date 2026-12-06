import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { journeyMilestones, type JourneyCategory } from '../data/journey';
import { useReducedMotionPref } from '../hooks/useMediaQuery';

gsap.registerPlugin(ScrollTrigger);

const FILTERS: Array<{ id: JourneyCategory | 'all'; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievement', label: 'Awards & Hacks' },
  { id: 'certification', label: 'Certifications' },
  { id: 'education', label: 'Education' },
];

export function JourneyTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRailRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<JourneyCategory | 'all'>('all');
  const reducedMotion = useReducedMotionPref();

  const visibleItems =
    filter === 'all'
      ? journeyMilestones
      : journeyMilestones.filter((m) => m.category === filter);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !progressRailRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressRailRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-timeline-list]',
            start: 'top 72%',
            end: 'bottom 78%',
            scrub: 0.5,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-milestone-card]', {
        y: 20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.05,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-timeline-list]',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [filter, reducedMotion]);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-white border-t border-[#111111]/8"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className="dj-pill inline-block rounded-full px-3.5 py-1 font-mono text-[11px] font-semibold text-[#111111]">
              Milestones &amp; Recognition
            </span>
            <h2 className="font-display text-[clamp(2.1rem,4.6vw,3.9rem)] font-extrabold leading-[1.02] tracking-[-0.04em]">
              <span className="text-[#111111]">The journey </span>
              <span className="text-[#8E8E93]">so far.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'dj-pill bg-[#111111] text-white'
                      : 'bg-[#F4F5F7] border border-[#111111]/10 text-[#6E6E73] hover:text-[#111111]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Vertical Timeline */}
        <div data-timeline-list className="relative pl-7 sm:pl-12 space-y-4">
          <div
            aria-hidden="true"
            className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-px bg-[#111111]/12"
          />
          <div
            ref={progressRailRef}
            aria-hidden="true"
            className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-[2.5px] -ml-[0.75px] origin-top bg-[#2557FF]"
          />

          {visibleItems.map((item) => (
            <article
              key={item.id}
              data-milestone-card
              className="relative dj-card rounded-[24px] p-5 sm:p-6"
            >
              <span
                aria-hidden="true"
                style={{ backgroundColor: item.accent }}
                className="absolute -left-[25px] sm:-left-[39px] top-7 h-3.5 w-3.5 rounded-full border-2 border-[#111111] ring-4 ring-white"
              />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start">
                <div className="lg:col-span-3 space-y-1">
                  <span className="font-mono text-xs font-bold text-[#2557FF]">
                    {item.dateLabel}
                  </span>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#76767a]">
                    {item.categoryLabel}
                  </p>
                </div>

                <div className="lg:col-span-6 space-y-1.5">
                  <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#111111]">
                    {item.title}
                  </h3>
                  <p className="font-mono text-xs text-[#6E6E73]">{item.organization}</p>
                  <p className="text-sm leading-relaxed text-[#52524E] pt-1">
                    {item.summary}
                  </p>
                </div>

                <div className="lg:col-span-3 flex flex-wrap lg:justify-end gap-1.5">
                  {item.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#F4F5F7] border border-[#111111]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#111111]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
