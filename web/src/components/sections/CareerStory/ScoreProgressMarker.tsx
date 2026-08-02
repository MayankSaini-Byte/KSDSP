"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

export function ScoreProgressMarker({
  containerRef,
}: {
  containerRef: React.RefObject<HTMLElement | null>;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });
  const top = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div
      ref={trackRef}
      aria-hidden="true"
      className="absolute top-0 bottom-0 left-8 hidden w-[2px] -translate-x-1/2 bg-ink/10 md:block"
    >
      {!reducedMotion && (
        <motion.div
          style={{ top }}
          className="absolute left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-data"
        />
      )}
    </div>
  );
}
