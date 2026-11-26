import React, { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { ThemeMode } from './types';
import { SiteContentProvider } from './context/SiteContentContext';
import { Navbar } from './components/Navbar';
import { ParticleCanvas } from './components/ParticleCanvas';
import { CursorTrail } from './components/CursorTrail';
import { Hero } from './components/Hero';
import { Manifesto } from './components/Manifesto';
import { Services } from './components/Services';
import { WorkGrid } from './components/WorkGrid';
import { Process } from './components/Process';
import { Pricing } from './components/Pricing';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AdminDashboardModal } from './components/AdminDashboardModal';

function MainLayout() {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const scrollProgressRef = useRef<number>(0);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const [prefilledService, setPrefilledService] = useState<string>('');
  const [prefilledBudget, setPrefilledBudget] = useState<string>('');

  // Ref-based scroll tracking (zero React re-renders on scroll) & desktop-only Lenis
  useEffect(() => {
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let lenis: Lenis | null = null;
    let animationFrameId = 0;

    if (!isCoarsePointer && !prefersReducedMotion) {
      lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
      });

      const raf = (time: number) => {
        lenis?.raf(time);
        animationFrameId = requestAnimationFrame(raf);
      };
      animationFrameId = requestAnimationFrame(raf);
    }

    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / totalHeight)) : 0;
      scrollProgressRef.current = progress;
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      window.removeEventListener('scroll', handleScroll);
      lenis?.destroy();
    };
  }, []);

  // Sync html class with theme state
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleSelectPackage = (packageName: string, estimatedPrice: number) => {
    setPrefilledService(packageName);
    if (estimatedPrice === 299) {
      setPrefilledBudget('$299 / month (Retainer)');
    } else if (estimatedPrice >= 5000) {
      setPrefilledBudget('$5,000+');
    } else if (estimatedPrice >= 2500) {
      setPrefilledBudget('$2,500 to $5,000');
    } else {
      setPrefilledBudget('$1,000 - $2,500');
    }
  };

  return (
    <div className="relative min-h-screen selection:bg-[var(--accent)] selection:text-[#060606]">
      {/* Scroll Progress Bar at top */}
      <div
        ref={progressBarRef}
        className="scroll-progress"
        style={{ transform: 'scaleX(0)' }}
      />

      {/* Grain texture overlay (disabled on mobile via CSS) */}
      <div className="grain" />

      {/* Three.js Morphing Particle Canvas */}
      <ParticleCanvas theme={theme} scrollProgressRef={scrollProgressRef} />

      {/* Glowing Cursor Trail Effect (desktop only) */}
      <CursorTrail theme={theme} />

      {/* Fixed Navigation Bar */}
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <Hero />
        <Manifesto />
        <Services />
        <WorkGrid onBookSimilar={handleSelectPackage} />
        <Process />
        <Pricing onSelectPackage={handleSelectPackage} />
        <ContactSection initialService={prefilledService} initialBudget={prefilledBudget} />
      </main>

      {/* Site Footer */}
      <Footer />

      {/* Admin CMS Modal */}
      <AdminDashboardModal />
    </div>
  );
}

export default function App() {
  return (
    <SiteContentProvider>
      <MainLayout />
    </SiteContentProvider>
  );
}
