import type { Metadata } from "next";
import { photos } from "@/data/photos";
import { SafeImage } from "@/components/ui/SafeImage";

export const metadata: Metadata = { title: "Photo credits" };

export default function CreditsPage() {
  return (
    <section className="section-pad shell">
      
      <h1 className="display mt-3 text-5xl">Photo credits.</h1>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">Some photos are cropped by the page layout. Each link shows the original file and its licence terms.</p>
      <ul className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {Object.values(photos).map((p) => (
          <li key={p.page} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3 text-xs">
            <SafeImage src={p.src} alt="" loading="lazy" className="size-16 shrink-0 rounded-xl object-cover" style={{ width: "4rem" }} />
            <a href={p.page} target="_blank" rel="noreferrer" className="min-w-0 break-words hover:text-cobalt">{p.credit}<span className="block text-muted-foreground">{p.license}</span></a>
          </li>
        ))}
      </ul>
    </section>
  );
}
