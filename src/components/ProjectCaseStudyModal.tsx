import { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, Layers, X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { GitHubIcon } from './BrandIcons';
import { ProjectShowcaseVisual } from './ProjectShowcaseVisual';

interface ProjectCaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectCaseStudyModal({
  project,
  onClose,
}: ProjectCaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      data-lenis-prevent
      onClick={onClose}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#111111]/55 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-[28px] bg-[#F7F7F4] border border-[#111111]/15 p-6 sm:p-10 shadow-[0_32px_90px_rgba(17,17,17,0.28)] text-[#111111]"
      >
        {/* Top Header */}
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#111111]/10">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
              <span className="rounded-full bg-[#111111] text-white px-3 py-0.5">
                PROJECT {project.number}
              </span>
              <span className="text-[#6E6E6A]">{project.category}</span>
              <span className="text-[#6E6E6A]">·</span>
              <span className="text-[#1F4BFF] font-medium">{project.status}</span>
            </div>
            <h3
              id="case-study-title"
              className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#111111]"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white border border-[#111111]/15 text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Visual Showcase */}
        <div className="py-7">
          <ProjectShowcaseVisual project={project} expanded />
        </div>

        {/* Case Study Structured Content */}
        <div className="space-y-8">
          <div className="space-y-2">
            <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-[#1F4BFF]">
              Project Overview
            </h4>
            <p className="text-base leading-relaxed text-[#3F3F3C]">{project.overview}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white border border-[#111111]/10 p-5 space-y-2">
              <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-[#111111]">
                Problem Statement
              </h4>
              <p className="text-sm leading-relaxed text-[#6E6E6A]">
                {project.problemStatement}
              </p>
            </div>
            <div className="rounded-2xl bg-white border border-[#111111]/10 p-5 space-y-2">
              <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-[#111111]">
                Objective
              </h4>
              <p className="text-sm leading-relaxed text-[#6E6E6A]">{project.objective}</p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#EFEFEB] border border-[#111111]/10 p-5 space-y-2">
            <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-[#111111]">
              System Architecture
            </h4>
            <p className="text-sm leading-relaxed text-[#3F3F3C]">{project.architecture}</p>
          </div>

          {/* Tech Stack */}
          <div className="space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-[#1F4BFF]">
              Technology Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-white border border-[#111111]/12 px-3.5 py-1.5 font-mono text-xs text-[#111111]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Features & Implementation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-[#111111] flex items-center gap-2">
                <Layers className="h-3.5 w-3.5 text-[#1F4BFF]" />
                Main Features
              </h4>
              <ul className="space-y-2">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="rounded-xl bg-white border border-[#111111]/8 px-4 py-2.5 text-sm text-[#3F3F3C]"
                  >
                    {feat}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-5">
              <div className="space-y-2.5">
                <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-[#111111]">
                  Implementation Details
                </h4>
                <ul className="space-y-2 text-sm text-[#6E6E6A]">
                  {project.implementationDetails.map((detail) => (
                    <li key={detail}>• {detail}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5">
                <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-[#111111]">
                  Challenges &amp; Solutions
                </h4>
                <ul className="space-y-2 text-sm text-[#6E6E6A]">
                  {project.challengesAndSolutions.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Verified Results */}
          {project.verifiedResults.length > 0 && (
            <div className="rounded-2xl bg-[#C8F169]/35 border border-[#111111]/12 p-5 space-y-2.5">
              <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-[#111111] flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#111111]" />
                Verified Results
              </h4>
              <ul className="space-y-1.5 text-sm text-[#111111]">
                {project.verifiedResults.map((res) => (
                  <li key={res}>• {res}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Footer Links */}
          <div className="pt-5 border-t border-[#111111]/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#111111] text-white px-5 py-2.5 text-xs font-medium hover:bg-[#1F4BFF] transition-colors"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>View Repository</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1F4BFF] text-white px-5 py-2.5 text-xs font-medium hover:bg-[#111111] transition-colors"
                >
                  <span>Live Project</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {!project.githubUrl && !project.liveUrl && (
                <span className="font-mono text-xs text-[#6E6E6A]">
                  GitHub &amp; live demo links can be added in{' '}
                  <span className="text-[#111111]">src/data/projects.ts</span>.
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-[#111111]/20 px-5 py-2 text-xs font-medium text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
            >
              Close Case Study
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

