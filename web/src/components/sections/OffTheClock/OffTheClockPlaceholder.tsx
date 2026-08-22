import { EditorialHeading } from "@/components/primitives/EditorialHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { SectionLabel } from "@/components/primitives/SectionLabel";
import { ScrapbookMarquee } from "@/components/sections/OffTheClock/ScrapbookMarquee";

export function OffTheClockPlaceholder() {
  return (
    <section
      id="off-the-clock"
      className="mx-auto max-w-[1200px] scroll-mt-24 px-6 py-24 md:px-16 md:py-32"
    >
      <Reveal className="mb-16 max-w-2xl">
        <SectionLabel>Off the clock</SectionLabel>
        <EditorialHeading>The scrapbook part.</EditorialHeading>
        <p className="mt-6 font-body text-lg leading-relaxed text-ink-muted">
          Cricket, whatever else I&apos;m playing, travel, and things currently being learned —
          less organized than the rest of this page, on purpose.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <ScrapbookMarquee />
      </Reveal>
    </section>
  );
}
