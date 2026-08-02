import { EditorialHeading } from "@/components/primitives/EditorialHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { SectionLabel } from "@/components/primitives/SectionLabel";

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

      <Reveal delay={0.1} className="flex justify-center">
        <div className="relative w-full max-w-md -rotate-2 rounded-lg border border-dashed border-ink/20 bg-cream p-10 text-center shadow-sm">
          <span
            aria-hidden="true"
            className="absolute -top-3 left-1/2 h-6 w-16 -translate-x-1/2 rotate-3 bg-energy/30"
          />
          <p className="mb-2 font-mono text-xs tracking-widest text-ink-muted uppercase">
            Still blank
          </p>
          <p className="font-body text-ink-muted">
            No photos or stories pinned here yet — this page isn&apos;t going to fake a life
            outside of work. Check back once there&apos;s something real to pin.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
