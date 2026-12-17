"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { SafeImage } from "@/components/ui/SafeImage";
import type { Photo } from "@/data/photos";

export function PageHero({ title, text, photo }: { title: string; text: string; photo: Photo }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const stretch = useTransform(scrollYProgress, [0, 1], ['"wdth" 75', '"wdth" 150']);

  return (
    <section ref={ref} className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-charcoal pb-12 pt-32 text-white">
      <motion.div initial={{ clipPath: "inset(0 50% 0 50%)" }} animate={{ clipPath: "inset(0 0% 0 0%)" }} transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1], delay: 0.15 }} className="absolute inset-0 -z-10">
        <motion.div style={{ y }} className="h-full w-full">
          <SafeImage src={photo.src} alt="" className="kenburns h-full w-full object-cover" />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal via-charcoal/55 to-charcoal/20" />
      <div className="shell">
        <h1 className="display overflow-hidden text-[clamp(3rem,10vw,9rem)] leading-[.9]">
          <motion.span style={{ fontVariationSettings: stretch }} initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }} className="block pb-2">{title}</motion.span>
        </h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-5 max-w-xl text-lg leading-8">{text}</motion.p>
      </div>
    </section>
  );
}
