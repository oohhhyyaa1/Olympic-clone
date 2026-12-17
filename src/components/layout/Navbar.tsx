"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {navigation} from "@/data/navigation";
import {ThemeToggle} from "./ThemeToggle";
import {CommandSearch} from "./CommandSearch";
import {MobileDrawer} from "./MobileDrawer";
import {SafeImage} from "@/components/ui/SafeImage";
import {motion} from "motion/react";
export function Navbar(){
 const pathname=usePathname()||"/";
 const currentPath=pathname.replace(/\/+$/,"")||"/";
 return <header className="sticky top-0 z-50 border-b border-white/10 bg-charcoal text-white shadow-lg shadow-black/10"><div className="shell flex min-h-[72px] items-center justify-between gap-3 py-2">
 <Link href="/" aria-label="Olympic Stories home" className="flex shrink-0 items-center"><SafeImage src={(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/images/olympic-rings.svg"} alt="Olympic rings" className="h-10 w-[76px] object-contain" style={{width:76}}/></Link>
 <nav aria-label="Main navigation" className="hidden items-center gap-0.5 lg:flex">{navigation.map(item=>{const target=item.href==="/"?"/":item.href.replace(/\/+$/,"");const active=currentPath===target;return <Link key={item.href} href={item.href} aria-current={active?"page":undefined} className={"relative min-h-11 rounded-full px-2.5 py-2 text-[10px] font-extrabold uppercase tracking-wide transition hover:text-[#d8ad4e] "+(active?"text-[#d8ad4e]":"text-white/80")}>{active&&<motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-white/10"/>}<span className="relative leading-7">{item.label}</span></Link>;})}</nav>
 <div className="flex items-center gap-1 sm:gap-2"><CommandSearch/><ThemeToggle/><MobileDrawer/></div>
 </div></header>;
}