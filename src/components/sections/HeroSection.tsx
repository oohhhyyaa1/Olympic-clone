"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";

const ParticleField = dynamic(() => import("@/components/three/ParticleField"), { ssr: false });

const beats = [
  { title: "Five rings", text: "Every four years the world meets in one place. Scroll to carry the story forward.", href: "/about/", action: "Why it matters" },
  { title: "One flame", text: "Lit in Olympia and carried by hand, it has led the way into every modern stadium since 1936.", href: "/history/", action: "Walk the history" },
  { title: "Every nation", text: "Athletes from more than 200 teams, one start line and the same rules for all of them.", href: "/athletes/", action: "Meet the athletes" },
  { title: "Next stop", text: "Los Angeles opens its third Summer Games on 14 July 2028.", href: "/games/", action: "See the host cities" },
];

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const stage = useTransform(scrollYProgress, [0, 0.12, 0.32, 0.45, 0.65, 0.78, 0.94, 1], [0, 0, 1, 1, 2, 2, 3, 3]);
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const stretch = useTransform(smooth, [0, 0.33, 0.66, 1], ['"wdth" 62', '"wdth" 118', '"wdth" 72', '"wdth" 130']);
  const [index, setIndex] = useState(0);
  useMotionValueEvent(stage, "change", (v) => setIndex(Math.round(v)));
  const beat = beats[index];

  return (
    <section ref={ref} className="relative h-[420vh] bg-charcoal text-white">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_70%_45%,#2a2314_0%,transparent_70%)]" />
        <ParticleField stage={stage} />
        <div className="shell pointer-events-none relative flex h-full flex-col justify-end pb-24 lg:justify-center lg:pb-0">
          <motion.div key={index} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="max-w-xl">
            <motion.h1 style={{ fontVariationSettings: stretch }} className="display text-[clamp(3.5rem,9vw,8.5rem)] leading-[.86]">{beat.title}</motion.h1>
            <p className="mt-6 max-w-md text-base leading-8 text-white/85 sm:text-lg">{beat.text}</p>
            <Button asChild size="lg" className="pointer-events-auto mt-7 bg-primary text-charcoal hover:bg-white"><Link href={beat.href}>{beat.action}</Link></Button>
          </motion.div>
        </div>
        <motion.div aria-hidden style={{ scaleX: scrollYProgress }} className="absolute inset-x-0 bottom-0 h-2 origin-left bg-gradient-to-r from-[#c5c9d1] via-primary to-crimson" />
      </div>
    </section>
  );
}
