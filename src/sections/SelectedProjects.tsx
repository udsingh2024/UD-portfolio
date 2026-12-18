import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { ProjectCaseStudyModal } from '../components/ProjectCaseStudyModal';
import { ProjectShowcaseVisual } from '../components/ProjectShowcaseVisual';
import { TiltCard } from '../components/TiltCard';
import { projectsData, type ProjectItem } from '../data/projects';
import { useReducedMotionPref } from '../hooks/useMediaQuery';

gsap.registerPlugin(ScrollTrigger);

export function SelectedProjects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('[data-selected-card]');
      cards.forEach((card) => {
        gsap.from(card, {
          y: 36,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-white border-t border-[#111111]/8"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8 space-y-14">
        {/* DeckerJ-Style Split Header ("Selected work.") */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-1">
            <h2 className="font-display text-[clamp(2.3rem,5vw,4.1rem)] font-extrabold leading-[1] tracking-[-0.04em]">
              <span className="text-[#111111]">Selected </span>
              <span className="text-[#8E8E93]">work.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm sm:text-base text-[#6E6E73]">
            Things I&apos;ve built — live full-stack products, APIs &amp; interactive builds. Click any showcase for the full case study.
          </p>
        </div>

        {/* Asymmetric Editorial Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {projectsData.map((project, idx) => {
            const colSpan =
              idx === 0 || idx === 1 || idx === 4
                ? 'lg:col-span-12'
                : idx === 2
                ? 'lg:col-span-7'
                : idx === 3
                ? 'lg:col-span-5'
                : 'lg:col-span-6';
            const isWide = idx === 0 || idx === 1 || idx === 4;

            return (
              <article
                key={project.id}
                data-selected-card
                className={`group dj-card rounded-[28px] p-5 sm:p-7 ${colSpan}`}
              >
                <div
                  className={
                    isWide
                      ? 'grid grid-cols-1 lg:grid-cols-12 gap-7 items-center'
                      : 'flex flex-col justify-between h-full space-y-5'
                  }
                >
                  <div className={isWide ? 'lg:col-span-6' : ''}>
                    <TiltCard>
                      <ProjectShowcaseVisual project={project} />
                    </TiltCard>
                  </div>

                  <div
                    className={`flex flex-col justify-between space-y-4 ${
                      isWide ? 'lg:col-span-6' : 'flex-1'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="dj-pill rounded-full px-3 py-1 font-mono text-[11px] font-semibold text-[#111111]">
                          {project.number} · {project.category}
                        </span>
                        <span className="rounded-full bg-[#F4F5F7] border border-[#111111]/10 px-3 py-1 font-mono text-[11px] text-[#52524E]">
                          {project.status}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111111] group-hover:text-[#2557FF] transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-sm sm:text-base leading-relaxed text-[#52524E]">
                        {project.shortDescription}
                      </p>
                    </div>

                    <div className="space-y-4 pt-2">
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className={`rounded-full px-3 py-1 font-mono text-[11px] border ${
                              project.isStackConfigurable
                                ? 'border-dashed border-[#111111]/20 text-[#76767a]'
                                : 'border-[#111111]/10 bg-[#F4F5F7] text-[#111111]'
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="pt-2 border-t border-[#111111]/8 flex items-center justify-between">
                        <span className="font-mono text-xs text-[#76767a]">
                          {project.year}
                        </span>

                        <div className="flex items-center gap-2">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="dj-pill inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-[#111111] hover:bg-[#9CEE2E]"
                          >
                            <span>Live</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="dj-pill inline-flex items-center gap-2 rounded-full bg-[#111111] hover:bg-[#2557FF] px-5 py-2 text-xs font-semibold text-white cursor-pointer"
                        >
                          <span>View Case Study</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
