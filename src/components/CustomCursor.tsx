import { useEffect, useRef, useState } from 'react';
import { useMediaQuery, useReducedMotionPref } from '../hooks/useMediaQuery';

export function CustomCursor() {
  const isFinePointer = useMediaQuery('(pointer: fine)');
  const reducedMotion = useReducedMotionPref();
  const enabled = isFinePointer && !reducedMotion;

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('ud-custom-cursor-active');
      return;
    }

    document.body.classList.add('ud-custom-cursor-active');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const isInteractive = (target: EventTarget | null): boolean => {
      if (!(target instanceof HTMLElement)) return false;
      return !!target.closest('a, button, [role="button"], input, textarea, select, label');
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);
      setHovered(isInteractive(e.target));

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
    };

    const onMouseLeave = () => setVisible(false);

    const tick = () => {
      ringX += (mouseX - ringX) * 0.2;
      ringY += (mouseY - ringY) * 0.2;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('ud-custom-cursor-active');
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[100] transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-[#1F4BFF] transition-transform duration-75 ${
          hovered ? 'scale-125' : 'scale-100'
        }`}
      />
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 rounded-full border transition-[width,height,margin,border-color,background-color] duration-200 ${
          hovered
            ? '-ml-6 -mt-6 h-12 w-12 border-[#1F4BFF]/70 bg-[#1F4BFF]/10'
            : '-ml-4 -mt-4 h-8 w-8 border-[#111111]/30 bg-transparent'
        }`}
      />
    </div>
  );
}
