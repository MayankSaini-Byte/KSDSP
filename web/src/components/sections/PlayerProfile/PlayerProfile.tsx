import { EditorialHeading } from "@/components/primitives/EditorialHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { SectionLabel } from "@/components/primitives/SectionLabel";

const FRAGMENTS = [
  {
    n: "01",
    title: "Curious by default",
    body: "I like knowing why something works, not merely that it works.",
  },
  {
    n: "02",
    title: "Cricket occupies unreasonable amounts of brain space",
    body: "Sports analytics is where a long-standing obsession and my work with data start colliding.",
  },
  {
    n: "03",
    title: "I teach",
    body: "As a Teaching Assistant at IIT Madras, I've cared almost as much about explaining an idea clearly as discovering it.",
  },
  {
    n: "04",
    title: "I build things",
    body: "Models, dashboards, and the occasional PostgreSQL query at inconvenient hours.",
  },
  {
    n: "05",
    title: "Still exploring",
    body: "I'm ambitious about where data and sports analytics can take me — I'm just not pretending the story's finished.",
  },
] as const;

export function PlayerProfile() {
  return (
    <section
      id="profile"
      className="mx-auto max-w-[1200px] scroll-mt-24 px-6 py-24 md:px-16 md:py-32"
    >
      <Reveal className="mb-16 max-w-2xl">
        <SectionLabel>Player profile</SectionLabel>
        <EditorialHeading>So, who is this guy?</EditorialHeading>
      </Reveal>

      <div className="grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
        {FRAGMENTS.map((fragment, i) => (
          <Reveal key={fragment.n} delay={i * 0.08} className="flex gap-6">
            <span className="font-mono text-2xl font-light text-data/50">{fragment.n}</span>
            <div>
              <h3 className="mb-2 font-display text-xl font-bold text-ink">{fragment.title}</h3>
              <p className="max-w-md font-body text-ink-muted">{fragment.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
