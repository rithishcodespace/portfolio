import React, { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { trackingApi } from './services/api';
import ParticleBackground from './components/ParticleBackground';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import ScrollZoomInterlude from './components/ScrollZoomInterlude';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import Education from './components/Education';
import Contact from './components/Contact';
import LenisButton from './components/LenisButton';
import VelocityMarquee from './components/VelocityMarquee';
import CustomCursor from './components/CustomCursor';
import { RithishLogo } from './components/Icons';
import { Mail } from 'lucide-react';
import AdminLogin from './components/admin/AdminLogin';
import AdminMessages from './components/admin/AdminMessages';
import ProtectedRoute from './components/admin/ProtectedRoute';

gsap.registerPlugin(ScrollTrigger);

const PageViewTracker = () => {
  const location = useLocation();

  useEffect(() => {
    trackingApi.trackPageView(location.pathname);
  }, [location.pathname]);

  return null;
};

const PublicPortfolio = () => {
  const lenisRef = useRef(null);
  const footerRef = useRef(null);
  const footerTopRef = useRef(null);
  const footerBottomRef = useRef(null);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    // Sync Lenis with GSAP ScrollTrigger via GSAP ticker
    lenis.on('scroll', ScrollTrigger.update);
    const updateTicker = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    // GSAP ScrollTrigger Footer Parallax Choreography
    const ctx = gsap.context(() => {
      if (footerRef.current && footerTopRef.current && footerBottomRef.current) {
        gsap.fromTo(
          footerTopRef.current,
          { x: -60, opacity: 0.35 },
          {
            x: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top 90%',
              end: 'center center',
              scrub: 0.8,
            },
          }
        );

        gsap.fromTo(
          footerBottomRef.current,
          { x: 60, opacity: 0.35 },
          {
            x: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top 85%',
              end: 'bottom 95%',
              scrub: 0.8,
            },
          }
        );
      }
    });

    return () => {
      ctx.revert();
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#070e10] text-slate-200 overflow-x-clip selection:bg-[#00ff9d] selection:text-black font-mono">
      {/* GSAP Preloader Entry Curtain */}
      <Preloader />

      {/* Lenis.dev-style fixed ambient radial green glow */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(110vw 70vh at 50% 100%, rgba(0, 255, 157, 0.12), rgba(0, 229, 255, 0.04) 45%, transparent 75%)',
        }}
      />

      {/* Animated Live Dot Particle Background */}
      <ParticleBackground />

      {/* Obys / Awwwards Precision Cursor Follower */}
      <CustomCursor />

      {/* Lenis.dev Frosted Header + Scroll Progress Bar */}
      <Navbar lenisRef={lenisRef} />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <Hero lenisRef={lenisRef} />
        <VelocityMarquee />
        <About />
        <Projects />
        <ScrollZoomInterlude />
        <Skills />
        <Experience />
        <Certifications />
        <Achievements />
        <Education />
        <Contact />
      </main>

      {/* Lenis.dev Full-Viewport Editorial Footer with GSAP Scrubbed Motion */}
      <footer
        ref={footerRef}
        className="relative z-10 min-h-[75vh] border-t border-[#00ff9d]/15 px-4 sm:px-8 lg:px-12 py-16 flex flex-col justify-between max-w-[1440px] mx-auto overflow-hidden"
      >
        <div
          ref={footerTopRef}
          className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] leading-[0.88] self-start will-change-transform"
        >
          RITHISH IS
          <br />
          <span className="text-[#00ff9d]">OPEN TO BUILD</span>
        </div>

        <div
          ref={footerBottomRef}
          className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] leading-[0.88] self-end text-end my-8 will-change-transform"
        >
          SCALABLE BACKENDS
          <br />
          <span className="text-[#00e5ff]">&amp; AI SYSTEMS</span>
        </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-6 border-t border-slate-800/70">
          <div className="flex items-center gap-4 flex-wrap">
            <LenisButton
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById('contact');
                if (el && lenisRef.current) lenisRef.current.scrollTo(el, { duration: 1.2 });
              }}
              icon={<Mail className="w-4 h-4" />}
              label="GET IN TOUCH"
              variant="primary"
            />
            <div className="flex items-center gap-2 text-slate-300 font-mono text-xs font-bold">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#00ff9d] text-[#070e10]">
                <RithishLogo className="w-4 h-4" />
              </span>
              <span>Rithish.dev</span>
            </div>
          </div>

          <div className="font-mono text-xs text-slate-400 text-left sm:text-right space-y-1">
            <p className="text-[#00ff9d]">
              $ systemctl status portfolio --all-systems-optimal
            </p>
            <p>© 2026 Rithish S • Built with Lenis Smooth Scroll</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <PageViewTracker />
        <Routes>
          <Route path="/" element={<PublicPortfolio />} />
          <Route path="/admin" element={<AdminLogin />} />
          <Route
            path="/admin/messages"
            element={
              <ProtectedRoute>
                <AdminMessages />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
