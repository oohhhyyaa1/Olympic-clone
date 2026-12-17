"use client";
import {PageHero} from "@/components/motion/PageHero";import {photos} from "@/data/photos";
import {useMemo,useState} from "react";
import {AnimatePresence,motion} from "motion/react";
import {Search,Medal} from "lucide-react";
import {athletes,type Athlete} from "@/data/athletes";
import {Input} from "@/components/ui/input";
import {Badge} from "@/components/ui/badge";
import {Dialog,DialogContent,DialogTitle} from "@/components/ui/dialog";
import {SelectField} from "@/components/ui/select";
import {SafeImage} from "@/components/ui/SafeImage";

export default function AthletesPage(){
 const [query,setQuery]=useState("");
 const [sport,setSport]=useState("All sports");
 const [country,setCountry]=useState("All countries");
 const [medal,setMedal]=useState("All medals");
 const [active,setActive]=useState<Athlete|null>(null);
 const sports=["All sports",...Array.from(new Set(athletes.map(a=>a.sport)))];
 const countries=["All countries",...Array.from(new Set(athletes.map(a=>a.country)))];
 const filtered=useMemo(()=>athletes.filter(a=>{
  const matchesQuery=(a.name+" "+a.sport+" "+a.country).toLowerCase().includes(query.toLowerCase());
  const matchesSport=sport==="All sports"||a.sport===sport;
  const matchesCountry=country==="All countries"||a.country===country;
  const matchesMedal=medal==="All medals"||a.medals[medal.toLowerCase() as keyof Athlete["medals"]]>0;
  return matchesQuery&&matchesSport&&matchesCountry&&matchesMedal;
 }).sort((a,b)=>b.medals.gold-a.medals.gold),[query,sport,country,medal]);
 return <>
  <PageHero title="Meet the athletes." text="Twelve champions from summer and winter sport, past and present." photo={photos.steeplechase}/>
  <section className="section-pad shell">
   <div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><h2 className="display mt-3 text-4xl sm:text-5xl">Find your inspiration.</h2></div><p className="text-sm text-muted-foreground">{filtered.length} athletes</p></div>
   <div className="grid grid-cols-1 gap-3 rounded-3xl border border-border bg-card p-4 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
    <div className="relative"><Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"/><Input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search athletes..." className="pl-11"/></div>
    <SelectField label="Filter by sport" value={sport} onValueChange={setSport} options={sports}/>
    <SelectField label="Filter by country" value={country} onValueChange={setCountry} options={countries}/>
    <SelectField label="Filter by medal" value={medal} onValueChange={setMedal} options={["All medals","Gold","Silver","Bronze"]}/>
   </div>
   <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
    <AnimatePresence mode="popLayout">{filtered.map(a=><motion.button layout initial={{opacity:0,scale:.9}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:.9}} whileHover={{y:-8}} id={a.slug} key={a.id} onClick={()=>setActive(a)} className="group overflow-hidden rounded-3xl border border-border bg-card text-left transition-shadow hover:shadow-xl"><div className="aspect-[3/4] overflow-hidden bg-muted"><SafeImage src={a.image} alt={a.name} className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"/></div><div className="p-5"><p className="text-[10px] font-extrabold uppercase tracking-widest text-cobalt">{a.country} · {a.sport}</p><h3 className="display mt-2 text-3xl">{a.name}</h3><div className="mt-4 flex flex-wrap gap-2 text-xs font-bold"><span className="rounded-full bg-primary/15 px-2.5 py-1">G {a.medals.gold}</span><span className="rounded-full bg-muted px-2.5 py-1">S {a.medals.silver}</span><span className="rounded-full bg-orange-700/10 px-2.5 py-1">B {a.medals.bronze}</span></div></div></motion.button>)}</AnimatePresence>
   </div>
   {!filtered.length&&<p className="py-16 text-center text-sm text-muted-foreground">No athletes match these filters.</p>}
  </section>
  <Dialog open={!!active} onOpenChange={v=>!v&&setActive(null)}>{active&&<DialogContent><div className="grid gap-6 sm:grid-cols-[.8fr_1.2fr]"><SafeImage src={active.image} alt={active.name} className="h-64 w-full rounded-2xl object-cover object-top sm:h-full"/><div><DialogTitle className="sr-only">{active.name}</DialogTitle><p className="eyebrow">{active.country} · {active.sport}</p><h2 className="display mt-3 text-4xl">{active.name}</h2><p className="mt-4 text-sm leading-7 text-muted-foreground">{active.bio}</p><h3 className="mt-6 flex items-center gap-2 text-sm font-extrabold"><Medal size={17}/> Olympic medals</h3><div className="mt-3 flex flex-wrap gap-2 text-xs font-bold"><Badge>Gold · {active.medals.gold}</Badge><Badge>Silver · {active.medals.silver}</Badge><Badge>Bronze · {active.medals.bronze}</Badge></div></div></div></DialogContent>}</Dialog>
 </>;
}