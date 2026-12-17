import React, { useState, useRef } from 'react';
import { useScroll, useMotionValueEvent } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import SkillInspectionModal from './SkillInspectionModal';
import {
  Code,
  Cpu,
  Layers,
  Database,
  Cloud,
  Share2,
  Server,
  BookOpen,
  Brain,
  Network,
  Terminal,
  LayoutGrid,
  ArrowUpRight,
} from 'lucide-react';

const renderSkillIcon = (iconName) => {
  switch (iconName) {
    case 'code':
      return <Code className="w-4 h-4 text-[#00ff9d]" />;
    case 'cpu':
      return <Cpu className="w-4 h-4 text-rose-400" />;
    case 'layers':
      return <Layers className="w-4 h-4 text-[#00e5ff]" />;
    case 'layout':
      return <LayoutGrid className="w-4 h-4 text-purple-400" />;
    case 'database':
      return <Database className="w-4 h-4 text-amber-400" />;
    case 'cloud':
      return <Cloud className="w-4 h-4 text-blue-400" />;
    case 'network':
      return <Share2 className="w-4 h-4 text-fuchsia-400" />;
    case 'server':
      return <Server className="w-4 h-4 text-orange-400" />;
    case 'terminal':
      return <Terminal className="w-4 h-4 text-orange-400" />;
    case 'book':
      return <BookOpen className="w-4 h-4 text-teal-400" />;
    case 'system':
      return <Network className="w-4 h-4 text-[#00ff9d]" />;
    case 'brain':
      return <Brain className="w-4 h-4 text-rose-400" />;
    default:
      return <Code className="w-4 h-4 text-[#00ff9d]" />;
  }
};

const RASTER_ARTWORK = {
  'databases.sql': '/images/skills/databases.jpg',
  'distributed.proto': '/images/skills/distributed.jpg',
  'developer.tools': '/images/skills/devtools.jpg',
};

/**
 * Full-card atmospheric background artwork:
 * Uses generated 3D .jpg art where available, and matching glowing
 * dark-emerald 3D isometric SVG scenes for the remaining domains.
 */
const SkillCardArtwork = ({ fileName }) => {
  const imgSrc = RASTER_ARTWORK[fileName];

  if (imgSrc) {
    return (
      <img
        src={imgSrc}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
      />
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 300"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-55 group-hover:opacity-85 group-hover:scale-105 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
      fill="none"
    >
      <defs>
        <radialGradient id={`glow-${fileName}`} cx="55%" cy="42%" r="55%">
          <stop offset="0%" stopColor="#00ff9d" stopOpacity="0.32" />
          <stop offset="55%" stopColor="#00e5ff" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#070e10" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="300" height="300" fill={`url(#glow-${fileName})`} />

      {fileName === 'languages.sh' && (
        <g stroke="#00ff9d" strokeWidth="2.5">
          <path d="M115 95 L70 140 L115 185" strokeOpacity="0.9" />
          <path d="M185 95 L230 140 L185 185" stroke="#00e5ff" strokeOpacity="0.9" />
          <line x1="165" y1="85" x2="135" y2="195" stroke="#00ff9d" strokeOpacity="0.7" />
          <polygon points="150,48 240,100 240,180 150,232 60,180 60,100" strokeOpacity="0.2" strokeWidth="1.5" />
        </g>
      )}

      {fileName === 'backend.service' && (
        <g>
          {[85, 130, 175].map((y, i) => (
            <g key={i}>
              <rect x="75" y={y} width="150" height="32" rx="6" fill="#071317" stroke="#00ff9d" strokeOpacity={0.8 - i * 0.15} strokeWidth="1.5" />
              <circle cx="95" cy={y + 16} r="4" fill={i === 0 ? '#00ff9d' : '#00e5ff'} />
              <line x1="110" y1={y + 16} x2="205" y2={y + 16} stroke="#00ff9d" strokeOpacity="0.3" strokeWidth="2" />
            </g>
          ))}
        </g>
      )}

      {fileName === 'frontend.ui' && (
        <g>
          <rect x="65" y="75" width="170" height="120" rx="10" fill="#071317" stroke="#00e5ff" strokeOpacity="0.65" strokeWidth="1.5" />
          <rect x="85" y="95" width="130" height="80" rx="8" fill="#0c1a1e" stroke="#00ff9d" strokeOpacity="0.85" strokeWidth="1.5" />
          <circle cx="102" cy="112" r="4" fill="#ff5f56" />
          <circle cx="116" cy="112" r="4" fill="#ffbd2e" />
          <circle cx="130" cy="112" r="4" fill="#27c93f" />
          <rect x="100" y="128" width="100" height="32" rx="4" fill="#00ff9d" fillOpacity="0.14" stroke="#00ff9d" strokeOpacity="0.4" />
        </g>
      )}

      {fileName === 'cloud.yml' && (
        <g strokeWidth="1.5">
          <polygon points="150,65 210,100 150,135 90,100" fill="#0a1c22" stroke="#00e5ff" />
          <polygon points="90,100 150,135 150,195 90,160" fill="#071317" stroke="#00ff9d" strokeOpacity="0.7" />
          <polygon points="210,100 150,135 150,195 210,160" fill="#09181d" stroke="#00ff9d" strokeOpacity="0.9" />
          <circle cx="150" cy="100" r="6" fill="#00ff9d" />
        </g>
      )}

      {fileName === 'system-design.conf' && (
        <g>
          <circle cx="150" cy="135" r="65" stroke="#00ff9d" strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="5 5" />
          <circle cx="150" cy="135" r="40" stroke="#00e5ff" strokeOpacity="0.45" strokeWidth="1.5" />
          <rect x="128" y="113" width="44" height="44" rx="8" fill="#071317" stroke="#00ff9d" strokeWidth="2" />
          <circle cx="150" cy="70" r="6" fill="#00ff9d" />
          <circle cx="215" cy="135" r="6" fill="#00e5ff" />
          <circle cx="85" cy="135" r="6" fill="#00e5ff" />
          <circle cx="150" cy="200" r="6" fill="#00ff9d" />
        </g>
      )}

      {fileName === 'ai-stack.conf' && (
        <g>
          {[90, 135, 180].map((y1, i) =>
            [110, 160].map((y2, j) => (
              <line key={`${i}-${j}`} x1="85" y1={y1} x2="155" y2={y2} stroke="#fb7185" strokeOpacity="0.45" strokeWidth="1.5" />
            ))
          )}
          {[110, 160].map((y2, i) => (
            <line key={i} x1="155" y1={y2} x2="220" y2="135" stroke="#00ff9d" strokeOpacity="0.7" strokeWidth="2" />
          ))}
          {[90, 135, 180].map((y, i) => (
            <circle key={i} cx="85" cy={y} r="7" fill="#071317" stroke="#fb7185" strokeWidth="2" />
          ))}
          {[110, 160].map((y, i) => (
            <circle key={i} cx="155" cy={y} r="8" fill="#071317" stroke="#00e5ff" strokeWidth="2" />
          ))}
          <circle cx="220" cy="135" r="10" fill="#00ff9d" fillOpacity="0.25" stroke="#00ff9d" strokeWidth="2" />
        </g>
      )}

      {fileName === 'cs-fundamentals.txt' && (
        <g>
          <line x1="150" y1="75" x2="100" y2="130" stroke="#00ff9d" strokeOpacity="0.7" strokeWidth="2" />
          <line x1="150" y1="75" x2="200" y2="130" stroke="#00ff9d" strokeOpacity="0.7" strokeWidth="2" />
          <line x1="100" y1="130" x2="72" y2="185" stroke="#00e5ff" strokeOpacity="0.6" strokeWidth="1.5" />
          <line x1="100" y1="130" x2="128" y2="185" stroke="#00e5ff" strokeOpacity="0.6" strokeWidth="1.5" />
          <line x1="200" y1="130" x2="172" y2="185" stroke="#00e5ff" strokeOpacity="0.6" strokeWidth="1.5" />
          <line x1="200" y1="130" x2="228" y2="185" stroke="#00e5ff" strokeOpacity="0.6" strokeWidth="1.5" />
          <circle cx="150" cy="75" r="10" fill="#071317" stroke="#00ff9d" strokeWidth="2" />
          <circle cx="100" cy="130" r="8" fill="#071317" stroke="#00e5ff" strokeWidth="2" />
          <circle cx="200" cy="130" r="8" fill="#071317" stroke="#00e5ff" strokeWidth="2" />
          {[72, 128, 172, 228].map((x, i) => (
            <circle key={i} cx={x} cy="185" r="6" fill="#00ff9d" fillOpacity="0.7" />
          ))}
        </g>
      )}
    </svg>
  );
};

const Skills = () => {
  const { headingCommand, categories } = portfolioData.skills;
  const [activeSkill, setActiveSkill] = useState(null);
  const [visibleCount, setVisibleCount] = useState(1);
  const cascadeRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: cascadeRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const count = Math.min(
      categories.length,
      Math.max(1, Math.floor(latest * categories.length) + 1)
    );
    setVisibleCount(count);
  });

  return (
    <section id="skills" className="relative z-10 py-16 sm:py-24">
      {/* Desktop: lenis.dev Section 5 Diagonal Cascade with 3D Visual Art Cards */}
      <div ref={cascadeRef} className="hidden lg:block relative h-[420vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden px-12 pt-24 pb-8">
          <aside className="absolute top-24 right-12 text-right z-0 pointer-events-none">
            <span className="font-mono text-xs uppercase tracking-widest text-[#00ff9d] block mb-2">
              $ {headingCommand}
            </span>
            <h2 className="font-display text-6xl xl:text-7xl text-slate-100">
              STACK THAT
              <br />
              <span className="text-[#00ff9d]">DELIVERS</span>
            </h2>
            <p className="font-mono text-xs text-slate-400 mt-3 max-w-xs ml-auto leading-relaxed">
              {String(visibleCount).padStart(2, '0')} / {String(categories.length).padStart(2, '0')} • Click any card to launch live simulator
            </p>
          </aside>

          <div
            className="relative w-full h-full"
            style={{ '--count': categories.length }}
          >
            {categories.map((cat, idx) => {
              const isVisible = idx < visibleCount;
              const pills = cat.items.split(',').map((s) => s.trim()).slice(0, 4);

              return (
                <div
                  key={cat.fileName}
                  onClick={() => setActiveSkill(cat)}
                  data-cursor="INSPECT"
                  style={{
                    '--i': idx,
                    top: 'calc(((100vh - 120px - 280px) / (var(--count) - 1)) * var(--i))',
                    left: 'calc(((100% - 295px) / (var(--count) - 1)) * var(--i))',
                    zIndex: idx + 10,
                  }}
                  className={`absolute w-[280px] xl:w-[295px] aspect-square rounded-2xl p-5 flex flex-col justify-between overflow-hidden backdrop-blur-md cursor-pointer group select-none will-change-transform transition-all duration-[950ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:!z-50 hover:-translate-y-2 hover:scale-[1.04] ${
                    isVisible
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-[120%] opacity-0 pointer-events-none'
                  } ${
                    cat.isHighlighted
                      ? 'bg-[#070e10] border border-[#00ff9d] shadow-[0_0_28px_rgba(0,255,157,0.25)] hover:shadow-[0_0_45px_rgba(0,255,157,0.45)]'
                      : 'bg-[#070e10] border border-[#00ff9d]/30 hover:border-[#00ff9d] shadow-2xl'
                  }`}
                >
                  {/* Full-Card 3D / Glowing Background Artwork */}
                  <SkillCardArtwork fileName={cat.fileName} />

                  {/* Readability Gradient Scrim */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070e10] via-[#070e10]/55 to-[#070e10]/30" />

                  {/* Foreground Top Row */}
                  <div className="relative z-10 flex items-start justify-between">
                    <span className="font-display text-4xl xl:text-5xl text-[#00ff9d] leading-none drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <div className="p-1.5 rounded-lg bg-[#071113]/90 border border-slate-700/80 backdrop-blur-sm">
                        {renderSkillIcon(cat.icon)}
                      </div>
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity flex h-7 w-7 items-center justify-center rounded-full bg-[#00ff9d] text-[#070e10]">
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>

                  {/* Foreground Bottom Title + Pills */}
                  <div className="relative z-10">
                    <span className="font-mono text-[10px] text-[#00e5ff] uppercase tracking-widest block mb-0.5">
                      {cat.fileName}
                    </span>
                    <h3 className="font-mono text-base xl:text-lg font-extrabold text-white group-hover:text-[#00ff9d] transition-colors mb-2 truncate">
                      {cat.title}
                    </h3>
                    <div className="flex flex-wrap gap-1">
                      {pills.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="rounded border border-slate-700/90 bg-[#071113]/90 px-1.5 py-0.5 font-mono text-[10px] text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile / Tablet: Visual Artwork Grid */}
      <div className="lg:hidden px-4 sm:px-8 max-w-5xl mx-auto">
        <div className="mb-10">
          <span className="font-mono text-xs uppercase tracking-widest text-[#00ff9d] block mb-2">
            $ {headingCommand}
          </span>
          <h2 className="font-display text-5xl sm:text-6xl text-slate-100">
            STACK THAT <span className="text-[#00ff9d]">DELIVERS</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {categories.map((cat, idx) => (
            <div
              key={idx}
              onClick={() => setActiveSkill(cat)}
              className={`relative rounded-2xl p-5 min-h-[220px] flex flex-col justify-between overflow-hidden cursor-pointer transition-all active:scale-[0.98] group ${
                cat.isHighlighted
                  ? 'bg-[#070e10] border border-[#00ff9d] shadow-[0_0_20px_rgba(0,255,157,0.18)]'
                  : 'bg-[#070e10] border border-[#00ff9d]/25 hover:border-[#00ff9d]'
              }`}
            >
              <SkillCardArtwork fileName={cat.fileName} />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070e10] via-[#070e10]/60 to-[#070e10]/30" />

              <div className="relative z-10 flex items-start justify-between mb-4">
                <span className="font-display text-4xl text-[#00ff9d] leading-none">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="p-2 rounded-lg bg-[#071113]/90 border border-slate-700/80">
                  {renderSkillIcon(cat.icon)}
                </div>
              </div>

              <div className="relative z-10">
                <h3 className="font-mono text-base sm:text-lg font-extrabold text-white mb-2">
                  {cat.title}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {cat.items.split(',').map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="rounded border border-slate-700/90 bg-[#071113]/90 px-2 py-0.5 font-mono text-[11px] text-slate-200"
                    >
                      {tech.trim()}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Architecture Inspection Modal */}
      <SkillInspectionModal
        activeSkill={activeSkill}
        onClose={() => setActiveSkill(null)}
      />
    </section>
  );
};

export default Skills;
