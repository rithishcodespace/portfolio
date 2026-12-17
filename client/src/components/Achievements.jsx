import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { Award, ZoomIn, X, ExternalLink } from 'lucide-react';

const Achievements = () => {
  const { headingCommand, list } = portfolioData.achievements;
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedImage(null);
    };
    if (selectedImage) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage]);

  return (
    <section
      id="achievements"
      className="relative z-10 py-24 sm:py-36 px-4 sm:px-8 lg:px-12 max-w-[1440px] mx-auto"
    >
      {/* Lenis.dev Sticky Left + Scrolling Achievement Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
        {/* Sticky Left Column */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
          <span className="font-mono text-xs uppercase tracking-widest text-[#00ff9d] block">
            $ {headingCommand}
          </span>
          <h2 className="font-display text-5xl sm:text-6xl xl:text-7xl text-slate-100 leading-[0.9]">
            RECOGNITION &amp; <span className="text-[#00ff9d]">MILESTONES</span>
          </h2>
          <p className="font-mono text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md pt-2">
            National hackathon wins, open-source contributions to ESLint, and competitive programming consistency.
          </p>
        </div>

        {/* Scrolling Right Achievement Cards */}
        <div className="lg:col-span-6 lg:col-start-7 space-y-12">
          {list.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl bg-[#0c1618]/90 border border-[#00ff9d]/25 hover:border-[#00ff9d] p-5 sm:p-6 transition-colors duration-500 shadow-xl"
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#00e5ff]">
                  {item.tag}
                </span>
                <span className="inline-flex items-center gap-1 rounded border border-[#00ff9d]/30 bg-[#00ff9d]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#00ff9d]">
                  <Award className="w-3 h-3" />
                  <span>{item.badge}</span>
                </span>
              </div>

              {item.image && (
                <div
                  onClick={() =>
                    setSelectedImage({
                      src: item.image,
                      title: item.label,
                    })
                  }
                  data-cursor="EXPAND"
                  className="relative mb-5 aspect-[16/9] rounded-xl overflow-hidden border border-slate-800 bg-black/70 cursor-pointer group"
                >
                  <img
                    src={item.image}
                    alt={item.label}
                    className="h-full w-full object-contain transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white text-xs font-mono font-bold backdrop-blur-[2px]">
                    <ZoomIn className="w-4 h-4 text-[#00ff9d]" />
                    <span>EXPAND ARTIFACT</span>
                  </div>
                </div>
              )}

              <h3 className="font-display text-4xl sm:text-5xl text-[#00ff9d] leading-none mb-2">
                {item.value}
              </h3>
              <h4 className="font-mono text-sm sm:text-base font-bold text-slate-100 mb-2">
                {item.label}
              </h4>
              {item.details && (
                <p className="font-mono text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                  {item.details}
                </p>
              )}

              {item.url && (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#00ff9d] text-[#070e10] hover:bg-[#00ff9d]/90 px-4 py-2 font-mono text-xs font-bold transition-transform active:scale-95"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{item.urlLabel || 'VIEW DETAILS'}</span>
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-[110] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-[#071317] border-2 border-[#00ff9d] rounded-2xl max-w-5xl w-full p-4 sm:p-6 shadow-[0_0_50px_rgba(0,255,157,0.3)] font-mono text-slate-200 flex flex-col cursor-default"
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800 text-xs sm:text-sm">
              <span className="font-bold text-slate-200 truncate">
                {selectedImage.title}
              </span>
              <button
                onClick={() => setSelectedImage(null)}
                className="p-1.5 bg-slate-800 hover:bg-red-900/50 hover:text-red-400 rounded-lg text-slate-400 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={selectedImage.src}
              alt={selectedImage.title}
              className="w-full max-h-[75vh] object-contain rounded-lg bg-black"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default Achievements;
