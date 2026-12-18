import { Suspense, lazy, useState } from 'react';
import { useReducedMotionPref } from '../hooks/useMediaQuery';
import { isWebGLAvailable } from '../lib/webgl';

const InteractiveU3DCanvas = lazy(() => import('../components/InteractiveU3DCanvas'));

export function CapabilitiesBento() {
  const reducedMotion = useReducedMotionPref();
  const [webglReady] = useState<boolean>(() => isWebGLAvailable());
  const [spinActive, setSpinActive] = useState(true);

  return (
    <section className="relative py-20 sm:py-24 bg-[#F8F8FA] border-t border-[#111111]/8">
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 01: Full Stack / MERN */}
          <article className="dj-card rounded-[28px] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="flex items-center justify-between">
              <span className="dj-pill rounded-full px-3.5 py-1 font-mono text-[11px] font-semibold text-[#111111]">
                MERN Stack · REST
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 my-2">
              {[
                { title: 'Auth', sub: 'JWT Roles', bg: 'bg-[#F4F5F7]' },
                { title: 'Razorpay', sub: 'Escrow', bg: 'bg-[#2557FF] text-white' },
                { title: 'MongoDB', sub: 'Mongoose', bg: 'bg-[#9CEE2E]' },
              ].map((tile) => (
                <div
                  key={tile.title}
                  className={`rounded-2xl border border-[#111111]/10 p-4 text-center ${tile.bg}`}
                >
                  <p className="font-display text-sm sm:text-base font-extrabold">
                    {tile.title}
                  </p>
                  <p className="font-mono text-[10px] opacity-75 mt-1">{tile.sub}</p>
                </div>
              ))}
            </div>

            <div className="flex items-end justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-display text-lg font-extrabold text-[#111111]">
                  Full-stack MERN systems.
                </h3>
                <p className="text-sm text-[#6E6E73]">
                  React UIs, Express APIs, MongoDB schemas, payments &amp; Socket.IO built end-to-end.
                </p>
              </div>
              <span className="font-mono text-xs text-[#98989E]">01</span>
            </div>
          </article>

          {/* Card 02: Interactive 3D Object inside Typography (DeckerJ Frame 00:08) */}
          <article className="dj-card rounded-[28px] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="flex items-center justify-between">
              <span className="dj-pill rounded-full px-3.5 py-1 font-mono text-[11px] font-semibold text-[#111111]">
                3D &amp; Motion
              </span>
              <button
                type="button"
                onClick={() => setSpinActive((prev) => !prev)}
                aria-pressed={spinActive}
                className={`inline-flex items-center gap-2 rounded-full border-2 border-[#111111] px-3 py-1 font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                  spinActive ? 'bg-[#2557FF] text-white' : 'bg-white text-[#111111]'
                }`}
              >
                <span>{spinActive ? '3D Live' : 'Paused'}</span>
              </button>
            </div>

            <div className="grid grid-cols-12 items-center gap-2">
              <div className="col-span-7 space-y-2">
                <p className="font-display text-2xl sm:text-3xl font-extrabold leading-[1.08] tracking-[-0.035em] text-[#111111]">
                  Every{' '}
                  <span className="inline-block rounded-full bg-[#2557FF] text-white px-3 py-0.5 text-xl sm:text-2xl align-middle">
                    3D
                  </span>{' '}
                  object here is{' '}
                  <span className="underline decoration-[#2557FF] decoration-2 underline-offset-4">
                    coded
                  </span>
                </p>
              </div>

              <div className="col-span-5 h-36 sm:h-40">
                {webglReady ? (
                  <Suspense
                    fallback={
                      <div className="h-full w-full flex items-center justify-center font-mono text-xs text-[#6E6E73]">
                        3D…
                      </div>
                    }
                  >
                    <InteractiveU3DCanvas reducedMotion={reducedMotion || !spinActive} />
                  </Suspense>
                ) : (
                  <div className="h-full w-full flex items-center justify-center font-display text-5xl font-extrabold text-[#111111]">
                    U
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-end justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-display text-lg font-extrabold text-[#111111]">
                  3D &amp; Motion, built in code.
                </h3>
                <p className="text-sm text-[#6E6E73]">
                  Custom procedural Three.js geometry, GSAP ScrollTrigger &amp; Lenis smooth scroll.
                </p>
              </div>
              <span className="font-mono text-xs text-[#98989E]">02</span>
            </div>
          </article>

          {/* Card 03: Testing & DevOps */}
          <article className="dj-card rounded-[28px] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="flex items-center justify-between">
              <span className="dj-pill rounded-full px-3.5 py-1 font-mono text-[11px] font-semibold text-[#111111]">
                TypeScript · Tests · CI/CD
              </span>
            </div>

            <div className="rounded-2xl bg-[#F4F5F7] border border-[#111111]/8 p-4 space-y-2.5 font-mono text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[#6E6E73]">vitest · supertest · playwright</span>
                <span className="rounded-full bg-[#9CEE2E] px-2.5 py-0.5 text-[11px] font-bold text-[#111111]">
                  passing
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#6E6E73]">docker build → GitHub Actions</span>
                <span className="rounded-full bg-white border border-[#111111]/12 px-2.5 py-0.5 text-[11px] text-[#111111]">
                  deployed on Vercel
                </span>
              </div>
            </div>

            <div className="flex items-end justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-display text-lg font-extrabold text-[#111111]">
                  Tested, containerized, shipped.
                </h3>
                <p className="text-sm text-[#6E6E73]">
                  Typed code, automated tests, Docker images and CI pipelines, as in ShopSphere.
                </p>
              </div>
              <span className="font-mono text-xs text-[#98989E]">03</span>
            </div>
          </article>

          {/* Card 04: DSA & Fundamentals */}
          <article className="dj-card rounded-[28px] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="flex items-center justify-between">
              <span className="dj-pill rounded-full px-3.5 py-1 font-mono text-[11px] font-semibold text-[#111111]">
                Java · DSA · CS
              </span>
            </div>

            <div className="rounded-2xl bg-[#111111] text-white p-4 font-mono text-xs space-y-1.5">
              <p className="text-[#9CEE2E]">// Active LeetCode (@udsingh)</p>
              <p className="text-white/85">Arrays · Strings · HashMaps · LinkedLists</p>
              <p className="text-white/60">NPTEL ML (80%, Elite) · NASSCOM EDA Gold (87%)</p>
            </div>

            <div className="flex items-end justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-display text-lg font-extrabold text-[#111111]">
                  Strong CS foundations.
                </h3>
                <p className="text-sm text-[#6E6E73]">
                  Daily problem-solving in Java alongside B.Tech Computer Science Engineering.
                </p>
              </div>
              <span className="font-mono text-xs text-[#98989E]">04</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

