import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import {
  ZoomIn,
  X,
  Calendar,
  Cloud,
  Code,
  Terminal,
  Layers,
  Award,
  ArrowUpRight,
  ShieldCheck,
} from 'lucide-react';

const renderCertIcon = (iconName) => {
  switch (iconName) {
    case 'cloud':
      return <Cloud className="w-4 h-4 text-[#00e5ff]" />;
    case 'code':
      return <Code className="w-4 h-4 text-[#00ff9d]" />;
    case 'terminal':
      return <Terminal className="w-4 h-4 text-[#00ff9d]" />;
    case 'layers':
      return <Layers className="w-4 h-4 text-purple-400" />;
    default:
      return <Award className="w-4 h-4 text-[#00ff9d]" />;
  }
};

const Certifications = () => {
  const { headingCommand, list } = portfolioData.certifications;
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedImage, setSelectedImage] = useState(null);

  const activeCert = list[activeIndex] || list[0];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedImage(null);
    };
    if (selectedImage) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage]);

  return (
    <section
      id="certs"
      className="relative z-10 py-24 sm:py-36 px-4 sm:px-8 lg:px-12 max-w-[1440px] mx-auto"
    >
      {/* Top Editorial Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
        <div className="lg:col-span-7">
          <span className="font-mono text-xs uppercase tracking-widest text-[#00ff9d] block mb-2">
            $ {headingCommand}
          </span>
          <h2 className="font-display text-5xl sm:text-7xl text-slate-100">
            VERIFIED <span className="text-[#00ff9d]">CREDENTIALS</span>
          </h2>
        </div>
        <div className="lg:col-span-4 lg:col-start-9 flex items-center justify-between lg:justify-end gap-3 font-mono text-xs text-slate-400">
          <ShieldCheck className="w-4 h-4 text-[#00ff9d] shrink-0" />
          <span>Hover or select any row to inspect credential</span>
        </div>
      </div>

      {/* Unique Pattern: Interactive Editorial Index (Left) + Pinned Live Stage (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* LEFT: Interactive Hairline Index Rows */}
        <div className="lg:col-span-7 border-t border-[#00ff9d]/20">
          {list.map((item, idx) => {
            const isActive = activeIndex === idx;
            return (
              <div
                key={item.id || idx}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => {
                  setActiveIndex(idx);
                  if (window.innerWidth < 1024) {
                    setSelectedImage({
                      src: item.image,
                      title: item.title,
                      issuer: item.issuer,
                      fileName: item.fileName,
                    });
                  }
                }}
                data-cursor="PREVIEW"
                className={`group relative border-b border-[#00ff9d]/15 py-5 sm:py-6 px-3 sm:px-4 transition-all duration-300 cursor-pointer flex items-center justify-between gap-4 ${
                  isActive
                    ? 'bg-[#0c1618]/90 border-b-[#00ff9d]'
                    : 'hover:bg-[#0c1618]/40'
                }`}
              >
                {/* Active Left Accent Bar */}
                <span
                  className={`absolute left-0 top-0 bottom-0 w-[3px] bg-[#00ff9d] transition-transform duration-300 origin-top ${
                    isActive ? 'scale-y-100' : 'scale-y-0'
                  }`}
                />

                <div className="flex items-start sm:items-center gap-4 sm:gap-6 min-w-0">
                  <span
                    className={`font-display text-3xl sm:text-4xl leading-none shrink-0 transition-colors ${
                      isActive ? 'text-[#00ff9d]' : 'text-slate-600 group-hover:text-slate-300'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="shrink-0">{renderCertIcon(item.icon)}</span>
                      <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#00e5ff] truncate">
                        {item.issuer}
                      </span>
                    </div>
                    <h3
                      className={`font-mono text-sm sm:text-base font-extrabold leading-snug transition-colors ${
                        isActive ? 'text-white' : 'text-slate-300 group-hover:text-white'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 mt-2">
                      <span className="rounded border border-[#00ff9d]/30 bg-[#00ff9d]/10 px-2 py-0.5 font-mono text-[10px] font-bold text-[#00ff9d]">
                        {item.badge}
                      </span>
                      <span className="font-mono text-[11px] text-slate-400">
                        {item.issueDate}
                      </span>
                    </div>
                  </div>
                </div>

                <ArrowUpRight
                  className={`w-5 h-5 shrink-0 transition-all duration-300 ${
                    isActive
                      ? 'text-[#00ff9d] translate-x-0.5 -translate-y-0.5'
                      : 'text-slate-600 group-hover:text-[#00ff9d]'
                  }`}
                />
              </div>
            );
          })}
        </div>

        {/* RIGHT: Sticky Live Certificate Stage (Desktop) */}
        <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
          <div className="rounded-2xl bg-[#0c1618]/95 border border-[#00ff9d]/30 p-6 shadow-[0_0_40px_rgba(0,255,157,0.12)]">
            <div className="flex items-center justify-between font-mono text-xs text-slate-400 mb-4 pb-3 border-b border-slate-800/80">
              <span className="text-[#00ff9d] font-bold">
                {String(activeIndex + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}
              </span>
              <span className="truncate max-w-[220px]">{activeCert.credentialId}</span>
            </div>

            {/* Cross-fading Certificate Artifact */}
            <div
              onClick={() =>
                setSelectedImage({
                  src: activeCert.image,
                  title: activeCert.title,
                  issuer: activeCert.issuer,
                  fileName: activeCert.fileName,
                })
              }
              data-cursor="EXPAND"
              className="relative aspect-[16/11] w-full overflow-hidden rounded-xl border border-slate-800 bg-black/80 cursor-pointer group mb-5"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeCert.id}
                  src={activeCert.image}
                  alt={activeCert.title}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full w-full object-contain"
                />
              </AnimatePresence>

              <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white text-xs font-mono font-bold backdrop-blur-[2px]">
                <ZoomIn className="w-4 h-4 text-[#00ff9d]" />
                <span>OPEN FULLSCREEN</span>
              </div>
            </div>

            <h4 className="font-mono text-base font-extrabold text-slate-100 mb-2">
              {activeCert.title}
            </h4>
            <p className="font-mono text-xs text-slate-300 leading-relaxed mb-4">
              {activeCert.description}
            </p>

            <div className="flex items-center justify-between pt-3 border-t border-slate-800/80 font-mono text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#00ff9d]" />
                <span>{activeCert.issueDate}</span>
              </span>
              <button
                type="button"
                onClick={() =>
                  setSelectedImage({
                    src: activeCert.image,
                    title: activeCert.title,
                    issuer: activeCert.issuer,
                    fileName: activeCert.fileName,
                  })
                }
                className="text-[#00ff9d] hover:underline font-bold cursor-pointer"
              >
                INSPECT ↗
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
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

export default Certifications;
