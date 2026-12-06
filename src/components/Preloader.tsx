import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { siteConfig } from '../data/siteConfig';
import { useReducedMotionPref } from '../hooks/useMediaQuery';

interface PreloaderProps {
  onRevealStart: () => void;
  onComplete: () => void;
}

export function Preloader({ onRevealStart, onComplete }: PreloaderProps) {
  const reducedMotion = useReducedMotionPref();
  const rootRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    if (reducedMotion) {
      onRevealStart();
      onComplete();
      return;
    }

    const counter = { value: 0 };

    const tl = gsap.timeline({
      onComplete: () => onComplete(),
    });

    tl.to(counter, {
      value: 100,
      duration: 0.72,
      ease: 'power3.out',
      onUpdate: () => {
        const val = Math.round(counter.value);
        setPercent(val);
        if (barRef.current) {
          barRef.current.style.transform = `scaleX(${val / 100})`;
        }
      },
    })
      .add(() => onRevealStart())
      .to(
        rootRef.current,
        {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.55,
          ease: 'power4.inOut',
        },
        '<'
      );

    return () => {
      tl.kill();
    };
  }, [onComplete, onRevealStart, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      ref={rootRef}
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[90] bg-white text-[#111111] flex flex-col justify-between p-6 sm:p-10 pointer-events-none"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#76767a]">
          {siteConfig.brandFull}
        </span>
        <span className="font-mono text-xs tabular-nums font-semibold text-[#111111]">
          {String(percent).padStart(3, '0')}%
        </span>
      </div>

      <div className="mx-auto max-w-sm w-full space-y-5 text-center">
        <div className="inline-flex items-center gap-3 rounded-full dj-pill px-5 py-2.5 -rotate-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#2557FF] font-display text-xs font-extrabold text-white">
            U
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight text-[#111111]">
            {siteConfig.brand}
          </span>
        </div>

        <div className="h-[3px] w-full bg-[#111111]/10 overflow-hidden rounded-full">
          <div
            ref={barRef}
            style={{ transform: 'scaleX(0)' }}
            className="h-full w-full origin-left bg-[#2557FF]"
          />
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[11px] text-[#76767a]">
        <span>UDAY SINGH</span>
        <span>MIT MORADABAD · CSE</span>
      </div>
    </div>
  );
}
