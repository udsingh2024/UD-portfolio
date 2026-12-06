import { useCallback, useEffect, useState } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { NotFound } from './components/NotFound';
import { Preloader } from './components/Preloader';
import { ScrollProgress } from './components/ScrollProgress';
import { useReducedMotionPref } from './hooks/useMediaQuery';
import { initLenisWithScrollTrigger } from './lib/motion/lenisScroll';
import { About } from './sections/About';
import { CapabilitiesBento } from './sections/CapabilitiesBento';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';
import { Hero } from './sections/Hero';
import { JourneyTimeline } from './sections/JourneyTimeline';
import { ProcessSection } from './sections/ProcessSection';
import { SelectedProjects } from './sections/SelectedProjects';
import { Skills } from './sections/Skills';

function isRootPath(pathname: string): boolean {
  return pathname === '/' || pathname === '/index.html' || pathname === '';
}

export function App() {
  const reducedMotion = useReducedMotionPref();
  const [heroReady, setHeroReady] = useState<boolean>(() => reducedMotion);
  const [preloaderMounted, setPreloaderMounted] = useState<boolean>(() => !reducedMotion);
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (!isRootPath(pathname)) return;
    return initLenisWithScrollTrigger(reducedMotion);
  }, [pathname, reducedMotion]);

  const handleRevealStart = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderMounted(false);
  }, []);

  const handleReturnHome = () => {
    window.history.pushState({}, '', '/');
    setPathname('/');
  };

  return (
    <>
      <CustomCursor />

      {!isRootPath(pathname) ? (
        <NotFound onReturnHome={handleReturnHome} />
      ) : (
        <div className="min-h-screen bg-white text-[#111111]">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#2557FF] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-white"
          >
            Skip to main content
          </a>

          {preloaderMounted && (
            <Preloader
              onRevealStart={handleRevealStart}
              onComplete={handlePreloaderComplete}
            />
          )}
          <ScrollProgress />
          <Navbar />

          <main id="main-content">
            <Hero preloaderDone={heroReady} />
            <About />
            <ProcessSection />
            <CapabilitiesBento />
            <SelectedProjects />
            <Skills />
            <JourneyTimeline />
            <Contact />
          </main>

          <Footer />
        </div>
      )}
    </>
  );
}

export default App;
