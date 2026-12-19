'use client';

import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';

// Honours the OS "reduce motion" setting for every Framer Motion animation, and draws the top scroll-progress hairline.
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 inset-x-0 h-[2px] origin-left z-[60] bg-gradient-to-r from-violet-500 via-cyan-400 to-pink-500"
      />
      {children}
    </MotionConfig>
  );
}
