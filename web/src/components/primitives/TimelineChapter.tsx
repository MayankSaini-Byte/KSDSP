import type { Role } from "@/types/content";
import { cn } from "@/lib/cn";

export function TimelineChapter({
  role,
  innings,
  className,
}: {
  role: Role;
  innings: string;
  className?: string;
}) {
  return (
    <div className={cn("relative pl-10 md:pl-16", className)}>
      <span className="absolute top-1.5 left-5 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-data bg-paper md:left-8" />
      <p className="mb-2 font-mono text-xs tracking-widest text-data uppercase">
        {innings} · {role.start} — {role.end}
      </p>
      <h3 className="mb-1 font-display text-2xl font-bold text-ink">{role.title}</h3>
      <p className="mb-3 font-mono text-sm tracking-wide text-ink-muted uppercase">{role.org}</p>
      <p className="mb-4 max-w-xl font-body text-ink-muted">{role.summary}</p>
      <div className="flex flex-wrap gap-2">
        {role.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-ink/10 px-3 py-1 font-mono text-[11px] tracking-wide text-ink-muted uppercase"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
