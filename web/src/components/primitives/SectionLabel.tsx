import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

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
        "mb-4 flex items-center gap-3 font-mono text-xs tracking-widest text-ink-muted uppercase",
        className,
      )}
    >
      <span className="h-px w-8 bg-data" />
      {children}
    </p>
  );
}
