"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SafeImage } from "@/components/ui/SafeImage";

export function HeroSection() {
  const reduce = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-[#f4f6f8] text-[#101828]">
      <div className="grid min-h-[620px] lg:min-h-[690px] lg:grid-cols-[.88fr_1.12fr]">
        <div className="relative z-10 flex items-center py-20 sm:py-24">
          <div className="shell w-full lg:ml-auto lg:mr-0 lg:w-[min(100%,42rem)] lg:pl-8 lg:pr-12">
            <motion.div initial={reduce ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }}>
              <p className="mb-6 flex items-center gap-3 text-xs font-extrabold uppercase tracking-[.22em] text-[#344054]">
                <span className="h-px w-10 bg-[#f5a800]" /> Celebrating excellence in sports
              </p>
              <h1 className="display max-w-3xl text-[clamp(3.8rem,7vw,7.4rem)] leading-[.88]">
                Beyond the <span className="text-[#d89b22]">finish</span> line.
              </h1>
              <p className="mt-8 max-w-lg text-base leading-8 text-[#475467] sm:text-lg">
                Join us in honouring the world’s greatest athletes, the Games that unite us and the stories that inspire generations.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button asChild size="lg" className="bg-[#101828] text-white hover:bg-[#0081c8]">
                  <Link href="/games/">Explore Games <ArrowUpRight size={17} /></Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-[#98a2b3] bg-white/70 text-[#101828] hover:bg-white">
                  <Link href="/athletes/">Meet the athletes</Link>
                </Button>
              </div>
              <a href="#discover" className="mt-12 inline-flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[.2em] text-[#667085]">
                <ArrowDown size={15} /> Scroll to explore
              </a>
            </motion.div>
          </div>
        </div>
        <div className="relative min-h-[340px] overflow-hidden bg-[#13243a] lg:min-h-full">
          <SafeImage
            src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=2000&q=90"
            alt="Armand Duplantis clears the bar at Athletissima 2026"
            className="absolute inset-0 h-full w-full object-cover object-center"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#f4f6f8]/20 via-transparent to-[#071323]/20" />
          <div className="absolute bottom-7 right-7 flex items-center gap-2 rounded-full border border-white/30 bg-[#101828]/55 px-4 py-2 text-xs font-bold text-white backdrop-blur-md">
            <span className="size-2 rounded-full bg-[#f5a800]" /> The spirit of competition
          </div>
          <div className="pointer-events-none absolute -bottom-28 -left-20 size-72 rounded-full border-[28px] border-[#f5a800]/80" />
        </div>
      </div>
    </section>
  );
}
