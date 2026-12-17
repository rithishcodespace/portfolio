import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

/**
 * Clean Scroll-Zoom Letter Portal:
 * - Top/bottom headlines slide cleanly out of the way in the first 35% of scroll.
 * - Single-line "RITHISH" zooms smoothly into the solid center stem of "H"
 *   (no nested scale multiplication, no multi-line gap).
 * - Cleanly transitions out into #070e10 for the Skills section.
 */
const ScrollZoomInterlude = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  // Top & bottom headlines part cleanly and fade out early
  const topY = useTransform(smooth, [0, 0.38], ['0%', '-50%']);
  const bottomY = useTransform(smooth, [0, 0.38], ['0%', '50%']);
  const framingOpacity = useTransform(smooth, [0, 0.15, 0.4], [1, 1, 0]);

  // Exponentially paced scale keyframes so visual zoom velocity feels constant & smooth
  const wordOpacity = useTransform(smooth, [0.04, 0.22, 0.8, 0.94], [0, 1, 1, 0]);
  const wordScale = useTransform(
    smooth,
    [0.04, 0.25, 0.45, 0.68, 0.92],
    [0.45, 1.0, 1.4, 8, 52]
  );

  // Full #00ff9d green screen once inside the "I" of THINK, then fades cleanly into #070e10
  const greenFillOpacity = useTransform(smooth, [0.58, 0.76, 0.86, 1], [0, 1, 1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative h-[280vh] text-slate-100 select-none"
    >
      <div className="sticky top-0 mx-auto h-screen w-full overflow-hidden">
        {/* Clean Green-to-Dark Exit Wash */}
        <motion.div
          style={{ opacity: greenFillOpacity }}
          className="pointer-events-none absolute inset-0 z-30 bg-[#00ff9d]"
        />

        {/* Framing Headlines (Independent from center zoom scale) */}
        <motion.div
          style={{ opacity: framingOpacity }}
          className="relative mx-auto flex h-full w-full max-w-[1440px] flex-col justify-between px-4 sm:px-8 lg:px-12 pt-28 pb-12"
        >
          <motion.h2
            style={{ y: topY }}
            className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[7rem] leading-[0.88] will-change-transform"
          >
            UNDERSTAND
            <br />
            <span className="text-[#00ff9d]">THE INTERNALS</span>
          </motion.h2>

          <motion.h2
            style={{ y: bottomY }}
            className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[7rem] leading-[0.88] self-end text-end will-change-transform"
          >
            ENGINEER
            <br />
            <span className="text-[#00e5ff]">THE SOLUTION</span>
          </motion.h2>
        </motion.div>

        {/* Center Single-Line Letter Zoom ("I" in THINK sits at exact 50% 50%) */}
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center overflow-hidden">
          <motion.h2
            style={{
              scale: wordScale,
              opacity: wordOpacity,
              transformOrigin: '50% 50%',
            }}
            className="font-display text-7xl sm:text-9xl lg:text-[10rem] leading-none text-[#00ff9d] whitespace-nowrap will-change-transform"
          >
            THINK
          </motion.h2>
        </div>
      </div>
    </section>
  );
};

export default ScrollZoomInterlude;
