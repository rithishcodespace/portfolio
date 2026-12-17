import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);
import { Zap, Terminal, FileText } from 'lucide-react';
import { GithubIcon } from './Icons';
import RequestResumeModal from './RequestResumeModal';
import LenisButton from './LenisButton';

import portraitWebp from '../assets/portrait.webp';
import portraitPng from '../assets/portrait.png';

const Hero = ({ lenisRef }) => {
  const { command, tagline, buttons } = portfolioData.hero;

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  const heroRef = useRef(null);
  const sessionBadgeRef = useRef(null);
  const tagOpenRef = useRef(null);
  const tagCloseRef = useRef(null);
  const roleRef = useRef(null);
  const taglineRef = useRef(null);
  const buttonsRef = useRef(null);
  const nameCharsRef = useRef([]);
  const portraitRef = useRef(null);
  const scrollHintRef = useRef(null);

  const heroNameText = 'Rithish S';

  // Track cursor position for interactive background
  useEffect(() => {
    const handleMouseMove = (e) => {
      const heroElem = heroRef.current;
      if (!heroElem) return;
      const rect = heroElem.getBoundingClientRect();
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // GSAP entrance animations synced with Lenis editorial reveal
  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const ctx = gsap.context(() => {
      const animatedElements = [
        sessionBadgeRef.current,
        tagOpenRef.current,
        tagCloseRef.current,
        roleRef.current,
        taglineRef.current,
        buttonsRef.current,
        portraitRef.current,
        scrollHintRef.current,
      ].filter(Boolean);

      if (prefersReducedMotion) {
        gsap.set(animatedElements, { opacity: 1, y: 0, scale: 1 });
        gsap.set(nameCharsRef.current.filter(Boolean), { opacity: 1, y: 0 });
        return;
      }

      gsap.set(sessionBadgeRef.current, { opacity: 0, y: -12 });
      gsap.set(nameCharsRef.current.filter(Boolean), { opacity: 0, y: 24 });
      gsap.set([tagOpenRef.current, tagCloseRef.current], { opacity: 0, y: 16 });
      gsap.set([roleRef.current, taglineRef.current], { opacity: 0, y: 16 });
      gsap.set(portraitRef.current, { opacity: 0, y: 24 });
      gsap.set(scrollHintRef.current, { opacity: 0, y: 16 });

      if (buttonsRef.current) {
        gsap.set(buttonsRef.current.children, { opacity: 0, y: 20 });
      }

      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

      tl.to(sessionBadgeRef.current, { opacity: 1, y: 0, duration: 0.6 })
        .to(
          nameCharsRef.current.filter(Boolean),
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.035 },
          '-=0.35'
        )
        .to(
          [tagOpenRef.current, tagCloseRef.current],
          { opacity: 0.95, y: 0, duration: 0.5 },
          '-=0.5'
        )
        .to(portraitRef.current, { opacity: 1, y: 0, duration: 0.9 }, '-=0.55')
        .to(roleRef.current, { opacity: 1, y: 0, duration: 0.6 }, '-=0.6')
        .to(taglineRef.current, { opacity: 1, y: 0, duration: 0.6 }, '-=0.45')
        .to(
          buttonsRef.current ? buttonsRef.current.children : [],
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.08 },
          '-=0.45'
        )
        .to(scrollHintRef.current, { opacity: 1, y: 0, duration: 0.6 }, '-=0.4');

      // Scrubbed GSAP ScrollTrigger parallax on portrait when scrolling past Hero
      if (portraitRef.current && heroRef.current) {
        gsap.to(portraitRef.current, {
          y: 65,
          opacity: 0.25,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const renderIcon = (iconName) => {
    switch (iconName) {
      case 'zap':
        return <Zap className="h-4 w-4" />;
      case 'terminal':
        return <Terminal className="h-4 w-4" />;
      case 'fileText':
        return <FileText className="h-4 w-4" />;
      case 'github':
        return <GithubIcon className="h-4 w-4" />;
      default:
        return null;
    }
  };

  const handleScrollToTarget = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        if (lenisRef?.current) {
          lenisRef.current.scrollTo(target, { duration: 1.2 });
        } else {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pb-0 pt-20 select-none sm:px-6 lg:px-10 xl:px-12"
    >
      {/* Interactive dot grid */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-20 transition-opacity duration-300"
        style={{
          backgroundImage: 'radial-gradient(#00ff9d 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          maskImage: `radial-gradient(420px circle at ${mousePos.x}px ${mousePos.y}px, black 30%, transparent 100%)`,
          WebkitMaskImage: `radial-gradient(420px circle at ${mousePos.x}px ${mousePos.y}px, black 30%, transparent 100%)`,
        }}
      />

      {/* Cursor spotlight */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-35"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(0, 255, 157, 0.08), transparent 75%)`,
        }}
      />

      {/* Main 12-col Editorial Grid (Preserving large portrait + left typography) */}
      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-5rem)] w-full max-w-[1440px] grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-4 xl:gap-6">
        {/* LEFT COLUMN: Editorial Introduction */}
        <div className="relative z-20 flex min-w-0 flex-col items-start justify-center space-y-4 py-4 text-left -translate-y-4 sm:space-y-5 sm:-translate-y-6 lg:col-span-7 lg:space-y-6 lg:py-6 lg:-translate-y-10">
          {/* Terminal session pill */}
          <div
            ref={sessionBadgeRef}
            className="flex max-w-full items-center gap-2 overflow-hidden rounded-full border border-[#00ff9d]/30 bg-[#071317]/90 px-3.5 py-1.5 font-mono text-xs text-slate-300 shadow-[0_0_15px_rgba(0,255,157,0.12)] backdrop-blur-md transition-colors duration-200 hover:border-[#00ff9d] sm:px-4 sm:text-sm"
          >
            <span className="shrink-0 font-bold text-[#00ff9d]">$</span>
            <span className="truncate font-medium tracking-wide text-[#00ff9d]">
              {command || './init_session.sh --user=rithish'}
            </span>
          </div>

          {/* Giant Editorial Display Name (lenis.dev Anton display scale) */}
          <h1 className="font-display inline-flex max-w-full flex-nowrap items-center whitespace-nowrap text-4xl sm:text-6xl md:text-7xl lg:text-7xl xl:text-[5.75rem] tracking-normal">
            <span
              ref={tagOpenRef}
              className="mr-1 inline-block shrink-0 text-white opacity-95"
            >
              &lt;
            </span>

            <span className="inline-flex shrink-0 text-[#00ff9d] text-glow-green">
              {heroNameText.split('').map((char, index) => (
                <span
                  key={index}
                  ref={(el) => {
                    nameCharsRef.current[index] = el;
                  }}
                  className="inline-block"
                >
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
            </span>

            <span
              ref={tagCloseRef}
              className="ml-2 inline-block shrink-0 text-white opacity-95"
            >
              /&gt;
            </span>
          </h1>

          {/* Professional role */}
          <p
            ref={roleRef}
            className="max-w-full font-mono text-sm font-semibold leading-relaxed tracking-wide text-[#00ff9d] sm:text-base md:text-lg xl:text-xl"
          >
            Backend Engineer | Distributed Systems | Cloud &amp; DevOps
          </p>

          {/* Editorial Description */}
          <p
            ref={taglineRef}
            className="max-w-xl font-mono text-left text-xs font-medium leading-relaxed text-slate-300 sm:text-sm md:text-base"
          >
            {tagline}
          </p>

          {/* Lenis.dev Split CTA Buttons */}
          <div
            ref={buttonsRef}
            className="flex w-full flex-wrap items-center gap-3 pt-2"
          >
            {buttons.map((btn, idx) => {
              const isProjects = btn.type === 'projects';
              const isResume = btn.type === 'resume';

              if (isResume) {
                return (
                  <LenisButton
                    key={idx}
                    type="button"
                    onClick={() => setIsResumeModalOpen(true)}
                    icon={renderIcon(btn.icon)}
                    label={btn.label}
                    variant="outline"
                  />
                );
              }

              return (
                <LenisButton
                  key={idx}
                  href={btn.href}
                  onClick={(e) => handleScrollToTarget(e, btn.href)}
                  target={btn.href.startsWith('http') ? '_blank' : '_self'}
                  rel={btn.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  icon={renderIcon(btn.icon)}
                  label={btn.label}
                  variant={isProjects ? 'primary' : 'outline'}
                />
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: Preserved Enlarged Portrait */}
        <div
          ref={portraitRef}
          className="pointer-events-none relative z-10 flex w-full min-w-0 items-end justify-center self-end select-none lg:col-span-5 lg:h-[calc(100vh-5rem)] lg:justify-end"
        >
          <div className="pointer-events-none absolute bottom-[5%] right-[-5%] h-[65%] w-full rounded-full bg-[#00ff9d]/15 blur-[100px]" />

          <picture className="relative z-10 flex w-full max-w-[370px] items-end justify-center sm:max-w-[450px] md:max-w-[530px] lg:absolute lg:bottom-0 lg:right-[-5rem] lg:w-[min(62vw,820px)] lg:max-w-none xl:right-[-7rem] xl:w-[min(65vw,950px)] 2xl:right-[-12rem] 2xl:w-[min(65vw,1000px)]">
            <source srcSet={portraitWebp} type="image/webp" />
            <img
              src={portraitPng}
              alt="Rithish S — engraved digital portrait"
              className="block h-auto w-full max-h-[56vh] object-contain object-bottom sm:max-h-[66vh] md:max-h-[73vh] lg:max-h-none lg:w-full select-none pointer-events-none"
              loading="eager"
              decoding="async"
              draggable="false"
            />
          </picture>
        </div>
      </div>

      {/* Lenis.dev-style "SCROLL TO EXPLORE" indicator */}
      <div
        ref={scrollHintRef}
        className="pointer-events-none hidden lg:flex items-center gap-3 absolute bottom-7 left-10 xl:left-12 z-20"
      >
        <div className="h-10 w-[2px] bg-[#00ff9d] shadow-[0_0_10px_rgba(0,255,157,0.8)] animate-pulse" />
        <div className="font-display text-lg leading-none tracking-wide text-slate-300">
          <p>SCROLL</p>
          <p className="text-[#00ff9d]">TO EXPLORE</p>
        </div>
      </div>

      {/* Resume request modal */}
      <RequestResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />
    </section>
  );
};

export default Hero;
