import { StatusBadge } from "@/components/primitives/StatusBadge";
import type { LabEntry } from "@/types/content";

export function ExperimentCard({ entry }: { entry: LabEntry }) {
  const content = (
    <>
      <div className="mb-3 flex items-center justify-between gap-2">
        <StatusBadge status={entry.status} />
        {entry.href ? (
          <span className="font-mono text-[10px] tracking-widest text-ink-muted uppercase opacity-0 transition-opacity group-hover:opacity-100">
            View source →
          </span>
        ) : null}
      </div>
      <h3 className="mb-2 font-display text-lg font-bold text-ink">{entry.title}</h3>
      <p className="font-body text-sm text-ink-muted">{entry.note}</p>
    </>
  );

  if (entry.href) {
    return (
      <a
        href={entry.href}
        target="_blank"
        rel="noopener noreferrer"
        className="group block rounded-2xl border border-ink/10 bg-paper p-6 transition-colors hover:border-ink/25"
      >
        {content}
      </a>
    );
  }

  return <div className="rounded-2xl border border-ink/10 bg-paper p-6">{content}</div>;
}
