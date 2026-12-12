"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {navigation} from "@/data/navigation";
import {ThemeToggle} from "./ThemeToggle";
import {CommandSearch} from "./CommandSearch";
import {MobileDrawer} from "./MobileDrawer";
import {SafeImage} from "@/components/ui/SafeImage";
export function Navbar(){
 const pathname=usePathname()||"/";
 const currentPath=pathname.replace(/\/+$/,"")||"/";
 return <header className="sticky top-0 z-50 border-b border-white/10 bg-[#091321] text-white shadow-lg shadow-black/10"><div className="shell flex min-h-[72px] items-center justify-between gap-3 py-2">
 <Link href="/" aria-label="Olympic Stories home" className="flex shrink-0 items-center"><SafeImage src="/Olympic-clone/images/olympic-rings.svg" alt="Olympic rings" className="h-10 w-[76px] object-contain"/></Link>
 <nav aria-label="Main navigation" className="hidden items-center gap-0.5 lg:flex">{navigation.map(item=>{const target=item.href==="/"?"/":item.href.replace(/\/+$/,"");const active=currentPath===target;return <Link key={item.href} href={item.href} aria-current={active?"page":undefined} className={"min-h-11 rounded-full px-2.5 py-2 text-[10px] font-extrabold uppercase tracking-wide transition hover:text-[#f5b51b] "+(active?"bg-white/10 text-[#f5b51b]":"text-white/80")}>{item.label}</Link>;})}</nav>
 <div className="flex items-center gap-1 sm:gap-2"><CommandSearch/><ThemeToggle/><Link href="/signin/" className="hidden min-h-11 items-center rounded-full bg-[#f5b51b] px-4 py-2.5 text-xs font-extrabold uppercase text-[#101828] hover:bg-white sm:inline-flex">Sign up</Link><Link href="/login/" className="hidden min-h-11 items-center rounded-full border border-white/30 px-4 py-2.5 text-xs font-extrabold uppercase text-white hover:bg-white/10 sm:inline-flex">Login</Link><MobileDrawer/></div>
 </div></header>;
}