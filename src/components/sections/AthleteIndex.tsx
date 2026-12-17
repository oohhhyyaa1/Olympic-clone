"use client";

import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useState } from "react";
import { SafeImage } from "@/components/ui/SafeImage";
import { athletes } from "@/data/athletes";

export function AthleteIndex() {
  const [active, setActive] = useState<number | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 26 });
  const y = useSpring(my, { stiffness: 220, damping: 26 });
  const current = active === null ? null : athletes[active];

  return (
    <section className="section-pad bg-charcoal text-white">
      <div className="shell">
        <h2 className="display text-[clamp(2.5rem,7vw,6rem)] leading-[.9]">Twelve who made us stand up</h2>
        <ul className="mt-10" onPointerLeave={() => setActive(null)} onPointerMove={(e) => { mx.set(e.clientX); my.set(e.clientY); }}>
          {athletes.map((a, i) => (
            <motion.li key={a.id} initial={{ x: i % 2 ? 140 : -140, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true, amount: 0.4 }} transition={{ type: "spring", stiffness: 80, damping: 18 }} className="border-t border-white/20">
              <Link href={"/athletes/#" + a.slug} onPointerEnter={() => setActive(i)} onFocus={() => setActive(null)} className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-primary">
                <span className="display text-[clamp(1.9rem,5.5vw,4.75rem)] leading-none [font-variation-settings:'wdth'_70] transition-[font-variation-settings] duration-500 group-hover:[font-variation-settings:'wdth'_135] group-focus-visible:[font-variation-settings:'wdth'_135]">{a.name}</span>
                <span className="flex shrink-0 items-center gap-4 text-right text-sm text-white/70">
                  <span className="hidden md:inline">{a.sport}, {a.country}</span>
                  <span className="font-bold text-primary">{a.medals.gold} gold</span>
                  <SafeImage src={a.image} alt="" loading="lazy" className="size-12 rounded-full object-cover object-top lg:hidden" style={{ width: "3rem" }} />
                </span>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
      <motion.div aria-hidden style={{ x, y }} className="pointer-events-none fixed left-0 top-0 z-40 hidden lg:block">
        <AnimatePresence>
          {current && (
            <motion.div key={current.id} initial={{ opacity: 0, scale: 0.5, rotate: -12 }} animate={{ opacity: 1, scale: 1, rotate: 4 }} exit={{ opacity: 0, scale: 0.7 }} className="absolute -top-40 left-8 h-80 w-60 overflow-hidden border-4 border-primary shadow-2xl">
              <SafeImage src={current.image} alt="" className="h-full w-full object-cover object-top" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
