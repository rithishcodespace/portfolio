import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import {
  ArrowUpRight,
  ExternalLink,
  ShoppingCart,
  Database,
  Leaf,
  Search,
  Users,
  Tv,
  Brain,
  Code,
} from 'lucide-react';
import { GithubIcon } from './Icons';

const renderProjectIcon = (iconName) => {
  switch (iconName) {
    case 'shopping-cart':
      return <ShoppingCart className="w-4 h-4 text-[#00ff9d]" />;
    case 'database':
      return <Database className="w-4 h-4 text-[#00e5ff]" />;
    case 'leaf':
      return <Leaf className="w-4 h-4 text-emerald-400" />;
    case 'search':
      return <Search className="w-4 h-4 text-amber-400" />;
    case 'users':
      return <Users className="w-4 h-4 text-[#00e5ff]" />;
    case 'tv':
      return <Tv className="w-4 h-4 text-purple-400" />;
    case 'brain':
      return <Brain className="w-4 h-4 text-[#00ff9d]" />;
    default:
      return <Code className="w-4 h-4 text-[#00ff9d]" />;
  }
};

const ProjectCard = ({ proj, index }) => {
  return (
    <div
      className={`group flex flex-col w-[86vw] sm:w-[420px] lg:w-[440px] xl:w-[480px] shrink-0 rounded-xl bg-[#0a1316] border transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] shadow-2xl overflow-hidden ${
        proj.isHighlighted
          ? 'border-[#00ff9d]/45 hover:border-[#00ff9d] shadow-[0_0_30px_rgba(0,255,157,0.12)]'
          : 'border-slate-800 hover:border-[#00ff9d]/70'
      }`}
    >
      {/* Top Window Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-800/80 bg-[#070e10] font-mono text-[11px]">
        <div className="flex items-center gap-2 text-slate-400">
          <span className="text-[#00ff9d] font-bold">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span>/</span>
          <span className="text-slate-200 font-semibold truncate max-w-[160px]">
            {proj.fileName}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {proj.isHighlighted && (
            <span className="rounded bg-[#00ff9d]/12 border border-[#00ff9d]/35 px-2 py-0.5 text-[9px] font-bold text-[#00ff9d]">
              FEATURED
            </span>
          )}
          <span className="text-[#00e5ff] font-bold">{proj.period}</span>
        </div>
      </div>

      {/* Crisp Preview Image Frame */}
      <a
        href={proj.liveUrl || proj.repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="OPEN"
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-slate-800/80 bg-[#040c0e]"
      >
        {proj.image && (
          <img
            src={proj.image}
            alt={proj.title}
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          />
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0a1316] to-transparent" />
        <div className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-lg bg-[#00ff9d] text-[#070e10] opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 shadow-[0_0_15px_rgba(0,255,157,0.5)]">
          <ArrowUpRight className="h-4 w-4" />
        </div>
      </a>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          {/* Icon + Sharp Title */}
          <div className="flex items-center gap-2.5 mb-3">
            <div className="p-2 rounded-lg bg-[#071113] border border-slate-800 shrink-0">
              {renderProjectIcon(proj.icon)}
            </div>
            <h3 className="font-mono text-xl font-extrabold tracking-tight text-white group-hover:text-[#00ff9d] transition-colors truncate">
              {proj.title}
            </h3>
          </div>

          {/* 2 Crisp Engineering Bullets */}
          <ul className="space-y-1.5 mb-4 font-mono text-xs text-slate-300 leading-relaxed">
            {proj.bullets?.slice(0, 2).map((bullet, bIdx) => (
              <li key={bIdx} className="flex items-start gap-2">
                <span className="text-[#00ff9d] mt-0.5 shrink-0">▸</span>
                <span className="line-clamp-2">{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          {/* Sharp Tech Stack Pills */}
          {proj.techStack && (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {proj.techStack
                .split(',')
                .slice(0, 5)
                .map((tech, idx) => (
                  <span
                    key={idx}
                    className="rounded border border-[#00ff9d]/20 bg-[#071113] px-2 py-0.5 font-mono text-[10px] font-medium text-slate-200"
                  >
                    {tech.trim()}
                  </span>
                ))}
            </div>
          )}

          {/* Action Links */}
          <div className="flex items-center gap-2.5 pt-3 border-t border-slate-800/80">
            {proj.liveUrl && (
              <a
                href={proj.liveUrl.startsWith('http') ? proj.liveUrl : `https://${proj.liveUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#00ff9d] text-[#070e10] hover:bg-[#00ff9d]/90 px-3 py-2.5 font-mono text-xs font-bold transition-transform active:scale-95"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>LIVE DEMO</span>
              </a>
            )}
            {proj.repoUrl && proj.repoUrl !== '#' && (
              <a
                href={proj.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2.5 font-mono text-xs font-bold transition-all active:scale-95 ${
                  !proj.liveUrl
                    ? 'bg-[#00ff9d] text-[#070e10] border-[#00ff9d] hover:bg-[#00ff9d]/90'
                    : 'bg-[#071113] border-[#00ff9d]/35 text-[#00ff9d] hover:bg-[#00ff9d] hover:text-[#070e10]'
                }`}
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>REPOSITORY</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const { headingCommand, list } = portfolioData.projects;
  const stickyTrackRef = useRef(null);
  const trackInnerRef = useRef(null);
  const [maxShift, setMaxShift] = useState(2800);
  const [activeIdx, setActiveIdx] = useState(1);

  useEffect(() => {
    const updateShift = () => {
      if (trackInnerRef.current) {
        const overflow = trackInnerRef.current.scrollWidth - window.innerWidth;
        setMaxShift(Math.max(400, overflow + 48));
      }
    };
    updateShift();
    window.addEventListener('resize', updateShift);
    return () => window.removeEventListener('resize', updateShift);
  }, [list.length]);

  const { scrollYProgress } = useScroll({
    target: stickyTrackRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const next = Math.min(list.length, Math.max(1, Math.round(latest * (list.length - 1)) + 1));
    setActiveIdx(next);
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const x = useTransform(smoothProgress, [0, 1], [48, -maxShift]);

  return (
    <section id="projects" className="relative z-10 py-20 sm:py-28">
      {/* Editorial Intro Header */}
      <div className="px-4 sm:px-8 lg:px-12 max-w-[1440px] mx-auto mb-10 lg:mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-6">
            <span className="font-mono text-xs uppercase tracking-widest text-[#00ff9d] block mb-2">
              $ {headingCommand}
            </span>
            <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl text-slate-100">
              SYSTEMS <span className="text-[#00ff9d]">SHIPPED</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="font-mono text-sm sm:text-base text-slate-300 leading-relaxed">
              From self-healing LangGraph database agents and Hybrid RAG pipelines to distributed backup CLIs and production e-commerce backends. Scroll to glide through every build.
            </p>
          </div>
        </div>
      </div>

      {/* Desktop: Sticky Horizontal Scroll Showcase */}
      <div ref={stickyTrackRef} className="hidden lg:block relative h-[320vh]">
        <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden pt-16">
          <motion.div
            ref={trackInnerRef}
            style={{ x }}
            className="flex items-stretch gap-7 pr-12 will-change-transform"
          >
            {list.map((proj, idx) => (
              <ProjectCard key={idx} proj={proj} index={idx} />
            ))}
          </motion.div>

          {/* Live Horizontal Project Index Counter */}
          <div className="px-12 mt-6 flex items-center justify-between font-mono text-xs text-slate-400">
            <span className="text-[#00ff9d] font-bold">
              {String(activeIdx).padStart(2, '0')} / {String(list.length).padStart(2, '0')}
            </span>
            <span>[ SCROLL TO EXPLORE PROJECTS ]</span>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet: Clean Horizontal Snap Carousel */}
      <div className="lg:hidden px-4 sm:px-8">
        <div className="flex gap-5 overflow-x-auto pb-6 snap-x snap-mandatory no-scrollbar">
          {list.map((proj, idx) => (
            <div key={idx} className="snap-start">
              <ProjectCard proj={proj} index={idx} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
