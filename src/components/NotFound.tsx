import { ArrowLeft } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface NotFoundProps {
  onReturnHome: () => void;
}

export function NotFound({ onReturnHome }: NotFoundProps) {
  return (
    <main className="min-h-screen bg-[#F7F7F4] text-[#111111] flex items-center justify-center px-5 ud-editorial-grid">
      <div className="max-w-lg w-full rounded-[28px] bg-white border border-[#111111]/12 p-8 sm:p-10 text-center space-y-6 shadow-[0_24px_60px_rgba(17,17,17,0.06)]">
        <span className="inline-block font-mono text-xs uppercase tracking-[0.22em] text-[#1F4BFF]">
          {siteConfig.brandFull} // 404
        </span>

        <h1 className="font-display text-6xl sm:text-7xl font-extrabold tracking-tight text-[#111111]">
          404
        </h1>

        <div className="space-y-2">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#111111]">
            Page Not Found
          </h2>
          <p className="text-sm text-[#6E6E6A]">
            The path you requested is not part of this portfolio. Return to the main editorial page.
          </p>
        </div>

        <button
          type="button"
          onClick={onReturnHome}
          className="inline-flex items-center gap-2 rounded-full bg-[#111111] hover:bg-[#1F4BFF] px-6 py-3 text-sm font-medium text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </button>
      </div>
    </main>
  );
}
