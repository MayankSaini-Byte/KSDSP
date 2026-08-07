"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

const ACCENTS = [
  "hover:border-data/50 hover:bg-sky",
  "hover:border-ball/50 hover:bg-blush",
  "hover:border-pitch/50 hover:bg-pitch/10",
  "hover:border-energy hover:bg-energy/25",
] as const;

/**
 * Deterministic accent from the label, so a tag keeps the same colour between
 * server render and hydration (and between visits) while the wall of tags as a
 * whole still reads as varied rather than uniform.
 */
function accentFor(label: string) {
  let hash = 0;
  for (let i = 0; i < label.length; i++) hash = (hash * 31 + label.charCodeAt(i)) >>> 0;
  return ACCENTS[hash % ACCENTS.length];
}

export function InteractiveTag({ label, className }: { label: string; className?: string }) {
  return (
    <motion.span
      whileHover={{ scale: 1.08, rotate: -2 }}
      transition={{ type: "spring", stiffness: 300, damping: 12 }}
      className={cn(
        "inline-flex cursor-default rounded-full border border-ink/15 bg-paper px-4 py-2 font-mono text-xs tracking-wide text-ink uppercase transition-colors",
        accentFor(label),
        className,
      )}
    >
      {label}
    </motion.span>
  );
}
