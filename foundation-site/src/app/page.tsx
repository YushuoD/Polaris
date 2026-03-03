"use client";

import { HeroBanner } from "@/components/HeroBanner";
import { InteractiveMap } from "@/components/InteractiveMap";
import { MissionSection } from "@/components/MissionSection";
import { DonateSection } from "@/components/DonateSection";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <InteractiveMap />
      <MissionSection />
      <DonateSection />
    </>
  );
}
