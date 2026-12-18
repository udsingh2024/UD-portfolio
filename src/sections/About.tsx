import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { mediaRegistry } from '../data/media';
import { siteConfig } from '../data/siteConfig';
import { useReducedMotionPref } from '../hooks/useMediaQuery';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-about-reveal]', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      gsap.from('[data-inline-pill]', {
        scale: 0.8,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: 'back.out(1.7)',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-pill-statement]',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const aboutPortrait = mediaRegistry.portraits.aboutCreative;

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-white border-t border-[#111111]/8 overflow-hidden"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8 space-y-20">
        {/* Centered "That's me. Here's how I work." + Studio Portrait */}
        <div className="text-center space-y-8">
          <div data-about-reveal className="space-y-1">
            <h2 className="font-display text-[clamp(2.2rem,5vw,3.9rem)] font-extrabold leading-[1.05] tracking-[-0.04em] text-[#111111]">
              {siteConfig.about.eyebrow}
            </h2>
            <p className="font-display text-[clamp(2.2rem,5vw,3.9rem)] font-extrabold leading-[1.05] tracking-[-0.04em] text-[#8E8E93]">
              {siteConfig.about.heading}
            </p>
          </div>

          <div
            ref={portraitRef}
            data-about-reveal
            className="mx-auto max-w-md overflow-hidden rounded-[28px] bg-[#111111] aspect-[3/2] border-2 border-[#111111] shadow-[0_6px_0_#111111]"
          >
            {aboutPortrait.src && (
              <img
                src={aboutPortrait.src}
                alt={aboutPortrait.alt}
                loading="lazy"
                style={{ objectPosition: aboutPortrait.objectPosition }}
                className="h-full w-full object-cover grayscale contrast-[1.08]"
              />
            )}
          </div>

          <div
            data-about-reveal
            className="mx-auto max-w-2xl space-y-3 text-sm sm:text-base leading-relaxed text-[#52524E]"
          >
            {siteConfig.about.bio.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </div>

        {/* Big Inline-Pill Editorial Statement (DeckerJ Frame 00:02) */}
        <div
          data-pill-statement
          className="text-center space-y-6 pt-4"
        >
          <p
            data-about-reveal
            className="text-sm sm:text-lg font-medium text-[#6E6E73] flex flex-wrap items-center justify-center gap-x-2 gap-y-2"
          >
            <span>I study B.Tech CSE at</span>
            <span className="dj-pill inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-xs sm:text-sm font-bold text-[#111111] -rotate-1">
              MIT Moradabad
            </span>
            <span>and previously interned at</span>
            <span className="dj-pill inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-xs sm:text-sm font-bold text-[#111111] rotate-1">
              IBM SkillsBuild
            </span>
          </p>

          <p className="font-display text-[clamp(1.85rem,4.4vw,3.75rem)] font-extrabold leading-[1.22] tracking-[-0.035em] text-[#111111]">
            I{' '}
            <span
              data-inline-pill
              className="inline-block rounded-full bg-[#2557FF] text-white px-5 py-0.5 mx-0.5 align-baseline"
            >
              architect
            </span>{' '}
            MERN systems,
            <br className="hidden sm:block" />{' '}
            <span
              data-inline-pill
              className="inline-block rounded-full bg-[#FF3B9A] text-white px-5 py-0.5 mx-0.5 align-baseline"
            >
              integrate
            </span>{' '}
            payments &amp; real-time features,
            <br className="hidden sm:block" /> and{' '}
            <span
              data-inline-pill
              className="inline-block rounded-full bg-[#9CEE2E] text-[#111111] px-5 py-0.5 mx-0.5 align-baseline"
            >
              ship
            </span>{' '}
            clean, scalable{' '}
            <span
              data-inline-pill
              className="inline-block rounded-full border-2 border-[#111111] bg-white text-[#111111] px-4 py-0.5 mx-0.5 align-baseline"
            >
              products
            </span>
            .
          </p>

          {/* Compact Verified Academic Summary Strip */}
          <div
            data-about-reveal
            className="pt-4 flex flex-wrap items-center justify-center gap-2.5 text-xs font-mono text-[#6E6E73]"
          >
            <span className="rounded-full bg-[#F4F5F7] border border-[#111111]/10 px-3.5 py-1.5">
              2023–2027 · Expected Graduation 2027
            </span>
            <span className="rounded-full bg-[#F4F5F7] border border-[#111111]/10 px-3.5 py-1.5">
              1st Yr: 74.44% · 2nd Yr: 76.35% · 3rd Yr: 78.41%
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
