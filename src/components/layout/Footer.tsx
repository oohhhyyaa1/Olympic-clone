"use client";

import Link from "next/link";
import { Trophy } from "lucide-react";
import { motion } from "motion/react";
import { footerLinks } from "@/data/navigation";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="shell grid gap-10 py-14 md:grid-cols-[1.4fr_1fr] md:py-20">
        <div>
          <Link href="/" className="inline-flex items-center gap-2"><span className="grid size-10 place-items-center rounded-full bg-primary text-charcoal"><Trophy /></span><span className="display text-2xl">The Games</span></Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-muted-foreground">Stories of ambition, achievement and the moments that bring sport and people together.</p>
        </div>
        <div>
          <p className="eyebrow">Explore</p>
          <div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3">{footerLinks.map((link) => <Link key={link.href} href={link.href} className="min-h-11 text-sm font-semibold text-muted-foreground hover:text-cobalt">{link.label}</Link>)}</div>
        </div>
      </div>
      <motion.p aria-hidden initial={{ fontVariationSettings: '"wdth" 50' }} whileInView={{ fontVariationSettings: '"wdth" 150' }} transition={{ duration: 1.6, ease: "easeOut" }} className="display overflow-hidden whitespace-nowrap text-center text-[11.5vw] leading-none text-cobalt dark:text-primary">The Games</motion.p>
      <div className="shell border-t border-border py-6">
        <p className="text-xs leading-6 text-muted-foreground">This is an independent educational fan project and is not affiliated with or endorsed by the International Olympic Committee. Olympic properties and marks belong to their respective owners.</p>
        <p className="mt-2 text-xs text-muted-foreground">© {new Date().getFullYear()} The Games · Educational project</p>
      </div>
    </footer>
  );
}
