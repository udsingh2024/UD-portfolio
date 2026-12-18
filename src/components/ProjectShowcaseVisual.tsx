import { Suspense, lazy, useState } from 'react';
import { Mic, Music2, Play, Recycle, ShieldCheck, ShoppingCart, UploadCloud, Video } from 'lucide-react';
import { mediaRegistry } from '../data/media';
import type { ProjectItem } from '../data/projects';
import { useReducedMotionPref } from '../hooks/useMediaQuery';
import { isWebGLAvailable } from '../lib/webgl';

const InteractiveU3DCanvas = lazy(() => import('./InteractiveU3DCanvas'));

interface ProjectShowcaseVisualProps {
  project: ProjectItem;
  expanded?: boolean;
}

export function ProjectShowcaseVisual({
  project,
  expanded = false,
}: ProjectShowcaseVisualProps) {
  const reducedMotion = useReducedMotionPref();
  const [webglReady] = useState<boolean>(() => isWebGLAvailable());
  const screenshot =
    mediaRegistry.projectScreenshots[
      project.id as keyof typeof mediaRegistry.projectScreenshots
    ];

  if (screenshot) {
    return (
      <div
        className={`relative w-full overflow-hidden rounded-[22px] bg-[#EFEFEB] border border-[#111111]/10 ${
          expanded ? 'h-64 sm:h-80' : 'h-60 sm:h-72'
        }`}
      >
        <img
          src={screenshot}
          alt={`${project.title} verified application screenshot`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  const heightClass = expanded ? 'h-60 sm:h-72' : 'h-60 sm:h-72';

  switch (project.visualType) {
    case 'xpertadvicehub':
      return (
        <div
          className={`relative ${heightClass} w-full rounded-[22px] bg-[#F7F7F4] border border-[#111111]/10 p-5 flex flex-col justify-between overflow-hidden`}
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-[#6E6E6A]">
            <span className="inline-flex items-center gap-1.5 text-[#1F4BFF] font-medium">
              <ShieldCheck className="h-3.5 w-3.5" />
              MARKETPLACE ARCHITECTURE
            </span>
            <span className="rounded-full bg-white border border-[#111111]/10 px-2.5 py-0.5 text-[10px]">
              Illustrative Preview
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 my-auto py-3">
            {['Customer', 'Expert', 'Admin', 'Super Admin'].map((role, idx) => (
              <div
                key={role}
                className={`rounded-2xl p-3 border transition-transform duration-300 group-hover:-translate-y-0.5 ${
                  idx === 1
                    ? 'bg-[#1F4BFF] border-[#1F4BFF] text-white'
                    : 'bg-white border-[#111111]/10 text-[#111111]'
                }`}
              >
                <p className="font-mono text-[10px] opacity-70">ROLE 0{idx + 1}</p>
                <p className="font-display text-xs font-bold mt-1">{role}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between rounded-xl bg-white border border-[#111111]/10 px-3.5 py-2.5 text-[11px] font-mono">
            <span className="text-[#111111]">Razorpay Escrow · Lead Bidding</span>
            <span className="text-[#1F4BFF]">Live</span>
          </div>
        </div>
      );

    case 'shopsphere':
      return (
        <div
          className={`relative ${heightClass} w-full rounded-[22px] bg-[#F7F7F4] border border-[#111111]/10 p-5 flex flex-col justify-between overflow-hidden`}
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-[#6E6E6A]">
            <span className="inline-flex items-center gap-1.5 text-[#FF6B35] font-medium">
              <ShoppingCart className="h-3.5 w-3.5" />
              REAL-TIME STORE
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#111111]/10 px-2.5 py-0.5 text-[10px]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E] animate-pulse" />
              live sync
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2.5 my-auto py-3">
            {[
              { name: 'Sneakers', stock: 3 },
              { name: 'Headphones', stock: 12 },
              { name: 'Backpack', stock: 7 },
            ].map((item, idx) => (
              <div
                key={item.name}
                className={`rounded-2xl p-3 border transition-transform duration-300 group-hover:-translate-y-0.5 ${
                  idx === 0 ? 'bg-[#FF6B35] border-[#FF6B35] text-white' : 'bg-white border-[#111111]/10 text-[#111111]'
                }`}
              >
                <div className={`h-8 rounded-lg mb-2 ${idx === 0 ? 'bg-white/25' : 'bg-[#EFEFEB]'}`} />
                <p className="font-display text-xs font-bold">{item.name}</p>
                <p className="font-mono text-[10px] opacity-75">{item.stock} in stock</p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between rounded-xl bg-white border border-[#111111]/10 px-3.5 py-2.5 text-[11px] font-mono">
            <span className="text-[#111111]">Razorpay · HMAC verified</span>
            <span className="text-[#FF6B35]">CI ✓ tests passing</span>
          </div>
        </div>
      );

    case 'ecointellect':
      return (
        <div
          className={`relative ${heightClass} w-full rounded-[22px] bg-[#F7F7F4] border border-[#111111]/10 p-5 flex flex-col justify-between overflow-hidden`}
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-[#6E6E6A]">
              <span className="inline-flex items-center gap-1.5 text-[#111111] font-medium">
              <Recycle className="h-3.5 w-3.5 text-[#1F4BFF]" />
              HACKATHON 4.0 · SRMS
            </span>
            <span className="rounded-full bg-[#C8F169] border border-[#111111]/10 px-2.5 py-0.5 text-[10px] text-[#111111] font-semibold">
              36-Hour Build
            </span>
          </div>

          <div className="grid grid-cols-12 gap-3 my-auto items-stretch">
            <div className="col-span-5 rounded-2xl border border-dashed border-[#111111]/25 bg-white p-3.5 flex flex-col items-center justify-center text-center gap-1.5">
              <UploadCloud className="h-5 w-5 text-[#1F4BFF]" />
              <span className="font-mono text-[10px] font-medium text-[#111111]">
                React Upload
              </span>
            </div>
            <div className="col-span-7 rounded-2xl bg-white border border-[#111111]/10 p-3.5 flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between font-mono text-[10px]">
                <span className="text-[#6E6E6A]">POST /api/waste</span>
                <span className="text-[#111111] font-semibold">200 OK</span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#EFEFEB] overflow-hidden">
                <div className="h-full w-full rounded-full bg-[#1F4BFF]" />
              </div>
              <p className="text-[11px] text-[#111111] font-medium">
                Category + Disposal Tips
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-[#6E6E6A]">
            <span>Illustrative Preview</span>
            <span>Node.js REST Bridge</span>
          </div>
        </div>
      );

    case 'virtual-assistant':
      return (
        <div
          className={`relative ${heightClass} w-full rounded-[22px] bg-[#F7F7F4] border border-[#111111]/10 p-5 flex flex-col justify-between overflow-hidden`}
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-[#6E6E6A]">
            <span className="inline-flex items-center gap-1.5 text-[#7C5CFF] font-medium">
              <Mic className="h-3.5 w-3.5" />
              VOICE + TEXT ASSISTANT
            </span>
            <span className="rounded-full bg-white border border-[#111111]/10 px-2.5 py-0.5 text-[10px]">
              Illustrative Preview
            </span>
          </div>

          <div className="my-auto flex items-center justify-center gap-1.5 py-4">
            {[32, 60, 84, 48, 92, 68, 40, 76, 52, 34].map((h, i) => (
              <span
                key={i}
                style={{ height: `${Math.round(h * 0.55)}px` }}
                className="w-2 rounded-full bg-[#111111] transition-all duration-300 group-hover:bg-[#7C5CFF]"
              />
            ))}
          </div>

          <div className="rounded-xl bg-white border border-[#111111]/10 px-3.5 py-2.5 flex items-center justify-between text-[11px] font-mono">
            <span className="text-[#111111]">Web Speech API → Gemini API</span>
            <span className="text-[#7C5CFF]">Ready</span>
          </div>
        </div>
      );

    case 'portfolio':
      return (
        <div
          className={`relative ${heightClass} w-full rounded-[22px] bg-[#EFEFEB] border border-[#111111]/12 p-4 flex flex-col justify-between overflow-hidden`}
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-[#111111] relative z-10">
            <span className="font-semibold">INTERACTIVE 3D MONOGRAM</span>
            <span className="rounded-full bg-[#1F4BFF] text-white px-2.5 py-0.5 text-[10px]">
              Live
            </span>
          </div>

          <div className="relative flex-1 min-h-[150px]">
            {webglReady ? (
              <Suspense
                fallback={
                  <div className="h-full w-full flex items-center justify-center font-mono text-xs text-[#6E6E6A]">
                    Loading 3D Object…
                  </div>
                }
              >
                <InteractiveU3DCanvas reducedMotion={reducedMotion} />
              </Suspense>
            ) : (
              <div className="h-full w-full flex items-center justify-center">
                <span className="font-display text-6xl font-extrabold text-[#111111]">
                  U
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-[#6E6E6A] relative z-10">
            <span>Move cursor to rotate 3D mesh</span>
            <span>Three.js + GSAP + Lenis</span>
          </div>
        </div>
      );

    case 'spotify-backend':
      return (
        <div
          className={`relative ${heightClass} w-full rounded-[22px] bg-[#F7F7F4] border border-[#111111]/10 p-5 flex flex-col justify-between overflow-hidden`}
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-[#6E6E6A]">
            <span className="inline-flex items-center gap-1.5 text-[#FF6B35] font-medium">
              <Music2 className="h-3.5 w-3.5" />
              AUDIO API ENGINE
            </span>
            <span className="rounded-full bg-white border border-[#111111]/10 px-2.5 py-0.5 text-[10px]">
              Illustrative Preview
            </span>
          </div>

          <div className="rounded-2xl bg-white border border-[#111111]/10 p-4 my-auto space-y-3">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#111111] text-white">
                <Play className="h-4 w-4 fill-current" />
              </span>
              <div>
                <p className="font-display text-sm font-bold text-[#111111]">
                  Music Platform REST API
                </p>
                <p className="font-mono text-[10px] text-[#6E6E6A]">
                  Auth · Song Uploads · Playlist CRUD · Stream Sim
                </p>
              </div>
            </div>
            <div className="h-1.5 w-full rounded-full bg-[#EFEFEB] overflow-hidden">
              <div className="h-full w-2/3 rounded-full bg-[#FF6B35]" />
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-[#6E6E6A]">
            <span>Express.js + MongoDB</span>
            <span>Original Backend Concept</span>
          </div>
        </div>
      );

    case 'youtube-clone':
      return (
        <div
          className={`relative ${heightClass} w-full rounded-[22px] bg-[#F7F7F4] border border-dashed border-[#111111]/20 p-5 flex flex-col justify-between overflow-hidden`}
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-[#6E6E6A]">
            <span className="inline-flex items-center gap-1.5 text-[#111111] font-medium">
              <Video className="h-3.5 w-3.5 text-[#FF4D8D]" />
              VIDEO PLATFORM CLONE
            </span>
            <span className="rounded-full bg-white border border-[#111111]/10 px-2.5 py-0.5 text-[10px]">
              Frontend Build
            </span>
          </div>

          <div className="my-auto text-center space-y-1.5 px-3">
            <p className="font-display text-base font-bold text-[#111111]">
              YouTube Clone
            </p>
            <p className="text-xs text-[#6E6E6A]">
              Next.js · TypeScript · shadcn/ui
            </p>
          </div>

          <div className="text-center font-mono text-[10px] text-[#777777]">
            Video feed · Watch page · Channels
          </div>
        </div>
      );
  }
}

