import { useEffect, useState } from 'react';
import { Check, Download, Menu, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useActiveSection } from '../hooks/useActiveSection';
import { scrollToTarget } from '../lib/motion/lenisScroll';

const SECTION_IDS = siteConfig.navigation.map((item) => item.id);

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    scrollToTarget(href);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${siteConfig.contact.email}`;
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3 bg-white/85 backdrop-blur-md' : 'py-5 bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto max-w-[1380px] px-4 sm:px-8 flex items-center justify-between gap-3"
      >
        {/* Left Tilted Brand Pill (DeckerJ-inspired) */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollToTarget(0);
          }}
          className="dj-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 -rotate-2 hover:rotate-0 focus-visible:outline-none"
          aria-label="UD — Digital Universe Home"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#111111] font-display text-[11px] font-extrabold text-white">
            U
          </span>
          <span className="font-display text-sm font-extrabold tracking-tight text-[#111111]">
            {siteConfig.brand}
          </span>
        </a>

        {/* Center Tactile Navigation Pill */}
        <ul className="hidden lg:flex items-center gap-1 dj-pill rounded-full px-2.5 py-1.5">
          {siteConfig.navigation.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold transition-colors duration-200 ${
                    isActive
                      ? 'bg-[#111111] text-white'
                      : 'text-[#111111] hover:bg-[#F4F5F7]'
                  }`}
                >
                  <span>{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Tilted Email + Copy Pill & Resume */}
        <div className="flex items-center gap-2.5">
          <div className="hidden sm:flex items-center gap-2 dj-pill rounded-full pl-4 pr-1.5 py-1 rotate-2 hover:rotate-0">
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="text-xs font-medium text-[#111111] hover:text-[#2557FF] transition-colors"
            >
              {siteConfig.contact.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1 rounded-full bg-[#2557FF] hover:bg-[#1a46db] px-3 py-1 text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3" />
                  <span>Copied</span>
                </>
              ) : (
                <span>Copy</span>
              )}
            </button>
          </div>

          <a
            href={siteConfig.resume.url}
            download={siteConfig.resume.fileName}
            title="Download Resume PDF"
            className="hidden md:inline-flex items-center gap-1.5 dj-pill rounded-full px-3.5 py-2 text-xs font-semibold text-[#111111] hover:bg-[#9CEE2E]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden dj-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-[#111111]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden mx-4 mt-3 rounded-3xl dj-pill p-4 space-y-1.5">
          {siteConfig.navigation.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className={`flex items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                  isActive ? 'bg-[#111111] text-white' : 'text-[#111111] hover:bg-[#F4F5F7]'
                }`}
              >
                <span>{item.label}</span>
              </a>
            );
          })}

          <div className="pt-2 flex flex-wrap gap-2">
            <a
              href={siteConfig.resume.url}
              download={siteConfig.resume.fileName}
              onClick={() => setMobileOpen(false)}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#2557FF] px-4 py-2.5 text-xs font-semibold text-white"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download Resume</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border-2 border-[#111111] bg-[#9CEE2E] px-4 py-2.5 text-xs font-semibold text-[#111111]"
            >
              {copied ? 'Copied!' : 'Copy Email'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
