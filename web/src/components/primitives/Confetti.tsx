"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const COLORS = [
  "var(--color-ball)",
  "var(--color-energy)",
  "var(--color-data)",
  "var(--color-pitch)",
  "var(--color-sunset)",
];

type Piece = {
  x: number;
  y: number;
  rotate: number;
  color: string;
  w: number;
  h: number;
  delay: number;
  duration: number;
};

/**
 * A one-shot burst of paper from the centre of its positioned parent.
 * Particles are generated once, on mount, so the burst is stable across
 * re-renders; unmount it (via AnimatePresence or a flag) to reset.
 */
export function Confetti({ count = 44 }: { count?: number }) {
  const [pieces] = useState<Piece[]>(() =>
    Array.from({ length: count }, () => {
      const angle = Math.random() * Math.PI * 2;
      const distance = 120 + Math.random() * 260;
      return {
        x: Math.cos(angle) * distance,
        // Bias downward a touch so it falls like confetti rather than hanging.
        y: Math.sin(angle) * distance + 120 + Math.random() * 80,
        rotate: (Math.random() - 0.5) * 900,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        w: 5 + Math.random() * 6,
        h: 9 + Math.random() * 10,
        delay: Math.random() * 0.18,
        duration: 1.1 + Math.random() * 0.9,
      };
    }),
  );

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-visible">
      {pieces.map((piece, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }}
          animate={{ opacity: [1, 1, 0], x: piece.x, y: piece.y, rotate: piece.rotate, scale: 0.8 }}
          transition={{ duration: piece.duration, delay: piece.delay, ease: [0.15, 0.6, 0.4, 1] }}
          style={{
            width: piece.w,
            height: piece.h,
            backgroundColor: piece.color,
            borderRadius: 1.5,
          }}
          className="absolute top-1/2 left-1/2 block"
        />
      ))}
    </div>
  );
}
