import type { CaseStory, Role } from "@/types/content";
import { cn } from "@/lib/cn";

const CONTENT_TYPE_LABEL: Record<CaseStory["contentType"], string> = {
  PRODUCTION: "Production",
  ACADEMIC: "Academic",
  PERSONAL: "Personal",
  EXPERIMENT: "Experiment",
};

function Meta({ role, caseStory }: { role: Role; caseStory: CaseStory }) {
  return (
    <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-widest uppercase">
      <span className="rounded-full border border-current/30 px-3 py-1">
        {CONTENT_TYPE_LABEL[caseStory.contentType]}
      </span>
      <span className="opacity-60">
        {role.start} — {role.end}
      </span>
    </div>
  );
}

function TagRow({ tags, className }: { tags: string[]; className?: string }) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded-full border border-current/20 px-3 py-1 font-mono text-[11px] tracking-wide uppercase"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

export function ProjectStory({ caseStory, role }: { caseStory: CaseStory; role: Role }) {
  if (caseStory.size === "flagship") {
    return (
      <article className="rounded-3xl bg-ink px-8 py-12 text-paper md:px-16 md:py-20">
        <div className="mb-8 text-paper/60">
          <Meta role={role} caseStory={caseStory} />
        </div>
        <p className="mb-3 font-mono text-xs tracking-widest text-data/80 uppercase">
          {role.org}
        </p>
        <h3 className="mb-10 max-w-3xl font-display text-3xl leading-tight font-bold uppercase md:text-5xl">
          {caseStory.question}
        </h3>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          <div>
            <h4 className="mb-2 font-mono text-xs tracking-widest text-paper/50 uppercase">
              Approach
            </h4>
            <p className="font-body text-paper/85">{caseStory.approach}</p>
          </div>
          <div>
            <h4 className="mb-2 font-mono text-xs tracking-widest text-paper/50 uppercase">
              Outcome
            </h4>
            <p className="font-body text-paper/85">{caseStory.outcome}</p>
          </div>
        </div>
        <TagRow tags={caseStory.tags} className="mt-10 text-paper/70" />
      </article>
    );
  }

  return (
    <article className="flex h-full flex-col rounded-2xl border border-ink/10 bg-paper p-8">
      <div className="mb-6 text-ink-muted">
        <Meta role={role} caseStory={caseStory} />
      </div>
      <p className="mb-2 font-mono text-xs tracking-widest text-data uppercase">{role.org}</p>
      <h3 className="mb-6 font-display text-xl leading-snug font-bold text-ink">
        {caseStory.question}
      </h3>
      <p className="mb-4 flex-grow font-body text-sm text-ink-muted">{caseStory.approach}</p>
      <p className="mb-6 font-body text-sm font-medium text-ink">{caseStory.outcome}</p>
      <TagRow tags={caseStory.tags} className="text-ink-muted" />
    </article>
  );
}
