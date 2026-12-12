"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/data/navigation";
import { ThemeToggle } from "./ThemeToggle";
import { CommandSearch } from "./CommandSearch";
import { MobileDrawer } from "./MobileDrawer";

export function Navbar() {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#091321] text-white shadow-lg shadow-black/10">
      <div className="shell flex min-h-[72px] items-center justify-between gap-3 py-2">
        <Link href="/" aria-label="Olympic Stories home" className="flex shrink-0 items-center">
          <img src="https://upload.wikimedia.org/wikipedia/commons/a/a7/Olympic_flag.svg" alt="Olympic rings" className="h-11 w-20 object-contain" />
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-0.5 xl:flex">
          {navigation.map((item) => {
            const active = path === (item.href === "/" ? "/" : item.href.replace(/\/$/, ""));
            return <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={"rounded-full px-3 py-2 text-[11px] font-extrabold uppercase tracking-wide transition hover:text-[#f5b51b] " + (active ? "text-[#f5b51b]" : "text-white/80")}>{item.label}</Link>;
          })}
        </nav>
        <div className="flex items-center gap-1 sm:gap-2">
          <CommandSearch />
          <ThemeToggle />
          <Link href="/signin/" className="hidden rounded-full bg-[#f5b51b] px-4 py-2.5 text-xs font-extrabold uppercase text-[#101828] hover:bg-white sm:inline-flex">Sign up</Link>
          <Link href="/login/" className="hidden rounded-full border border-white/30 px-4 py-2.5 text-xs font-extrabold uppercase text-white hover:bg-white/10 sm:inline-flex">Login</Link>
          <MobileDrawer />
        </div>
      </div>
    </header>
  );
}
