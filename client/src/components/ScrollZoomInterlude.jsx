import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

/**
 * Lenis.dev Section 4: Sticky Scroll-Zoom Typographic Interlude
 * Top-left headline + Center zooming display title + Bottom-right payoff
 */
const ScrollZoomInterlude = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const topTranslateY = useTransform(smoothProgress, [0, 1], ['0%', '-60%']);
  const centerScale = useTransform(smoothProgress, [0, 0.55, 1], [0.45, 1.15, 2.1]);
  const centerOpacity = useTransform(smoothProgress, [0, 0.25, 0.85, 1], [0, 1, 1, 0.15]);
  const barScaleX = useTransform(smoothProgress, [0, 1], [0.05, 1]);

  return (
    <section
      ref={containerRef}
      className="relative h-[260vh] text-slate-100 select-none"
    >
      <div className="sticky top-0 mx-auto flex h-screen w-full max-w-[1440px] flex-col justify-between overflow-hidden px-4 sm:px-8 lg:px-12 pt-24 pb-10">
        {/* Expanding Horizontal Green Divider */}
        <motion.div
          style={{ scaleX: barScaleX }}
          className="pointer-events-none absolute top-1/2 left-0 right-0 h-[1px] origin-center bg-[#00ff9d]/30"
        />

        {/* Top-Left Giant Display */}
        <motion.div style={{ y: topTranslateY }} className="relative z-10">
          <h2 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] leading-[0.88]">
            SO WE ENGINEER
            <br />
            <span className="text-[#00ff9d]">DISTRIBUTED</span>
          </h2>
        </motion.div>

        {/* Center Zooming Display Statement */}
        <motion.div
          style={{ scale: centerScale, opacity: centerOpacity }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center text-center z-20"
        >
          <h2 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[7rem] text-[#00ff9d] text-glow-green leading-[0.88]">
            RITHISH.DEV
            <br />
            <span className="text-white">BACKEND &amp; AI</span>
          </h2>
        </motion.div>

        {/* Bottom-Right Giant Display */}
        <div className="relative z-10 self-end text-end">
          <h2 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] leading-[0.88]">
            SYSTEMS THAT
            <br />
            <span className="text-[#00e5ff]">ACTUALLY SCALE</span>
          </h2>
        </div>
      </div>
    </section>
  );
};

export default ScrollZoomInterlude;

