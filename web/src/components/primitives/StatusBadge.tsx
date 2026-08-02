import type { LabStatus } from "@/types/content";
import { cn } from "@/lib/cn";

const STYLES: Record<LabStatus, string> = {
  SHIPPED: "border-pitch/40 text-pitch bg-pitch/5",
  EXPERIMENT: "border-data/40 text-data bg-data/5",
  "BROKEN BUT INTERESTING": "border-energy/50 text-ink bg-energy/10",
  "WORKING ON IT": "border-ink/20 text-ink-muted",
  ARCHIVED: "border-ink/10 text-ink-muted/60",
};

export function StatusBadge({ status }: { status: LabStatus }) {
  return (
    <span
      className={cn(
        "rounded-full border px-3 py-1 font-mono text-[10px] tracking-widest uppercase",
        STYLES[status],
      )}
    >
      {status}
    </span>
  );
}
