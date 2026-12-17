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
      return <ShoppingCart className="w-5 h-5 text-[#00ff9d]" />;
    case 'database':
      return <Database className="w-5 h-5 text-[#00e5ff]" />;
    case 'leaf':
      return <Leaf className="w-5 h-5 text-emerald-400" />;
    case 'search':
      return <Search className="w-5 h-5 text-amber-400" />;
    case 'users':
      return <Users className="w-5 h-5 text-[#00e5ff]" />;
    case 'tv':
      return <Tv className="w-5 h-5 text-purple-400" />;
    case 'brain':
      return <Brain className="w-5 h-5 text-[#00ff9d]" />;
    default:
      return <Code className="w-5 h-5 text-[#00ff9d]" />;
  }
};

const ProjectCard = ({ proj }) => {
  return (
    <div className="group flex flex-col w-[85vw] sm:w-[440px] lg:w-[480px] shrink-0 bg-[#0c1618]/95 border border-[#00ff9d]/20 hover:border-[#00ff9d] rounded-2xl p-5 transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] shadow-xl hover:shadow-[0_0_35px_rgba(0,255,157,0.18)]">
      {/* Preview Image Frame (lenis.dev aspect-[4/3] showcase style) */}
      <a
        href={proj.liveUrl || proj.repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="OPEN"
        className="relative block aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#00ff9d]/20 bg-[#040c0e] mb-4"
      >
        {proj.image && (
          <img
            src={proj.image}
            alt={proj.title}
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#070e10]/75 via-transparent to-transparent opacity-50 group-hover:opacity-15 transition-opacity duration-500" />
        {/* Circular Arrow Badge */}
        <div className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#00ff9d] text-[#070e10] opacity-0 translate-y-2 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-hover:translate-y-0 shadow-[0_0_15px_rgba(0,255,157,0.5)]">
          <ArrowUpRight className="h-4 w-4" />
        </div>
        {proj.isHighlighted && (
          <span className="absolute top-3 left-3 rounded-md bg-[#070e10]/90 border border-[#00ff9d]/40 px-2.5 py-1 text-[10px] font-mono font-bold text-[#00ff9d] tracking-wider">
            ● FEATURED
          </span>
        )}
      </a>

      {/* Icon + Title + Year */}
      <div className="flex items-center justify-between gap-3 mb-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="p-2 rounded-lg bg-[#071113] border border-slate-800 shrink-0">
            {renderProjectIcon(proj.icon)}
          </div>
          <h3 className="font-mono text-lg sm:text-xl font-extrabold text-slate-100 group-hover:text-[#00ff9d] transition-colors truncate">
            {proj.title}
          </h3>
        </div>
        <span className="font-mono text-xs font-bold text-[#00e5ff] bg-[#00e5ff]/10 border border-[#00e5ff]/25 px-2.5 py-0.5 rounded-full shrink-0">
          {proj.period}
        </span>
      </div>

      {/* Primary Summary Bullet */}
      <p className="font-mono text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-3 mb-4">
        {proj.bullets?.[0]}
      </p>

      {/* Tech Stack Tags */}
      {proj.techStack && (
        <div className="flex flex-wrap gap-1.5 mb-4 mt-auto">
          {proj.techStack
            .split(',')
            .slice(0, 5)
            .map((tech, idx) => (
              <span
                key={idx}
                className="rounded border border-slate-800 bg-[#071113] px-2 py-0.5 font-mono text-[11px] text-slate-300"
              >
                {tech.trim()}
              </span>
            ))}
        </div>
      )}

      {/* Action Links */}
      <div className="flex items-center gap-2.5 pt-3 border-t border-slate-800/70">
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
                : 'bg-[#071113] border-[#00ff9d]/40 text-[#00ff9d] hover:bg-[#00ff9d] hover:text-[#070e10]'
            }`}
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>REPOSITORY</span>
          </a>
        )}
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
      {/* Editorial Intro Header (lenis.dev Section 3 top grid) */}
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

      {/* Desktop: Sticky Horizontal Scroll Showcase (lenis.dev Section 3) */}
      <div ref={stickyTrackRef} className="hidden lg:block relative h-[320vh]">
        <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden pt-16">
          <motion.div
            ref={trackInnerRef}
            style={{ x }}
            className="flex items-stretch gap-7 pr-12 will-change-transform"
          >
            {list.map((proj, idx) => (
              <ProjectCard key={idx} proj={proj} />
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
              <ProjectCard proj={proj} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
