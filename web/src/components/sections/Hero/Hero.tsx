import dynamic from "next/dynamic";
import { EditorialHeading } from "@/components/primitives/EditorialHeading";
import { SectionLabel } from "@/components/primitives/SectionLabel";
import { RotatingWord } from "@/components/sections/Hero/RotatingWord";
import { site } from "@/content/site";

// Code-split out of the critical bundle — it's a decorative, interactive
// widget with no bearing on the Hero's LCP text, so it shouldn't compete for
// hydration time with it.
const IdentityBoard = dynamic(
  () => import("@/components/sections/Hero/IdentityBoard").then((mod) => mod.IdentityBoard),
  { loading: () => <div className="h-[320px] w-full md:h-[420px]" /> },
);

export function Hero() {
  return (
    <section
      id="hero"
      className="mx-auto flex min-h-[90vh] max-w-[1200px] scroll-mt-24 flex-col justify-center px-6 pt-28 pb-16 md:px-16"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-8">
        <div>
          <SectionLabel>Authored by Kshitij Maheshwari</SectionLabel>
          <EditorialHeading as="h1" variant="hero" className="mb-6">
            I turn curiosity
            <br />
            into data stories.
          </EditorialHeading>
          <p className="mb-4 max-w-lg font-body text-lg leading-relaxed text-ink-muted">
            Data Scientist. Teaching Assistant. Cricket obsessive. Currently figuring out how far
            numbers can take me.
          </p>
          <p className="mb-8 font-mono text-sm tracking-widest text-ink uppercase">
            Right now: <RotatingWord words={site.rotatingWords} />
          </p>
          <a
            href="#work"
            className="inline-flex items-center gap-3 rounded-full bg-ink px-8 py-3 font-mono text-sm tracking-widest text-paper uppercase transition-colors hover:bg-data"
          >
            See what I&apos;ve been building
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <IdentityBoard />
      </div>
    </section>
  );
}
