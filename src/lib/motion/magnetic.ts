import type { MouseEvent } from 'react';

export function applyMagneticMove(
  e: MouseEvent<HTMLElement>,
  strength = 0.28
) {
  if (typeof window === 'undefined') return;
  if (!window.matchMedia('(pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const offsetX = (e.clientX - rect.left - rect.width / 2) * strength;
  const offsetY = (e.clientY - rect.top - rect.height / 2) * strength;

  el.style.transform = `translate3d(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px, 0)`;
}

export function resetMagneticMove(e: MouseEvent<HTMLElement>) {
  e.currentTarget.style.transform = 'translate3d(0px, 0px, 0)';
}

