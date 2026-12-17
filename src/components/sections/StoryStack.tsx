"use client";

import Link from "next/link";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { SafeImage } from "@/components/ui/SafeImage";
import { news, type NewsArticle } from "@/data/news";

const fields = ["bg-[#1a1b22] text-[#f4efe4]", "bg-primary text-charcoal", "bg-emerald text-charcoal", "bg-crimson text-charcoal"];

function Card({ story, index, total, progress }: { story: NewsArticle; index: number; total: number; progress: MotionValue<number> }) {
  const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - index - 1) * 0.05]);
  return (
    <div className="sticky flex h-svh items-center" style={{ top: index * 18 }}>
      <motion.article style={{ scale }} className={"shell grid origin-top overflow-hidden shadow-2xl md:h-[68svh] md:grid-cols-2 " + fields[index % fields.length]}>
        <SafeImage src={story.image} alt="" loading="lazy" className="h-[34svh] w-full object-cover object-top md:h-full" />
        <div className="flex flex-col justify-end p-6 sm:p-10">
          <p className="text-sm font-bold">{story.date}</p>
          <h3 className="display mt-3 text-[clamp(2rem,4.5vw,4rem)] leading-[.95]">{story.title}</h3>
          <p className="mt-4 max-w-md leading-7">{story.excerpt}</p>
          <Button asChild className="mt-6 self-start bg-charcoal text-white hover:bg-white hover:text-charcoal"><Link href={"/news/#" + story.slug}>Read the story</Link></Button>
        </div>
      </motion.article>
    </div>
  );
}

export function StoryStack() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const stories = news.slice(0, 4);
  return (
    <section ref={ref} className="relative">
      {stories.map((story, i) => <Card key={story.id} story={story} index={i} total={stories.length} progress={scrollYProgress} />)}
    </section>
  );
}
