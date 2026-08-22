import { EditorialHeading } from "@/components/primitives/EditorialHeading";
import { InteractiveTag } from "@/components/primitives/InteractiveTag";
import { Reveal } from "@/components/primitives/Reveal";
import { SectionLabel } from "@/components/primitives/SectionLabel";
import { skillCategories, workingTraits } from "@/content/skills";

export function ThingsIKnow() {
  return (
    <section
      id="things-i-know"
      className="mx-auto max-w-[1200px] scroll-mt-24 px-6 py-24 md:px-16 md:py-32"
    >
      <Reveal className="mb-16 max-w-2xl">
        <SectionLabel>What I bring</SectionLabel>
        <EditorialHeading>Things I&apos;ve learned to make computers do.</EditorialHeading>
      </Reveal>

      <div className="flex flex-col gap-12">
        {skillCategories.map((category, i) => (
          <Reveal
            key={category.title}
            delay={i * 0.05}
            className="border-t border-ink/10 pt-8"
          >
            <h3 className="font-mono text-xs tracking-widest text-pitch uppercase">
              {category.title}
            </h3>
            <p className="mt-2 mb-6 max-w-2xl font-body text-ink-muted italic">
              {category.tagline}
            </p>
            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill) => (
                <InteractiveTag key={skill} label={skill} />
              ))}
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-20 border-t border-ink/10 pt-12">
        <Reveal className="mb-10">
          <h3 className="font-mono text-xs tracking-widest text-data uppercase">How I work</h3>
        </Reveal>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
          {workingTraits.map((trait, i) => (
            <Reveal key={trait.label} delay={i * 0.06}>
              <h4 className="mb-2 font-display text-lg text-ink">{trait.label}</h4>
              <p className="font-body text-sm text-ink-muted">{trait.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
