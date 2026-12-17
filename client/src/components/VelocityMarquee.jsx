import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  useAnimationFrame,
  useMotionValue,
} from 'framer-motion';

/**
 * Darkroom / Locomotive-inspired infinite marquee whose speed and direction
 * dynamically react to the user's Lenis scroll velocity.
 */
const VelocityMarquee = ({
  items = [
    'NODE.JS',
    'TYPESCRIPT',
    'DISTRIBUTED SYSTEMS',
    'LANGGRAPH',
    'MODEL CONTEXT PROTOCOL',
    'HYBRID RAG',
    'POSTGRESQL',
    'REDIS',
    'DOCKER',
    'KUBERNETES',
    'AWS',
    'FASTAPI',
  ],
  baseVelocity = -1.8,
}) => {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });

  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4], {
    clamp: false,
  });

  const directionFactor = useRef(1);

  useAnimationFrame((_, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

    const vel = velocityFactor.get();
    if (vel < 0) {
      directionFactor.current = -1;
    } else if (vel > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * Math.min(Math.abs(vel), 4);
    let nextX = baseX.get() + moveBy;

    // Wrap seamlessly between -50% and 0%
    if (nextX <= -50) nextX = 0;
    if (nextX > 0) nextX = -50;

    baseX.set(nextX);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  const trackContent = (
    <div className="flex shrink-0 items-center gap-8 pr-8">
      {items.map((item, idx) => (
        <span key={idx} className="inline-flex items-center gap-8">
          <span className="font-display text-3xl sm:text-5xl tracking-wide text-slate-200/85 hover:text-[#00ff9d] transition-colors">
            {item}
          </span>
          <span className="h-2.5 w-2.5 rounded-full bg-[#00ff9d] shadow-[0_0_10px_rgba(0,255,157,0.8)]" />
        </span>
      ))}
    </div>
  );

  return (
    <div className="relative z-10 w-full overflow-hidden border-y border-[#00ff9d]/15 bg-[#081214]/70 py-5 sm:py-7 select-none">
      <motion.div
        style={{ x }}
        className="flex w-max will-change-transform"
      >
        {trackContent}
        {trackContent}
      </motion.div>
    </div>
  );
};

export default VelocityMarquee;

