"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

export function InteractiveTag({ label, className }: { label: string; className?: string }) {
  return (
    <motion.span
      whileHover={{ scale: 1.06, rotate: -1.5 }}
      transition={{ type: "spring", stiffness: 300, damping: 15 }}
      className={cn(
        "inline-flex cursor-default rounded-full border border-ink/15 bg-paper px-4 py-2 font-mono text-xs tracking-wide text-ink uppercase",
        className,
      )}
    >
      {label}
    </motion.span>
  );
}
