import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { ZoomIn, X, Calendar, Cloud, Code, Terminal, Layers, Award } from 'lucide-react';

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
      id="certs"
      className="relative z-10 py-24 sm:py-32 px-4 sm:px-8 lg:px-12 max-w-[1440px] mx-auto"
    >
      {/* Editorial Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
        <div className="lg:col-span-7">
          <span className="font-mono text-xs uppercase tracking-widest text-[#00ff9d] block mb-2">
            $ {headingCommand}
          </span>
          <h2 className="font-display text-5xl sm:text-7xl text-slate-100 leading-[0.9]">
            VERIFIED <span className="text-[#00ff9d]">CREDENTIALS</span>
          </h2>
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          <p className="font-mono text-xs sm:text-sm text-slate-400 leading-relaxed">
            Cloud, systems, and programming certifications across Oracle, AWS, NPTEL (IIT Madras &amp; IIT Kharagpur), and Cisco. Click any artifact to inspect full-screen.
          </p>
        </div>
      </div>

      {/* Clean Editorial Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map((item, idx) => (
          <motion.div
            key={item.id || idx}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: (idx % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="group rounded-2xl bg-[#0c1618]/90 border border-[#00ff9d]/20 hover:border-[#00ff9d] p-5 flex flex-col justify-between transition-colors duration-500 shadow-xl hover:shadow-[0_0_30px_rgba(0,255,157,0.15)]"
          >
            <div>
              {/* Badge & Issuer */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="p-1.5 rounded-md bg-[#071113] border border-slate-800 shrink-0">
                    {renderCertIcon(item.icon)}
                  </div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#00e5ff] truncate">
                    {item.issuer}
                  </span>
                </div>
                <span className="rounded border border-[#00ff9d]/30 bg-[#00ff9d]/10 px-2 py-0.5 font-mono text-[9px] font-bold text-[#00ff9d] shrink-0">
                  {item.badge}
                </span>
              </div>

              {/* Certificate Preview */}
              <div
                onClick={() =>
                  setSelectedImage({
                    src: item.image,
                    title: item.title,
                    issuer: item.issuer,
                    fileName: item.fileName,
                  })
                }
                data-cursor="INSPECT"
                className="relative mb-4 aspect-[16/10] rounded-xl overflow-hidden border border-slate-800 bg-black/70 cursor-pointer group/img"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-contain transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/img:scale-105"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white text-xs font-mono font-bold backdrop-blur-[2px]">
                  <ZoomIn className="w-4 h-4 text-[#00ff9d]" />
                  <span>INSPECT</span>
                </div>
              </div>

              {/* Title & Description */}
              <h3 className="font-mono text-base sm:text-lg font-extrabold text-slate-100 group-hover:text-[#00ff9d] transition-colors mb-2 leading-snug">
                {item.title}
              </h3>
              <p className="font-mono text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-3 mb-4">
                {item.description}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-800/70 flex items-center justify-between font-mono text-[11px] text-slate-400">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#00ff9d]" />
                <span>{item.issueDate}</span>
              </span>
              <span className="text-[#00ff9d]/80 truncate max-w-[130px]">
                {item.credentialId}
              </span>
            </div>
          </motion.div>
        ))}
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
