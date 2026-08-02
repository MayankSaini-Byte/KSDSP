import { cn } from "@/lib/cn";

export function Marquee({ items, className }: { items: string[]; className?: string }) {
  return (
    <div className={cn("relative w-full overflow-hidden", className)} aria-hidden="true">
      <div className="flex w-max animate-[marquee_24s_linear_infinite] motion-reduce:animate-none">
        {[0, 1].map((set) => (
          <div key={set} className="flex gap-10 pr-10">
            {items.map((item, i) => (
              <span key={i}>{item}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
