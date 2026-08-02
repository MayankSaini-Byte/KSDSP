import { StatusBadge } from "@/components/primitives/StatusBadge";
import type { LabEntry } from "@/types/content";

export function ExperimentCard({ entry }: { entry: LabEntry }) {
  return (
    <div className="rounded-2xl border border-ink/10 bg-paper p-6">
      <div className="mb-3">
        <StatusBadge status={entry.status} />
      </div>
      <h3 className="mb-2 font-display text-lg font-bold text-ink">{entry.title}</h3>
      <p className="font-body text-sm text-ink-muted">{entry.note}</p>
    </div>
  );
}
