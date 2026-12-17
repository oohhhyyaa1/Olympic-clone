"use client";

import { motion } from "motion/react";

const curtain = ["#b4764a", "#c5c9d1", "#d8ad4e", "#c5c9d1", "#b4764a"];

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div aria-hidden className="pointer-events-none fixed inset-0 z-[60] flex motion-reduce:hidden">
        {curtain.map((color, i) => (
          <motion.span key={color} style={{ background: color }} className="h-full flex-1 origin-top" initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} transition={{ duration: 0.55, delay: i * 0.06, ease: [0.76, 0, 0.24, 1] }} />
        ))}
      </div>
      {children}
    </>
  );
}
