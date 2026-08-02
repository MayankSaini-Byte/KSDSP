import dynamic from "next/dynamic";
import { EditorialHeading } from "@/components/primitives/EditorialHeading";
import { Marquee } from "@/components/primitives/Marquee";
import { Reveal } from "@/components/primitives/Reveal";
import { SectionLabel } from "@/components/primitives/SectionLabel";

// Code-split — this is well below the fold and has no bearing on LCP.
const WagonWheel = dynamic(
  () => import("@/components/sections/SportsAnalytics/WagonWheel").then((mod) => mod.WagonWheel),
  { loading: () => <div className="h-[340px] w-full max-w-[340px]" /> },
);

const TICKER_ITEMS = ["CRICKET", "DATA", "STRATEGY", "PATTERNS", "PERFORMANCE", "CURIOSITY"];

export function SportsAnalytics() {
  return (
    <section id="cricket" className="scroll-mt-24 bg-ink text-paper">
      <div className="mx-auto max-w-[1200px] px-6 py-24 md:px-16 md:py-32">
        <Reveal className="mb-16 max-w-2xl">
          <SectionLabel className="text-paper/50">Sports analytics</SectionLabel>
          <EditorialHeading className="text-paper">
            Data is fun.
            <br />
            <span className="text-pitch">Cricket makes it personal.</span>
          </EditorialHeading>
          <p className="mt-6 font-body text-lg leading-relaxed text-paper/70">
            Machine learning is my playground, and sports analytics is where I&apos;m headed to
            leave my mark — cricket is where a long-standing obsession and a data career finally
            start pointing the same direction.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <WagonWheel />
        </Reveal>
      </div>

      <div className="border-t border-paper/10 py-4 font-mono text-xs tracking-widest text-paper/50 uppercase">
        <Marquee items={TICKER_ITEMS} />
      </div>
    </section>
  );
}
