import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { Briefcase } from 'lucide-react';

const Experience = () => {
  const { headingCommand, role, company, period, bullets } =
    portfolioData.experience;

  return (
    <section
      id="exp"
      className="relative z-10 py-24 sm:py-36 px-4 sm:px-8 lg:px-12 max-w-[1440px] mx-auto"
    >
      {/* Lenis.dev 12-col Sticky Left + Scrolling Right Editorial */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
        {/* Sticky Left Column */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
          <span className="font-mono text-xs uppercase tracking-widest text-[#00ff9d] block">
            $ {headingCommand}
          </span>
          <h2 className="font-display text-5xl sm:text-6xl xl:text-7xl text-slate-100 leading-[0.9]">
            WORK <span className="text-[#00ff9d]">EXPERIENCE</span>
          </h2>
          <div className="pt-4 border-t border-[#00ff9d]/20 space-y-1.5">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-[#0c1618] border border-[#00ff9d]/30">
                <Briefcase className="w-5 h-5 text-[#00ff9d]" />
              </div>
              <h3 className="font-mono text-2xl sm:text-3xl font-extrabold text-[#00ff9d]">
                {role}
              </h3>
            </div>
            <p className="font-mono text-sm sm:text-base text-slate-200">{company}</p>
            <span className="inline-block mt-2 rounded border border-[#00ff9d]/30 bg-[#00ff9d]/10 px-3 py-1 font-mono text-xs font-bold text-[#00ff9d]">
              {period}
            </span>
          </div>
        </div>

        {/* Scrolling Right Impact Items */}
        <div className="lg:col-span-6 lg:col-start-7 space-y-10 lg:pt-12">
          {bullets.map((bullet, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="border-t border-[#00ff9d]/15 pt-6 flex items-start gap-5"
            >
              <span className="font-display text-3xl text-[#00ff9d] leading-none shrink-0">
                0{idx + 1}
              </span>
              <p className="font-mono text-sm sm:text-base text-slate-300 leading-relaxed">
                {bullet}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
