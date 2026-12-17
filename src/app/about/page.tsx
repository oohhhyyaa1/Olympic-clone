import type { Metadata } from "next";
import { ShieldCheck, Target, Users } from "lucide-react";
import { PageHero } from "@/components/motion/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { SafeImage } from "@/components/ui/SafeImage";
import { photos } from "@/data/photos";

export const metadata: Metadata = { title: "About" };

const values = [
  { icon: Target, title: "Excellence", text: "Giving your best and measuring progress against yourself as much as against others." },
  { icon: Users, title: "Friendship", text: "Sport builds connections across cultures, languages and generations." },
  { icon: ShieldCheck, title: "Respect", text: "Fair play, inclusion and respect for every person who takes part." },
];
const people = [
  { name: "Pierre de Coubertin", role: "Led the revival of the Games in 1896.", photo: photos.coubertin },
  { name: "Juan Antonio Samaranch", role: "IOC President, 1980 to 2001.", photo: photos.samaranch },
  { name: "Thomas Bach", role: "IOC President, 2013 to 2025.", photo: photos.bach },
  { name: "Kirsty Coventry", role: "Olympic swimming champion and IOC President since 2025.", photo: photos.coventry },
];

export default function AboutPage() {
  return (
    <>
      <PageHero title="Sport has the power to bring us together." text="An independent fan project that tells the story of the Olympic Games through its athletes, cities and turning points." photo={photos.cauldron} />
      <section className="section-pad shell">
        <h2 className="display mt-3 text-5xl">The Olympic values.</h2>
        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.1}>
              <article className="h-full rounded-3xl border border-border bg-card p-8"><v.icon size={30} className="text-cobalt" /><h3 className="display mt-7 text-3xl">{v.title}</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">{v.text}</p></article>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="section-pad bg-muted/60">
        <div className="shell">
          <h2 className="display mt-3 text-5xl">People who shaped it.</h2>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {people.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.08}>
                <article className="group h-full overflow-hidden rounded-3xl border border-border bg-card">
                  <div className="overflow-hidden"><SafeImage src={p.photo.src} alt={p.name} className="h-72 w-full object-cover object-top transition duration-700 group-hover:scale-110" loading="lazy" /></div>
                  <div className="p-6"><h3 className="display text-2xl">{p.name}</h3><p className="mt-2 text-sm text-muted-foreground">{p.role}</p></div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
