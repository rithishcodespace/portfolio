import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useMotionValueEvent } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { RithishLogo } from './Icons';

const Navbar = ({ lenisRef }) => {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setScrollPercent(Math.round(latest * 100));
  });

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < 120) {
        setActiveSection('home');
        return;
      }

      const sections = portfolioData.header.navLinks.map((link) => link.id);
      const scrollPosition = scrollY + 220;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setActiveSection(id);
    setMobileMenuOpen(false);

    if (id === 'home') {
      if (lenisRef?.current) {
        lenisRef.current.scrollTo(0, { duration: 1.2 });
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
      }
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      if (lenisRef?.current) {
        lenisRef.current.scrollTo(element, { duration: 1.2 });
      } else {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const links = portfolioData.header.navLinks.filter((l) => l.id !== 'home');
  const leftLinks = links.slice(0, 4);
  const rightLinks = links.slice(4);

  return (
    <>
      {/* Lenis.dev-style top scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-[100] h-[3px] origin-left bg-[#00ff9d] shadow-[0_0_12px_rgba(0,255,157,0.8)] pointer-events-none"
      />

      {/* Frosted mask backdrop matching lenis.dev header */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-40 h-20 bg-[#070e10]/65 backdrop-blur-md"
        style={{
          maskImage: 'linear-gradient(to bottom, #000 55%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, #000 55%, transparent 100%)',
        }}
      />

      {/* 12-col Editorial Header */}
      <header className="fixed top-0 left-0 right-0 z-50 h-20 px-4 sm:px-8 lg:px-12 flex items-center">
        <div className="mx-auto w-full max-w-[1440px] grid grid-cols-6 lg:grid-cols-12 items-center gap-4">
          {/* Left Navigation Links (Desktop) */}
          <nav className="hidden lg:flex lg:col-span-5 items-center gap-3.5 xl:gap-6">
            {leftLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  className={`text-[11px] xl:text-xs uppercase tracking-wider xl:tracking-widest transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer select-none whitespace-nowrap ${
                    isActive
                      ? 'text-[#00ff9d] font-bold opacity-100'
                      : 'text-slate-300 opacity-70 hover:opacity-100 hover:text-[#00ff9d]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Centered Brand Square Badge + Wordmark */}
          <div className="col-span-4 lg:col-span-2 flex lg:justify-center">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('home');
              }}
              aria-label="Rithish.dev Home"
              className="group flex items-center gap-2.5 cursor-pointer select-none"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#00ff9d] text-[#070e10] shadow-[0_0_20px_rgba(0,255,157,0.35)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105">
                <RithishLogo className="w-5 h-5" />
              </span>
              <span className="font-mono text-sm font-bold tracking-tight text-slate-100 group-hover:text-[#00ff9d] transition-colors">
                {portfolioData.header.logo}
              </span>
            </a>
          </div>

          {/* Right Navigation Links + Scroll Telemetry (Desktop) */}
          <nav className="hidden lg:flex lg:col-span-5 items-center justify-end gap-3.5 xl:gap-5">
            {rightLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  className={`text-[11px] xl:text-xs uppercase tracking-wider xl:tracking-widest transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer select-none whitespace-nowrap ${
                    isActive
                      ? 'text-[#00ff9d] font-bold opacity-100'
                      : 'text-slate-300 opacity-70 hover:opacity-100 hover:text-[#00ff9d]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
            <span className="font-mono text-[11px] font-bold text-[#00ff9d] bg-[#00ff9d]/10 border border-[#00ff9d]/30 px-2 py-0.5 rounded tabular-nums">
              {String(scrollPercent).padStart(2, '0')}%
            </span>
          </nav>

          {/* Mobile 2-Bar Minimal Toggle */}
          <div className="col-span-2 flex justify-end lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="relative flex h-11 w-11 flex-col items-end justify-center cursor-pointer"
            >
              <div className="relative h-2.5 w-6 flex flex-col justify-between">
                <span
                  className={`block h-0.5 w-6 bg-[#00ff9d] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    mobileMenuOpen ? 'translate-y-1 rotate-45' : ''
                  }`}
                />
                <span
                  className={`block h-0.5 w-6 bg-[#00ff9d] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    mobileMenuOpen ? '-translate-y-1 -rotate-45' : ''
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Overlay (lenis.dev style) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex lg:hidden flex-col items-center justify-center gap-6 bg-[#070e10]/95 backdrop-blur-xl"
          >
            {portfolioData.header.navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className={`font-display text-4xl tracking-tight transition-colors cursor-pointer ${
                  activeSection === link.id
                    ? 'text-[#00ff9d]'
                    : 'text-slate-200 hover:text-[#00ff9d]'
                }`}
              >
                {link.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
