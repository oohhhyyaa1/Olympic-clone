"use client";

import { ReactLenis } from "lenis/react";
import { MotionConfig, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import type { ReactNode } from "react";

export function MotionProvider({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <MotionConfig reducedMotion="user">
      {!reduce && <ReactLenis root options={{ anchors: true, lerp: 0.11 }} />}
      <motion.div aria-hidden style={{ scaleX }} className="fixed inset-x-0 top-0 z-[70] h-1 origin-left bg-primary" />
      {children}
    </MotionConfig>
  );
}
