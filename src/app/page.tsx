import { HeroSection } from "@/components/sections/HeroSection";
import { HostRoute } from "@/components/sections/HostRoute";
import { AthleteIndex } from "@/components/sections/AthleteIndex";
import { StoryStack } from "@/components/sections/StoryStack";
import { SprintGame } from "@/components/sections/SprintGame";
import { Countdown } from "@/components/motion/Countdown";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HostRoute />
      <AthleteIndex />
      <SprintGame />
      <StoryStack />
      <section className="section-pad bg-[#f4efe4] text-charcoal">
        <div className="shell">
          <h2 className="display text-[clamp(2.5rem,8vw,7rem)] leading-[.9]">Los Angeles is coming</h2>
          <p className="mb-8 mt-4 max-w-md text-lg">Time left until the opening ceremony on 14 July 2028.</p>
          <div className="bg-charcoal p-3 text-white sm:p-5"><Countdown /></div>
        </div>
      </section>
    </>
  );
}
