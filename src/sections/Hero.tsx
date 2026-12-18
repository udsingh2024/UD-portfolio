import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, Download } from 'lucide-react';
import { SocialLinks } from '../components/SocialLinks';
import { mediaRegistry } from '../data/media';
import { siteConfig } from '../data/siteConfig';
import { useMediaQuery, useReducedMotionPref } from '../hooks/useMediaQuery';
import { isWebGLAvailable } from '../lib/webgl';

const Hero3DScene = lazy(() => import('../components/Hero3DScene'));
import { scrollToTarget } from '../lib/motion/lenisScroll';
import { applyMagneticMove, resetMagneticMove } from '../lib/motion/magnetic';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  preloaderDone: boolean;
}

const FLOATING_CODE_SNIPPETS = [
  { text: '.tsx', className: 'top-[32%] left-[5%] sm:left-[8%] -rotate-6' },
  { text: 'npm run ship', className: 'top-[40%] left-[12%] sm:left-[18%] rotate-2' },
  { text: 'git push', className: 'top-[51%] left-[18%] sm:left-[24%] -rotate-3' },
  { text: '8px', className: 'top-[45%] left-[4%] sm:left-[6%] rotate-3' },
  { text: 'Razorpay ✓', className: 'top-[33%] right-[12%] sm:right-[15%] rotate-6' },
  { text: 'SELECT *', className: 'top-[44%] right-[8%] sm:right-[11%] -rotate-3' },
  { text: 'io.emit()', className: 'top-[52%] right-[16%] sm:right-[21%] rotate-2' },
  { text: '{ }', className: 'bottom-[12%] right-[18%] sm:right-[24%] -rotate-6' },
];

export function Hero({ preloaderDone }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const floatLayerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionPref();
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const [webglReady] = useState<boolean>(() => isWebGLAvailable());

  useEffect(() => {
    if (!preloaderDone || !sectionRef.current || reducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('[data-hero-line]', {
        yPercent: 110,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power4.out',
      })
        .from(
          '[data-hero-sub]',
          {
            y: 16,
            opacity: 0,
            duration: 0.6,
            stagger: 0.08,
          },
          '-=0.45'
        )
        .from(
          portraitRef.current,
          {
            y: 40,
            opacity: 0,
            scale: 0.96,
            duration: 0.85,
            ease: 'power3.out',
          },
          '-=0.45'
        )
        .from(
          '[data-hero-callout]',
          {
            scale: 0.85,
            opacity: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: 'back.out(1.6)',
          },
          '-=0.35'
        )
        .from(
          '[data-hero-float]',
          {
            opacity: 0,
            y: 10,
            duration: 0.5,
            stagger: 0.04,
          },
          '-=0.4'
        );

      gsap.to(portraitRef.current, {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [preloaderDone, reducedMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || !floatLayerRef.current) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(floatLayerRef.current, {
      x: nx * 24,
      y: ny * 16,
      duration: 0.6,
      ease: 'power2.out',
    });
  };

  const portrait = mediaRegistry.portraits.heroEditorial;

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen bg-white pt-28 sm:pt-32 pb-8 flex flex-col justify-between overflow-hidden"
    >
      {/* Interactive 3D shapes framing the headline (desktop, lazy-loaded) */}
      {webglReady && isDesktop && preloaderDone && (
        <div aria-hidden="true" data-hero-3d className="pointer-events-none absolute inset-0 z-0">
          <Suspense fallback={null}>
            <Hero3DScene reducedMotion={reducedMotion} />
          </Suspense>
        </div>
      )}

      {/* Subtle Cursor-Responsive Code Fragments Layer */}
      <div
        ref={floatLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden md:block"
      >
        {FLOATING_CODE_SNIPPETS.map((item) => (
          <span
            key={item.text}
            data-hero-float
            className={`absolute font-mono text-xs sm:text-sm text-[#111111]/25 select-none ${item.className}`}
          >
            {item.text}
          </span>
        ))}
      </div>

      {/* Centered Two-Tone Editorial Headline */}
      <div className="relative z-10 mx-auto max-w-4xl w-full px-5 sm:px-8 text-center space-y-4">
        <h1 className="font-display text-[clamp(2.35rem,5.4vw,4.5rem)] font-extrabold leading-[1.03] tracking-[-0.04em]">
          <span className="block overflow-hidden">
            <span data-hero-line className="block text-[#111111]">
              {siteConfig.hero.lineOne}
            </span>
          </span>
          <span className="block overflow-hidden">
            <span data-hero-line className="block text-[#8E8E93]">
              {siteConfig.hero.lineTwo}
            </span>
          </span>
        </h1>

        <p
          data-hero-sub
          className="mx-auto max-w-xl text-sm sm:text-base text-[#6E6E73] font-medium"
        >
          {siteConfig.hero.subtitle}
        </p>

        {/* Action Pills + Socials */}
        <div
          data-hero-sub
          className="pt-2 flex flex-wrap items-center justify-center gap-3"
        >
          <button
            type="button"
            onClick={() => scrollToTarget('#projects')}
            onMouseMove={(e) => applyMagneticMove(e, 0.22)}
            onMouseLeave={resetMagneticMove}
            className="dj-pill inline-flex items-center gap-2 rounded-full bg-[#111111] text-white hover:bg-[#2557FF] px-6 py-2.5 text-xs sm:text-sm font-semibold cursor-pointer"
          >
            <span>Explore My Work</span>
            <ArrowDownRight className="h-4 w-4" />
          </button>

          <a
            href={siteConfig.resume.url}
            download={siteConfig.resume.fileName}
            onMouseMove={(e) => applyMagneticMove(e, 0.2)}
            onMouseLeave={resetMagneticMove}
            className="dj-pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#111111] hover:bg-[#9CEE2E]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download Resume</span>
          </a>
        </div>

        <div data-hero-sub className="flex justify-center pt-1">
          <SocialLinks />
        </div>
      </div>

      {/* Centered Portrait Bust with Handwritten Blue Callout & Speech Bubble */}
      <div className="relative z-10 mx-auto max-w-3xl w-full px-5 mt-8 sm:mt-10 flex items-end justify-center">
        <div ref={portraitRef} className="relative flex items-end justify-center">
          {/* Handwritten Blue Note + Curved Arrow (Left) */}
          <div
            data-hero-callout
            className="hidden sm:flex flex-col items-end absolute -left-48 md:-left-56 bottom-24 select-none pointer-events-none"
          >
            <p className="font-hand text-2xl md:text-[26px] leading-tight text-[#2557FF] text-right -rotate-3">
              Uday Singh,
              <br />
              if we&apos;re being formal
            </p>
            <svg
              width="76"
              height="38"
              viewBox="0 0 76 38"
              fill="none"
              className="mt-1 mr-1 text-[#2557FF]"
              aria-hidden="true"
            >
              <path
                d="M4 6C20 26 48 31 70 25"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M62 18L72 25L63 32"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Monochrome Studio Portrait fading cleanly into white */}
          <div className="relative w-64 sm:w-80 md:w-[340px] aspect-[4/4.4] overflow-hidden dj-portrait-fade">
            {portrait.src && (
              <img
                src={portrait.src}
                alt={portrait.alt}
                style={{ objectPosition: portrait.objectPosition }}
                className="h-full w-full object-cover grayscale contrast-[1.12]"
              />
            )}
          </div>

          {/* Right Speech Bubble Pill ("Hi, I'm UD") */}
          <div
            data-hero-callout
            className="hidden sm:inline-flex items-center gap-2.5 dj-pill rounded-2xl px-4 py-2.5 absolute -right-32 md:-right-40 bottom-24 rotate-2"
          >
            <span className="font-display text-base md:text-lg font-bold text-[#111111]">
              {siteConfig.hero.speechBubble}
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#2557FF] font-display text-xs font-extrabold text-white">
              👋
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
