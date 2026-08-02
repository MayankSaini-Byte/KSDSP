"use client";

import { useRef } from "react";
import { EditorialHeading } from "@/components/primitives/EditorialHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { SectionLabel } from "@/components/primitives/SectionLabel";
import { TimelineChapter } from "@/components/primitives/TimelineChapter";
import { ScoreProgressMarker } from "@/components/sections/CareerStory/ScoreProgressMarker";
import { experience } from "@/content/experience";

const INNINGS_LABELS: Record<string, string> = {
  "credence-hardware": "Opening innings",
  "school-erp": "Building innings",
  zidio: "Quick innings",
  "iitm-ta": "Teaching innings",
  scaler: "Current innings",
};

export function CareerStory() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="story"
      className="mx-auto max-w-[1200px] scroll-mt-24 px-6 py-24 md:px-16 md:py-32"
    >
      <Reveal className="mb-16 max-w-2xl">
        <SectionLabel>Career story</SectionLabel>
        <EditorialHeading>The story so far.</EditorialHeading>
      </Reveal>

      <div ref={containerRef} className="relative">
        <ScoreProgressMarker containerRef={containerRef} />
        <div className="space-y-16">
          {experience.map((role, i) => (
            <Reveal key={role.id} delay={i * 0.05}>
              <TimelineChapter role={role} innings={INNINGS_LABELS[role.id] ?? "Innings"} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
