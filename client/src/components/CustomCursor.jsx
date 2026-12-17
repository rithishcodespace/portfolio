import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Obys / Awwwards-inspired precision cursor follower (desktop hover devices only).
 * Expands into a contextual green label pill when hovering [data-cursor] targets.
 */
const CustomCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [cursorLabel, setCursorLabel] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 550, damping: 36, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 550, damping: 36, mass: 0.4 });

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!canHover) return;
    setEnabled(true);

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target?.closest?.('[data-cursor]');
      setCursorLabel(target ? target.getAttribute('data-cursor') || '' : '');
    };

    const handleLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [isVisible, mouseX, mouseY]);

  if (!enabled || !isVisible) return null;

  const hasLabel = Boolean(cursorLabel);

  return (
    <motion.div
      style={{
        x: springX,
        y: springY,
      }}
      className="pointer-events-none fixed top-0 left-0 z-[200] -translate-x-1/2 -translate-y-1/2 hidden lg:flex items-center justify-center"
    >
      <motion.div
        animate={{
          width: hasLabel ? 'auto' : 14,
          height: hasLabel ? 30 : 14,
          paddingLeft: hasLabel ? 12 : 0,
          paddingRight: hasLabel ? 12 : 0,
        }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className={`flex items-center justify-center rounded-full border font-mono text-[10px] font-bold tracking-widest uppercase transition-colors ${
          hasLabel
            ? 'bg-[#00ff9d] text-[#070e10] border-[#00ff9d] shadow-[0_0_20px_rgba(0,255,157,0.6)]'
            : 'bg-[#00ff9d]/20 border-[#00ff9d] shadow-[0_0_10px_rgba(0,255,157,0.4)]'
        }`}
      >
        {hasLabel && <span>{cursorLabel}</span>}
      </motion.div>
    </motion.div>
  );
};

export default CustomCursor;

