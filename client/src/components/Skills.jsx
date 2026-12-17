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
      return <Code className="w-5 h-5 text-[#00ff9d]" />;
    case 'cpu':
      return <Cpu className="w-5 h-5 text-rose-400" />;
    case 'layers':
      return <Layers className="w-5 h-5 text-[#00e5ff]" />;
    case 'layout':
      return <LayoutGrid className="w-5 h-5 text-purple-400" />;
    case 'database':
      return <Database className="w-5 h-5 text-amber-400" />;
    case 'cloud':
      return <Cloud className="w-5 h-5 text-blue-400" />;
    case 'network':
      return <Share2 className="w-5 h-5 text-fuchsia-400" />;
    case 'server':
      return <Server className="w-5 h-5 text-orange-400" />;
    case 'terminal':
      return <Terminal className="w-5 h-5 text-orange-400" />;
    case 'book':
      return <BookOpen className="w-5 h-5 text-teal-400" />;
    case 'system':
      return <Network className="w-5 h-5 text-[#00ff9d]" />;
    case 'brain':
      return <Brain className="w-5 h-5 text-rose-400" />;
    default:
      return <Code className="w-5 h-5 text-[#00ff9d]" />;
  }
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

  // Trigger each diagonal card with lenis.dev's crisp thresholded ease-out-expo reveal
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const count = Math.min(
      categories.length,
      Math.max(1, Math.floor(latest * categories.length) + 1)
    );
    setVisibleCount(count);
  });

  return (
    <section id="skills" className="relative z-10 py-16 sm:py-24">
      {/* Desktop: Exact lenis.dev Section 5 Diagonal Cascade */}
      <div ref={cascadeRef} className="hidden lg:block relative h-[420vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden px-12 pt-24 pb-8">
          {/* Pinned Top-Right Editorial Heading (lenis.dev style) */}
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
              {String(visibleCount).padStart(2, '0')} / {String(categories.length).padStart(2, '0')} • Click any card to inspect live architecture
            </p>
          </aside>

          {/* Diagonal Cascade Deck */}
          <div
            className="relative w-full h-full"
            style={{ '--count': categories.length }}
          >
            {categories.map((cat, idx) => {
              const isVisible = idx < visibleCount;
              const pills = cat.items.split(',').map((s) => s.trim()).slice(0, 5);

              return (
                <div
                  key={cat.fileName}
                  onClick={() => setActiveSkill(cat)}
                  data-cursor="INSPECT"
                  style={{
                    '--i': idx,
                    top: 'calc(((100vh - 120px - 265px) / (var(--count) - 1)) * var(--i))',
                    left: 'calc(((100% - 290px) / (var(--count) - 1)) * var(--i))',
                    zIndex: idx + 10,
                  }}
                  className={`absolute w-[265px] xl:w-[290px] aspect-square rounded-2xl p-5 flex flex-col justify-between backdrop-blur-md cursor-pointer group select-none will-change-transform transition-all duration-[950ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:!z-50 hover:-translate-y-2 hover:scale-[1.04] ${
                    isVisible
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-[120%] opacity-0 pointer-events-none'
                  } ${
                    cat.isHighlighted
                      ? 'bg-[#0e1a1d]/88 border border-[#00ff9d] shadow-[0_0_28px_rgba(0,255,157,0.22)] hover:shadow-[0_0_40px_rgba(0,255,157,0.4)]'
                      : 'bg-[#0c1618]/85 border border-[#00ff9d]/30 hover:border-[#00ff9d] shadow-2xl'
                  }`}
                >
                  {/* Top: Big Index + Icon */}
                  <div className="flex items-start justify-between">
                    <span className="font-display text-5xl text-[#00ff9d] leading-none">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <div className="p-1.5 rounded-lg bg-[#071113] border border-slate-800">
                        {renderSkillIcon(cat.icon)}
                      </div>
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity flex h-7 w-7 items-center justify-center rounded-full bg-[#00ff9d] text-[#070e10]">
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>

                  {/* Bottom: Title + Pills */}
                  <div>
                    <span className="font-mono text-[10px] text-[#00e5ff] uppercase tracking-widest block mb-0.5">
                      {cat.fileName}
                    </span>
                    <h3 className="font-mono text-base xl:text-lg font-extrabold text-slate-100 group-hover:text-[#00ff9d] transition-colors mb-2">
                      {cat.title}
                    </h3>
                    <div className="flex flex-wrap gap-1">
                      {pills.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="rounded border border-slate-800 bg-[#071113]/90 px-1.5 py-0.5 font-mono text-[10px] text-slate-300"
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

      {/* Mobile / Tablet: Clean Editorial Grid */}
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
              className={`rounded-2xl p-5 flex flex-col justify-between min-h-[210px] cursor-pointer transition-all active:scale-[0.98] ${
                cat.isHighlighted
                  ? 'bg-[#0e1a1d] border border-[#00ff9d] shadow-[0_0_20px_rgba(0,255,157,0.18)]'
                  : 'bg-[#0c1618] border border-[#00ff9d]/20 hover:border-[#00ff9d]'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <span className="font-display text-4xl text-[#00ff9d] leading-none">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="p-2 rounded-lg bg-[#071113] border border-slate-800">
                  {renderSkillIcon(cat.icon)}
                </div>
              </div>
              <div>
                <h3 className="font-mono text-base sm:text-lg font-extrabold text-slate-100 mb-2">
                  {cat.title}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {cat.items.split(',').map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="rounded border border-slate-800 bg-[#071113] px-2 py-0.5 font-mono text-[11px] text-slate-300"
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
