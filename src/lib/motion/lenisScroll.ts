import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

let activeLenis: Lenis | null = null;

export function getLenisInstance(): Lenis | null {
  return activeLenis;
}

export function scrollToTarget(target: string | number | HTMLElement) {
  if (activeLenis) {
    activeLenis.scrollTo(target, {
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    return;
  }

  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'smooth' });
  } else if (typeof target === 'string') {
    const el = document.querySelector(target);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export function initLenisWithScrollTrigger(reducedMotion: boolean): () => void {
  if (reducedMotion || typeof window === 'undefined') {
    ScrollTrigger.refresh();
    return () => {};
  }

  const lenis = new Lenis({
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.5,
  });

  activeLenis = lenis;

  const onLenisScroll = () => {
    ScrollTrigger.update();
  };
  lenis.on('scroll', onLenisScroll);

  const updateTicker = (time: number) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(updateTicker);
  gsap.ticker.lagSmoothing(0);

  const onLoadRefresh = () => ScrollTrigger.refresh();
  window.addEventListener('load', onLoadRefresh);

  return () => {
    window.removeEventListener('load', onLoadRefresh);
    gsap.ticker.remove(updateTicker);
    lenis.off('scroll', onLenisScroll);
    lenis.destroy();
    activeLenis = null;
  };
}

