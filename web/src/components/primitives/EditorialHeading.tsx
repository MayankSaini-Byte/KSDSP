import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

const VARIANTS = {
  hero: "text-6xl md:text-8xl leading-[0.92] tracking-tight",
  section: "text-4xl md:text-6xl leading-[0.95] tracking-tight",
  stat: "text-3xl leading-none tracking-tight",
} as const;

export function EditorialHeading({
  as: Component = "h2",
  variant = "section",
  className,
  children,
}: {
  as?: ElementType;
  variant?: keyof typeof VARIANTS;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Component
      className={cn(
        "font-display font-bold text-ink uppercase",
        VARIANTS[variant],
        className,
      )}
    >
      {children}
    </Component>
  );
}
