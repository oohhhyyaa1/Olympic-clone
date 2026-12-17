"use client";

import { useEffect, useState } from "react";

// Opening ceremony of the Los Angeles 2028 Games.
const TARGET = Date.parse("2028-07-14T17:00:00-07:00");

export function Countdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick, 0);
    const timer = setInterval(tick, 1000);
    return () => { clearTimeout(first); clearInterval(timer); };
  }, []);

  const left = now === null ? null : Math.max(0, Math.floor((TARGET - now) / 1000));
  const units = [
    ["Days", left === null ? null : Math.floor(left / 86400)],
    ["Hours", left === null ? null : Math.floor(left / 3600) % 24],
    ["Minutes", left === null ? null : Math.floor(left / 60) % 60],
    ["Seconds", left === null ? null : left % 60],
  ] as const;

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-4">
      {units.map(([label, n]) => (
        <div key={label} className="rounded-2xl border border-white/15 bg-white/5 px-2 py-5 text-center backdrop-blur">
          <p className="display text-3xl tabular-nums sm:text-5xl">{n ?? "–"}</p>
          <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-white/60">{label}</p>
        </div>
      ))}
    </div>
  );
}
