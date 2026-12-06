import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { SocialLinks } from '../components/SocialLinks';
import { siteConfig } from '../data/siteConfig';
import { scrollToTarget } from '../lib/motion/lenisScroll';

const CURRENT_YEAR = new Date().getFullYear();

function formatISTTime(now: Date): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(now);
  } catch {
    return '--:--';
  }
}

export function Footer() {
  const [istTime, setIstTime] = useState<string>(() => formatISTTime(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => {
      setIstTime(formatISTTime(new Date()));
    }, 30000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <footer className="bg-[#2557FF] text-white pt-16 sm:pt-20 pb-8 overflow-hidden">
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8 space-y-12">
        {/* Top Row (DeckerJ Frames 00:11-00:12) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight">
              {siteConfig.footer.headline}
            </h2>
            <p className="text-sm text-white/80">
              {siteConfig.owner.degree} · {siteConfig.owner.institution} ({siteConfig.owner.timeline})
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Vibrant Lime Home-Base Clock Card (DeckerJ inspired) */}
            <div className="relative rounded-[22px] border-2 border-[#111111] bg-[#A6EE36] text-[#111111] p-5 shadow-[0_4px_0_#111111] space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-bold">Moradabad, IN</span>
                <span className="rounded-full bg-[#111111] text-white px-2.5 py-0.5 font-mono text-[10px]">
                  IST · home base
                </span>
              </div>
              <p className="font-display text-4xl font-extrabold tabular-nums tracking-tight">
                {istTime}
              </p>
              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="h-2 w-2 rounded-full bg-[#111111]" />
                <span>open to internships</span>
              </div>
            </div>

            {/* White Navigation & Contact Card */}
            <div className="rounded-[22px] border-2 border-[#111111] bg-white text-[#111111] p-5 shadow-[0_4px_0_#111111] flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-bold">Quick Jump</span>
                  <span className="font-mono text-[10px] text-[#76767a]">UD</span>
                </div>
                <nav aria-label="Footer navigation" className="grid grid-cols-3 gap-x-2 gap-y-1.5">
                  {siteConfig.navigation.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToTarget(item.href);
                      }}
                      className="text-xs font-semibold text-[#111111] hover:text-[#2557FF] transition-colors"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>

              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="font-mono text-xs font-semibold text-[#2557FF] hover:underline"
              >
                {siteConfig.contact.email}
              </a>
            </div>
          </div>
        </div>

        {/* Social Pills & Back to Top */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <SocialLinks variant="blue" />

          <button
            type="button"
            onClick={() => scrollToTarget(0)}
            className="dj-pill inline-flex items-center gap-2 rounded-full bg-white text-[#111111] hover:bg-[#9CEE2E] px-5 py-2 text-xs font-bold cursor-pointer"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Back to top</span>
          </button>
        </div>

        {/* Monumental Full-Width Display Name with Resting Crest */}
        <div className="relative pt-8">
          <div
            aria-hidden="true"
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#111111] bg-[#9CEE2E] px-3 py-1 font-mono text-[11px] font-extrabold text-[#111111] shadow-[0_3px_0_#111111] -rotate-6 mb-1 ml-2"
          >
            <span>UD</span>
          </div>
          <p
            aria-hidden="true"
            className="font-display font-extrabold tracking-[-0.05em] leading-[0.84] text-[clamp(3.6rem,15.2vw,13.5rem)] select-none text-white"
          >
            Uday Singh
          </p>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-4 border-t border-white/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-white/85 font-mono">
          <p>© {CURRENT_YEAR} {siteConfig.brandFull}</p>
          <p>{siteConfig.footer.closingStatement}</p>
        </div>
      </div>
    </footer>
  );
}
