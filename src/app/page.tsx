import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HeroSection } from "@/components/sections/HeroSection";
import { BentoGames } from "@/components/sections/BentoGames";
import { AthleteCarousel } from "@/components/sections/AthleteCarousel";
import { news } from "@/data/news";
import { Badge } from "@/components/ui/badge";
import { SafeImage } from "@/components/ui/SafeImage";

const discoveryCards = [
  { title: "About Us", copy: "The mission, values and people behind the Olympic movement.", href: "/about/", image: "https://upload.wikimedia.org/wikipedia/commons/a/a7/Olympic_flag.svg", alt: "Olympic flag with the five rings" },
  { title: "Games", copy: "Explore host cities, iconic editions and unforgettable events.", href: "/games/", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=85", alt: "Paris skyline and Eiffel Tower" },
  { title: "Athletes", copy: "Meet the competitors who push the limits of human potential.", href: "/athletes/", image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1000&q=85", alt: "Armand Duplantis clearing the pole vault bar at Athletissima 2026" },
  { title: "Contact Us", copy: "Questions, ideas or feedback? Get in touch with the project.", href: "/contact/", image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1000&q=85", alt: "Milan city decorated for the Milano Cortina 2026 Winter Olympics" },
  { title: "History", copy: "Discover the milestones that shaped more than a century of sport.", href: "/history/", image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1000&q=85", alt: "Historic architecture in Athens" },
  { title: "News & Stories", copy: "Read athlete journeys, sporting insight and Olympic heritage.", href: "/news/", image: "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1000&q=85", alt: "Fans celebrating at a sporting event" },
];

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <section id="discover" className="section-pad shell">
        <div className="mb-9 text-center">
          <p className="eyebrow">Discover the movement</p>
          <h2 className="display mt-3 text-5xl sm:text-6xl">Explore every <span className="text-cobalt">angle.</span></h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {discoveryCards.map((item) => (
            <Link key={item.title} href={item.href} className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="h-52 overflow-hidden bg-muted p-0">
                <SafeImage src={item.image} alt={item.alt} className={"h-full w-full transition duration-700 group-hover:scale-105 " + (item.title === "About Us" ? "object-contain bg-[#f3f5f7] p-8" : "object-cover")} loading="lazy" />
              </div>
              <div className="p-5">
                <p className="display text-2xl">{item.title}</p>
                <p className="mt-2 min-h-12 text-sm leading-6 text-muted-foreground">{item.copy}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-xs font-extrabold text-cobalt">Explore <ArrowUpRight size={14} /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <BentoGames />
      <AthleteCarousel />
      <section className="section-pad shell">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div><p className="eyebrow">Latest stories</p><h2 className="display mt-3 text-5xl sm:text-6xl">Beyond the <span className="text-cobalt">scoreboard.</span></h2></div>
          <Link href="/news/" className="inline-flex items-center gap-2 text-sm font-bold">All stories <ArrowUpRight size={16} /></Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {news.map((story) => (
            <article key={story.id} className="group overflow-hidden rounded-3xl border border-border bg-card">
              <div className="overflow-hidden"><SafeImage src={story.image} alt={story.title} className="h-56 w-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" /></div>
              <div className="p-6"><Badge>{story.category}</Badge><h3 className="mt-4 text-xl font-extrabold">{story.title}</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">{story.excerpt}</p><Link href="/news/" className="mt-5 inline-flex items-center gap-2 text-sm font-bold hover:text-cobalt">Read story <ArrowUpRight size={15} /></Link></div>
            </article>
          ))}
        </div>
      </section>
      <section className="relative isolate overflow-hidden bg-[#0b1728] py-16 text-white sm:py-24">
        <div className="absolute inset-y-0 right-0 -z-10 w-full opacity-35 lg:w-1/2">
          <SafeImage src="https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=1600&q=85" alt="" className="h-full w-full object-cover" loading="lazy" />
        </div>
        <div className="shell grid gap-10 lg:grid-cols-2 lg:items-center">
          <div><p className="eyebrow text-primary">Make it yours</p><h2 className="display mt-3 max-w-xl text-5xl sm:text-6xl">Personalise your Olympic experience.</h2></div>
          <div className="grid gap-4 sm:grid-cols-3">
            <p className="rounded-2xl border border-white/15 bg-white/5 p-5 text-sm leading-6 backdrop-blur">Stay up to date on your favourite sports and athletes.</p>
            <p className="rounded-2xl border border-white/15 bg-white/5 p-5 text-sm leading-6 backdrop-blur">Discover original films and documentaries.</p>
            <p className="rounded-2xl border border-white/15 bg-white/5 p-5 text-sm leading-6 backdrop-blur">Get stories about athletes and sports in your inbox.</p>
          </div>
        </div>
      </section>
      <section className="shell py-16 sm:py-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-charcoal px-7 py-14 text-white sm:px-14 sm:py-20">
          <div className="absolute -right-20 -top-28 size-80 rounded-full border-[48px] border-white/5" />
          <p className="eyebrow text-primary">Your Olympic journey starts here</p>
          <h2 className="display mt-4 max-w-3xl text-5xl sm:text-7xl">Find the story that moves you.</h2>
          <div className="mt-8 flex flex-wrap gap-3"><Link href="/history/" className="rounded-full bg-primary px-6 py-3 text-sm font-extrabold text-charcoal">Explore the history</Link><Link href="/gallery/" className="rounded-full border border-white/30 px-6 py-3 text-sm font-bold">View the gallery</Link></div>
        </div>
      </section>
    </>
  );
}
