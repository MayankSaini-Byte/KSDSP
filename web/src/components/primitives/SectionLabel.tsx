import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** The rule + ball reads as a delivery running in to the label. */
export function SectionLabel({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "mb-4 flex items-center gap-2.5 font-mono text-xs tracking-widest text-ink-muted uppercase",
        className,
      )}
    >
      <span className="h-px w-8 bg-gradient-to-r from-data/20 to-data" />
      <span className="h-2 w-2 shrink-0 rounded-full bg-ball" />
      {children}
    </p>
  );
}
