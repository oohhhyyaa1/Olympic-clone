"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

const BOLT = 9.63; // Usain Bolt's 100 m Olympic record, London 2012
const STRIDES = 55;

type Phase = "idle" | "marks" | "set" | "running" | "false-start" | "done";

export function SprintGame() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [strides, setStrides] = useState(0);
  const [time, setTime] = useState(0);
  const [reaction, setReaction] = useState<number | null>(null);
  const timers = useRef<number[]>([]);
  const frame = useRef(0);
  const gun = useRef(0);
  const count = useRef(0);

  const stop = () => {
    timers.current.forEach(clearTimeout);
    cancelAnimationFrame(frame.current);
  };
  useEffect(() => stop, []);

  const start = () => {
    stop();
    count.current = 0;
    setStrides(0);
    setTime(0);
    setReaction(null);
    setPhase("marks");
    timers.current = [
      window.setTimeout(() => setPhase("set"), 1400),
      window.setTimeout(() => {
        gun.current = performance.now();
        setPhase("running");
        const tick = () => {
          setTime((performance.now() - gun.current) / 1000);
          frame.current = requestAnimationFrame(tick);
        };
        tick();
      }, 2600 + Math.random() * 1600),
    ];
  };

  const press = () => {
    if (phase === "idle" || phase === "done" || phase === "false-start") return start();
    if (phase === "marks" || phase === "set") {
      stop();
      return setPhase("false-start");
    }
    const elapsed = (performance.now() - gun.current) / 1000;
    if (count.current === 0) setReaction(elapsed);
    count.current += 1;
    setStrides(count.current);
    if (count.current === STRIDES) {
      cancelAnimationFrame(frame.current);
      setTime(elapsed);
      setPhase("done");
    }
  };

  const you = strides / STRIDES;
  const bolt = Math.min(1, time / BOLT);
  const call = {
    idle: "Press start, then tap as fast as you can.",
    marks: "On your marks",
    set: "Set",
    running: "Go! Tap, tap, tap",
    "false-start": "False start. You moved before the gun.",
    done: time < BOLT ? `You beat Bolt by ${(BOLT - time).toFixed(2)} seconds.` : `Bolt wins by ${(time - BOLT).toFixed(2)} seconds.`,
  }[phase];
  const button = { idle: "Start the race", marks: "Wait for it", set: "Wait for it", running: "Run", "false-start": "Try again", done: "Race again" }[phase];

  return (
    <section className="section-pad bg-charcoal text-[#f4efe4]">
      <div className="shell">
        <h2 className="display text-[clamp(2.5rem,8vw,7rem)] leading-[.9]">Could you catch Bolt?</h2>
        <p className="mt-4 max-w-lg text-lg">100 metres against his Olympic record of {BOLT} seconds. Each tap or space bar press is one stride.</p>

        <div className="mt-8 bg-[#5a3a24] p-3 text-white sm:p-5">
          {[{ name: "You", at: you, color: "#ffffff" }, { name: "Bolt", at: bolt, color: "#d8ad4e" }].map((lane) => (
            <div key={lane.name} className="relative flex h-20 items-center border-y-2 border-white/60">
              <span className="w-14 shrink-0 font-bold">{lane.name}</span>
              <div className="relative mr-6 h-full flex-1 border-r-8 border-dashed border-white">
                <motion.span animate={phase === "running" ? { y: ["-60%", "-40%", "-60%"] } : { y: "-50%" }} transition={{ repeat: phase === "running" ? Infinity : 0, duration: 0.25 }} style={{ left: `${lane.at * 100}%`, background: lane.color }} className="absolute top-1/2 size-9 -translate-x-1/2 rounded-full shadow-[-18px_0_18px_-6px_rgba(255,255,255,.7)]" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-5">
          <div aria-live="polite">
            <p className="display text-[clamp(1.6rem,4vw,3rem)] leading-tight">{call}</p>
            {reaction !== null && <p className="mt-1">Reaction time: {reaction.toFixed(3)} s</p>}
          </div>
          <p className="display text-6xl tabular-nums" aria-hidden>{time.toFixed(2)}</p>
          <button
            type="button"
            onPointerDown={(e) => { if (e.button === 0) press(); }}
            onKeyDown={(e) => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); press(); } }}
            onKeyUp={(e) => e.preventDefault()}
            className="h-28 w-full touch-manipulation select-none rounded-full bg-primary text-2xl font-black text-charcoal transition-transform active:scale-95 sm:w-72"
          >
            {button}
          </button>
        </div>
      </div>
    </section>
  );
}
