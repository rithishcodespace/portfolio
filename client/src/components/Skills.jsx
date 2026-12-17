import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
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
    case 'database':
      return <Database className="w-5 h-5 text-amber-400" />;
    case 'cloud':
      return <Cloud className="w-5 h-5 text-blue-400" />;
    case 'network':
      return <Share2 className="w-5 h-5 text-fuchsia-400" />;
    case 'server':
      return <Server className="w-5 h-5 text-orange-400" />;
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

/**
 * Individual diagonal cascade card driven by scroll progress (lenis.dev Section 5)
 */
const CascadeSkillCard = ({ cat, idx, total, scrollYProgress, onSelect }) => {
  const step = 1 / total;
  const start = Math.max(0, idx * step - step * 0.35);
  const end = Math.min(1, idx * step + step * 0.65);

  const opacity = useTransform(scrollYProgress, [start, end], [0, 1]);
  const y = useTransform(scrollYProgress, [start, end], [120, 0]);
  const scale = useTransform(scrollYProgress, [start, end], [0.92, 1]);

  const topPercent = 10 + (idx / Math.max(1, total - 1)) * 38;
  const leftPercent = 3 + (idx / Math.max(1, total - 1)) * 64;

  return (
    <motion.div
      style={{
        opacity,
        y,
        scale,
        top: `${topPercent}%`,
        left: `${leftPercent}%`,
        zIndex: idx + 10,
      }}
      onClick={() => onSelect(cat)}
      data-cursor="INSPECT"
      className={`absolute w-[270px] xl:w-[300px] aspect-square rounded-2xl p-5 flex flex-col justify-between backdrop-blur-md cursor-pointer group transition-all duration-300 hover:!z-50 hover:scale-[1.03] select-none ${
        cat.isHighlighted
          ? 'bg-[#0e1a1d]/92 border border-[#00ff9d] shadow-[0_0_30px_rgba(0,255,157,0.25)]'
          : 'bg-[#0c1618]/90 border border-[#00ff9d]/25 hover:border-[#00ff9d] shadow-2xl'
      }`}
    >
      <div className="flex items-start justify-between">
        <span className="font-display text-5xl text-[#00ff9d] leading-none">
          {String(idx + 1).padStart(2, '0')}
        </span>
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-[#071113] border border-slate-800">
            {renderSkillIcon(cat.icon)}
          </div>
          <span className="opacity-0 group-hover:opacity-100 transition-opacity flex h-8 w-8 items-center justify-center rounded-full bg-[#00ff9d] text-[#070e10]">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </div>

      <div>
        <span className="font-mono text-[10px] text-[#00e5ff] uppercase tracking-widest block mb-1">
          {cat.fileName}
        </span>
        <h3 className="font-mono text-base xl:text-lg font-extrabold text-slate-100 group-hover:text-[#00ff9d] transition-colors mb-1.5">
          {cat.title}
        </h3>
        <p className="font-mono text-xs text-slate-300 leading-relaxed line-clamp-3">
          {cat.items}
        </p>
      </div>
    </motion.div>
  );
};

const Skills = () => {
  const { headingCommand, categories } = portfolioData.skills;
  const [activeSkill, setActiveSkill] = useState(null);
  const cascadeRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: cascadeRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <section id="skills" className="relative z-10 py-16 sm:py-24">
      {/* Desktop: Lenis.dev Section 5 Sticky Diagonal Card Cascade */}
      <div ref={cascadeRef} className="hidden lg:block relative h-[360vh]">
        <div className="sticky top-0 h-screen w-full max-w-[1440px] mx-auto overflow-hidden px-12 pt-24">
          {/* Pinned Top-Right Editorial Heading */}
          <aside className="absolute top-24 right-12 text-right z-0 pointer-events-none">
            <span className="font-mono text-xs uppercase tracking-widest text-[#00ff9d] block mb-2">
              $ {headingCommand}
            </span>
            <h2 className="font-display text-6xl xl:text-7xl text-slate-100">
              STACK THAT
              <br />
              <span className="text-[#00ff9d]">DELIVERS</span>
            </h2>
            <p className="font-mono text-xs sm:text-sm text-slate-400 mt-3 max-w-xs ml-auto leading-relaxed">
              Scroll to cascade through {categories.length} engineering domains. Click any card to inspect live architecture.
            </p>
          </aside>

          {/* Diagonal Cascade Deck */}
          <div className="relative w-full h-full">
            {categories.map((cat, idx) => (
              <CascadeSkillCard
                key={idx}
                cat={cat}
                idx={idx}
                total={categories.length}
                scrollYProgress={smoothProgress}
                onSelect={setActiveSkill}
              />
            ))}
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
                <h3 className="font-mono text-base sm:text-lg font-extrabold text-slate-100 mb-1.5">
                  {cat.title}
                </h3>
                <p className="font-mono text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {cat.items}
                </p>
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
