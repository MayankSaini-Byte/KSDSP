import { EditorialHeading } from "@/components/primitives/EditorialHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { currentRole } from "@/content/experience";

const REFLECTIONS = [
  {
    label: "What I work on",
    body: "Data science curriculum and subject-matter depth for Scaler's learners.",
  },
  {
    label: "What I think about",
    body: "How to make a statistical or ML concept click for someone seeing it for the first time.",
  },
  {
    label: "What I'm learning because of the role",
    body: "That translating deep technical material into something someone can actually use is a different skill than knowing the material yourself.",
  },
] as const;

export function CurrentWork() {
  return (
    <section
      id="current-work"
      className="mx-auto max-w-[1200px] scroll-mt-24 px-6 py-24 md:px-16 md:py-32"
    >
      <Reveal>
        <p className="mb-4 flex items-center gap-2 font-mono text-xs tracking-widest text-pitch uppercase">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pitch opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-pitch" />
          </span>
          Currently
        </p>
        <EditorialHeading className="mb-4">
          {currentRole.title}
          <br />
          {currentRole.org}
        </EditorialHeading>
        <p className="mb-16 font-mono text-sm text-ink-muted">
          {currentRole.location} · {currentRole.start} — {currentRole.end}
        </p>
      </Reveal>

      <div className="grid grid-cols-1 gap-8 border-t border-ink/10 pt-12 md:grid-cols-3">
        {REFLECTIONS.map((item, i) => (
          <Reveal key={item.label} delay={i * 0.08}>
            <h3 className="mb-3 font-mono text-xs tracking-widest text-data uppercase">
              {item.label}
            </h3>
            <p className="font-body text-ink-muted">{item.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
