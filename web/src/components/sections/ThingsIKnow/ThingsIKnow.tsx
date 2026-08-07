import { EditorialHeading } from "@/components/primitives/EditorialHeading";
import { InteractiveTag } from "@/components/primitives/InteractiveTag";
import { Reveal } from "@/components/primitives/Reveal";
import { SectionLabel } from "@/components/primitives/SectionLabel";
import { skills } from "@/content/skills";
import { cn } from "@/lib/cn";
import type { SkillBucket } from "@/types/content";

const BUCKETS: { key: SkillBucket; title: string; dot: string }[] = [
  { key: "comfortable", title: "I use these comfortably", dot: "bg-pitch" },
  { key: "built-with", title: "I've built with these", dot: "bg-data" },
  { key: "exploring", title: "Currently exploring", dot: "bg-energy" },
];

export function ThingsIKnow() {
  return (
    <section
      id="things-i-know"
      className="mx-auto max-w-[1200px] scroll-mt-24 px-6 py-24 md:px-16 md:py-32"
    >
      <Reveal className="mb-16 max-w-2xl">
        <SectionLabel>Things I know</SectionLabel>
        <EditorialHeading>Things I&apos;ve learned to make computers do.</EditorialHeading>
      </Reveal>

      <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
        {BUCKETS.map((bucket, i) => {
          const items = skills.filter((s) => s.bucket === bucket.key);
          return (
            <Reveal key={bucket.key} delay={i * 0.08}>
              <h3 className="mb-6 flex items-center gap-2 font-mono text-xs tracking-widest text-ink-muted uppercase">
                <span className={cn("h-2 w-2 shrink-0 rounded-full", bucket.dot)} />
                {bucket.title}
              </h3>
              {items.length > 0 ? (
                <div className="flex flex-wrap gap-3">
                  {items.map((s) => (
                    <InteractiveTag key={s.name} label={s.name} />
                  ))}
                </div>
              ) : (
                <p className="font-body text-sm text-ink-muted italic">
                  Nothing pinned here yet — check back soon.
                </p>
              )}
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
