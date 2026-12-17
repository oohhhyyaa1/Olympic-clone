"use client";

import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SafeImage } from "@/components/ui/SafeImage";
import { games } from "@/data/games";

const fields = ["#d8ad4e", "#c5c9d1", "#b4764a", "#f4efe4"];

export function HostRoute() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => setDistance(Math.max(0, el.scrollWidth - document.documentElement.clientWidth));
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener("resize", measure);
    return () => { observer.disconnect(); window.removeEventListener("resize", measure); };
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 30 });
  const x = useTransform(progress, (p) => -p * distance);
  const flame = useTransform(progress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={section} style={{ height: `calc(${distance}px + 100svh)` }} className="relative bg-background">
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden pt-16">
        <div className="shell">
          <h2 className="display text-[clamp(2.5rem,7vw,6rem)] leading-[.9]">The route so far</h2>
          <div className="relative mt-5 h-1.5 rounded-full bg-border">
            <motion.div style={{ width: flame }} className="h-full rounded-full bg-gradient-to-r from-primary to-crimson" />
            <motion.span style={{ left: flame }} className="absolute top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-crimson shadow-[0_0_24px_8px_rgba(216,173,78,.8)]" />
          </div>
        </div>
        <motion.ol ref={track} style={{ x }} className="mt-8 flex w-max gap-6 px-[max(1rem,calc((100vw-80rem)/2))]">
          {games.map((game, i) => (
            <li key={game.id} className={"w-[82vw] max-w-[34rem] shrink-0 sm:w-[34rem] " + (i % 2 ? "sm:mt-10" : "")}>
              <Link href={"/games/#" + game.slug} className="group block overflow-hidden text-charcoal" style={{ background: fields[i % fields.length] }}>
                <div className="h-[34svh] overflow-hidden">
                  <SafeImage src={game.image} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                </div>
                <div className="p-5 sm:p-6">
                  <p className="display text-[clamp(3rem,8vw,6rem)] leading-none [font-variation-settings:'wdth'_60] transition-[font-variation-settings] duration-500 group-hover:[font-variation-settings:'wdth'_140]">{game.year}</p>
                  <h3 className="mt-1 text-xl font-bold">{game.city}, {game.country}</h3>
                  <p className="mt-2 text-sm leading-6">{game.description}</p>
                </div>
              </Link>
            </li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
