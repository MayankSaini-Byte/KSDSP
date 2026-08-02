import { site } from "@/content/site";

export function AvailabilityIndicator({ compact = false }: { compact?: boolean }) {
  if (!site.availableForOutreach) return null;

  return (
    <span className="hidden items-center gap-2 font-mono text-[11px] tracking-wide text-ink-muted md:inline-flex">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pitch opacity-60 motion-reduce:animate-none" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-pitch" />
      </span>
      {!compact && <span className="uppercase">{site.availabilityLabel}</span>}
    </span>
  );
}
