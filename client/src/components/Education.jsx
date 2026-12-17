import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { Award, GraduationCap, Briefcase } from 'lucide-react';

const Education = () => {
  const { headingCommand, school, college, career } = portfolioData.education;

  const nodes = [
    {
      index: '01',
      tag: `${school.step} ${school.tag}`,
      title: school.name,
      subtitle: school.location,
      metric: `${school.metricLabel}: ${school.metricValue}`,
      status: school.status,
      highlight: false,
    },
    {
      index: '02',
      tag: `${college.step} ${college.tag}`,
      title: college.name,
      subtitle: `${college.degree} • ${college.period}`,
      metric: `${college.metricLabel}: ${college.metricValue}`,
      status: college.status,
      highlight: true,
    },
    {
      index: '03',
      tag: `${career.step} / ${career.tag}`,
      title: career.title,
      subtitle: career.targetRole || 'Backend / Distributed Systems / AI Engineering',
      metric: career.focusAreas?.join(' • ') || 'Scalable Systems & Cloud',
      status: career.status,
      highlight: false,
    },
  ];

  return (
    <section
      id="edu"
      className="relative z-10 py-24 sm:py-32 px-4 sm:px-8 lg:px-12 max-w-[1440px] mx-auto"
    >
      <div className="mb-14">
        <span className="font-mono text-xs uppercase tracking-widest text-[#00ff9d] block mb-2">
          $ {headingCommand}
        </span>
        <h2 className="font-display text-5xl sm:text-7xl text-slate-100 leading-[0.9]">
          CAREER <span className="text-[#00ff9d]">TRAJECTORY</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {nodes.map((node, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-colors duration-300 ${
              node.highlight
                ? 'bg-[#0e1a1d] border border-[#00ff9d] shadow-[0_0_30px_rgba(0,255,157,0.18)]'
                : 'bg-[#0c1618] border border-[#00ff9d]/20 hover:border-[#00ff9d]/60'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-display text-5xl text-[#00ff9d] leading-none">
                  {node.index}
                </span>
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-[#071113] border border-slate-800">
                    {idx === 0 ? (
                      <Award className="w-4 h-4 text-emerald-400" />
                    ) : idx === 1 ? (
                      <GraduationCap className="w-4 h-4 text-[#00ff9d]" />
                    ) : (
                      <Briefcase className="w-4 h-4 text-[#00e5ff]" />
                    )}
                  </div>
                  <span className="rounded border border-[#00ff9d]/30 bg-[#00ff9d]/10 px-2.5 py-1 font-mono text-[10px] font-bold text-[#00ff9d]">
                    ● {node.status}
                  </span>
                </div>
              </div>

              <span className="font-mono text-[11px] text-[#00e5ff] uppercase tracking-wider block mb-2">
                {node.tag}
              </span>
              <h3 className="font-mono text-lg sm:text-xl font-extrabold text-slate-100 leading-snug mb-2">
                {node.title}
              </h3>
              <p className="font-mono text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                {node.subtitle}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-800/70 font-mono text-xs font-bold text-[#00ff9d]">
              {node.metric}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Education;
