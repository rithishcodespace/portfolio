import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import InteractiveTerminal from './InteractiveTerminal';
import {
  RotateCw,
  CheckCircle2,
  XCircle,
  Zap,
  Calendar,
} from 'lucide-react';

const About = () => {
  const { profile, summary } = portfolioData.about;
  const [isLeftFlipped, setIsLeftFlipped] = useState(false);

  const human = profile.humanTxt || {};

  const pillars = [
    {
      title: 'Production-Grade Backends',
      desc: 'Designing resilient REST & event-driven services in Node.js, TypeScript, and Python/FastAPI with clean modular boundaries, strict validation, and zero-downtime deployment patterns.',
    },
    {
      title: 'Distributed Systems & Caching',
      desc: 'Building high-throughput pipelines with Redis caching, BullMQ worker queues, distributed locking, and automated failure recovery across multi-database environments.',
    },
    {
      title: 'Agentic AI & Hybrid RAG',
      desc: 'Architecting self-healing LangGraph ReAct agents, Model Context Protocol (MCP) integrations, and BGE-reranked hybrid semantic search pipelines with factual grounding.',
    },
    {
      title: 'Cloud-Native & DevOps',
      desc: 'Containerizing and shipping full-stack workloads with Docker, Kubernetes, AWS S3/EC2, PostgreSQL, and automated CI/CD observability.',
    },
  ];

  return (
    <section
      id="about"
      className="relative z-10 py-24 sm:py-36 px-4 sm:px-8 lg:px-12 max-w-[1440px] mx-auto"
    >
      {/* Lenis.dev Section 2: 12-Column Sticky Left + Scrolling Right Editorial */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-start">
        {/* LEFT COLUMN (Sticky): Editorial Title + Interactive AI LLM Terminal */}
        <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-5">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#00ff9d] block mb-2">
              $ cat /profile/summary.md
            </span>
            <h2 className="font-display text-5xl sm:text-6xl xl:text-7xl text-slate-100 leading-none">
              WHO IS <span className="text-[#00ff9d]">RITHISH?</span>
            </h2>
          </div>

          {/* Interactive AI LLM Terminal (3D Flip to human.txt) */}
          <div className="perspective-1000 h-[430px] sm:h-[470px] lg:h-[min(510px,calc(100svh-220px))] min-h-[400px] w-full group">
            <div
              className={`w-full h-full relative transform-style-3d transition-transform duration-700 ease-in-out ${
                isLeftFlipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* FRONT: Interactive AI LLM Terminal */}
              <InteractiveTerminal onFlip={() => setIsLeftFlipped(true)} />

              {/* BACK: human.txt */}
              <div
                className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 bg-[#0e1a1d] border border-[#00ff9d] rounded-xl p-5 sm:p-7 shadow-[0_0_25px_rgba(0,255,157,0.2)] flex flex-col justify-between select-none cursor-pointer"
                onClick={() => setIsLeftFlipped(false)}
              >
                <div>
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800/70 font-mono text-xs text-slate-400">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56] inline-block" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e] inline-block" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f] inline-block" />
                      <span className="ml-1 text-[#00ff9d] font-bold">
                        {human.fileName || 'human.txt'}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="text-[11px] text-[#00ff9d] font-mono flex items-center gap-1.5 bg-[#00ff9d]/10 hover:bg-[#00ff9d]/20 px-2.5 py-1 rounded border border-[#00ff9d]/30 hover:border-[#00ff9d] transition-colors cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsLeftFlipped(false);
                      }}
                    >
                      <RotateCw className="w-3 h-3 text-[#00ff9d]" />
                      <span>TAP TO FLIP</span>
                    </button>
                  </div>

                  {/* LIKES */}
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2 font-mono">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#00ff9d]" />
                      <h4 className="font-bold text-[#00ff9d] text-xs uppercase tracking-wider">
                        LIKES
                      </h4>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {human.likes?.map((item, idx) => (
                        <span
                          key={idx}
                          className="bg-[#071113] border border-[#00ff9d]/40 text-[#00ff9d] text-xs font-mono px-2.5 py-1 rounded-md flex items-center gap-1"
                        >
                          <span className="font-bold">+</span>
                          <span>{item}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* DISLIKES */}
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2 font-mono">
                      <XCircle className="w-3.5 h-3.5 text-rose-400" />
                      <h4 className="font-bold text-rose-400 text-xs uppercase tracking-wider">
                        DISLIKES
                      </h4>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {human.dislikes?.map((item, idx) => (
                        <span
                          key={idx}
                          className="bg-[#071113] border border-rose-500/30 text-rose-300 text-xs font-mono px-2.5 py-1 rounded-md flex items-center gap-1"
                        >
                          <span className="font-bold">-</span>
                          <span>{item}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* DEFAULT MODE */}
                  <div>
                    <div className="flex items-center gap-2 mb-2 font-mono">
                      <Zap className="w-3.5 h-3.5 text-[#00e5ff]" />
                      <h4 className="font-bold text-[#00e5ff] text-xs uppercase tracking-wider">
                        DEFAULT_MODE
                      </h4>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {human.defaultMode?.map((mode, idx) => (
                        <span
                          key={idx}
                          className="bg-[#00e5ff]/10 border border-[#00e5ff]/40 text-[#00e5ff] text-xs font-mono font-bold px-2.5 py-1 rounded"
                        >
                          {mode}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800/70 text-[10px] text-slate-500 font-mono text-center">
                  [ CLICK ANYWHERE TO FLIP BACK TO TERMINAL ]
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (Scrolling Editorial Aside — lenis.dev Section 2 Rhythm) */}
        <aside className="lg:col-span-6 flex flex-col space-y-20 lg:space-y-32 lg:pt-24">
          {/* Lead Summary Statement */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            <p className="text-lg sm:text-xl lg:text-2xl text-slate-100 leading-relaxed font-mono">
              Backend-focused software engineer and Computer Science student specializing in{' '}
              <span className="text-[#00ff9d] font-bold">
                Node.js, TypeScript, distributed systems, and AI engineering
              </span>
              . I build production-ready services, developer tools, and scalable cloud architectures.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {summary.skills.map((skill, idx) => (
                <span
                  key={idx}
                  className="bg-[#0c1618] border border-[#00ff9d]/25 text-[#00ff9d] text-xs font-mono px-3 py-1 rounded-full hover:border-[#00ff9d] hover:bg-[#00ff9d]/15 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Engineering Pillars (lenis.dev editorial subheads + paragraphs) */}
          {pillars.map((pillar, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="border-t border-[#00ff9d]/15 pt-8"
            >
              <span className="font-mono text-xs text-[#00ff9d] tracking-widest block mb-3">
                0{idx + 1} // CORE_CAPABILITY
              </span>
              <h3 className="font-display text-3xl sm:text-4xl text-[#00ff9d] mb-4">
                {pillar.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-mono max-w-xl">
                {pillar.desc}
              </p>
            </motion.div>
          ))}

          {/* Recent Activity Log Highlight */}
          {summary.activityLog?.items && (
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#0c1618] border border-[#00ff9d]/25 rounded-2xl p-6 sm:p-8 space-y-4"
            >
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#00e5ff]">
                <Calendar className="w-4 h-4 text-[#00ff9d]" />
                <span>{summary.activityLog.title || 'RECENT ACTIVITY'}</span>
              </div>
              <div className="space-y-3">
                {summary.activityLog.items.slice(0, 4).map((act, idx) => (
                  <div
                    key={idx}
                    className="flex items-start justify-between gap-4 border-b border-slate-800/70 pb-3 last:border-none last:pb-0 text-xs sm:text-sm font-mono"
                  >
                    <div>
                      <p className="text-slate-100 font-semibold">{act.title}</p>
                      <p className="text-slate-400 text-xs mt-0.5">{act.detail}</p>
                    </div>
                    <span className="text-[#00ff9d] text-xs shrink-0">{act.date}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </aside>
      </div>
    </section>
  );
};

export default About;
