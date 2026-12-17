import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { FourStageSection } from "@/components/sections/FourStageSection";
import { DomainsSection } from "@/components/sections/DomainsSection";
import { WhatWeDoSection } from "@/components/sections/WhatWeDoSection";
import { EventsSection } from "@/components/sections/EventsSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { JoinCTASection } from "@/components/sections/JoinCTASection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <FourStageSection />
      <DomainsSection />
      <WhatWeDoSection />
      <EventsSection />
      <TeamSection />
      <AchievementsSection />
      <JoinCTASection />
    </>
  );
}
