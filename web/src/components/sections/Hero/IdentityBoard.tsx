"use client";

import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useSpring,
  type MotionValue,
} from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/useReducedMotion";

const TILES = [
  { label: "SCALER", top: 10, left: 60, accent: "border-data/40 text-data" },
  { label: "IIT MADRAS", top: 6, left: 14, accent: "border-ink/20 text-ink" },
  { label: "DATA", top: 36, left: 4, accent: "border-data/40 text-data" },
  { label: "ML", top: 58, left: 24, accent: "border-ink/20 text-ink" },
  { label: "CRICKET", top: 74, left: 52, accent: "border-pitch/40 text-pitch" },
  { label: "TEACHING", top: 40, left: 78, accent: "border-energy/50 text-ink" },
  { label: "ANALYTICS", top: 82, left: 16, accent: "border-data/40 text-data" },
] as const;

const REPEL_RADIUS = 120;
const REPEL_STRENGTH = 60;

function Tile({
  tile,
  containerRef,
  mouse,
  reducedMotion,
}: {
  tile: (typeof TILES)[number];
  containerRef: React.RefObject<HTMLDivElement | null>;
  mouse: { x: MotionValue<number>; y: MotionValue<number>; active: MotionValue<number> };
  reducedMotion: boolean;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 14 });
  const springY = useSpring(y, { stiffness: 150, damping: 14 });

  const recompute = () => {
    if (reducedMotion || !containerRef.current || mouse.active.get() === 0) {
      x.set(0);
      y.set(0);
      return;
    }
    const rect = containerRef.current.getBoundingClientRect();
    const tileCx = (tile.left / 100) * rect.width;
    const tileCy = (tile.top / 100) * rect.height;
    const dx = tileCx - mouse.x.get();
    const dy = tileCy - mouse.y.get();
    const dist = Math.hypot(dx, dy) || 1;
    if (dist < REPEL_RADIUS) {
      const force = (1 - dist / REPEL_RADIUS) * REPEL_STRENGTH;
      x.set((dx / dist) * force);
      y.set((dy / dist) * force);
    } else {
      x.set(0);
      y.set(0);
    }
  };

  useMotionValueEvent(mouse.x, "change", recompute);
  useMotionValueEvent(mouse.y, "change", recompute);

  return (
    <motion.div
      drag
      dragConstraints={containerRef}
      dragElastic={0.35}
      dragMomentum={false}
      whileDrag={{ scale: 1.08, cursor: "grabbing" }}
      style={{ x: springX, y: springY, top: `${tile.top}%`, left: `${tile.left}%` }}
      className={cn(
        "absolute cursor-grab touch-none rounded-full border bg-paper px-4 py-2 font-mono text-xs font-bold tracking-widest whitespace-nowrap uppercase shadow-sm select-none",
        tile.accent,
      )}
    >
      {tile.label}
    </motion.div>
  );
}

export function IdentityBoard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const active = useMotionValue(0);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
    active.set(1);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => active.set(0)}
      className="relative h-[320px] w-full md:h-[420px]"
      aria-hidden="true"
    >
      {TILES.map((tile) => (
        <Tile
          key={tile.label}
          tile={tile}
          containerRef={containerRef}
          mouse={{ x: mouseX, y: mouseY, active }}
          reducedMotion={reducedMotion}
        />
      ))}
    </div>
  );
}
