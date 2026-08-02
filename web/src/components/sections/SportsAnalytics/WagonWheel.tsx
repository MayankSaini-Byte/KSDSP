"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { cricketShots } from "@/content/cricketDemoData";

const SIZE = 340;
const CENTER = SIZE / 2;
const RADIUS = SIZE / 2 - 20;

const RUN_STYLE: Record<number, { stroke: string; dot: string }> = {
  0: { stroke: "stroke-ink/15", dot: "bg-ink/30" },
  1: { stroke: "stroke-data/40", dot: "bg-data/70" },
  2: { stroke: "stroke-data/50", dot: "bg-data/80" },
  3: { stroke: "stroke-data/60", dot: "bg-data" },
  4: { stroke: "stroke-pitch/60", dot: "bg-pitch" },
  6: { stroke: "stroke-energy/70", dot: "bg-energy" },
};

function round(n: number) {
  // Server (Node) and client (browser) JS engines can produce
  // last-digit-different floating point results for the same Math.cos/sin
  // call, which breaks SSR hydration. Rounding kills that divergence — the
  // sub-pixel difference doesn't matter visually.
  return Math.round(n * 100) / 100;
}

function polar(angleDeg: number, radius: number) {
  const rad = (angleDeg - 90) * (Math.PI / 180);
  return {
    x: round(CENTER + radius * Math.cos(rad)),
    y: round(CENTER + radius * Math.sin(rad)),
  };
}

export function WagonWheel() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const active = activeIndex !== null ? cricketShots[activeIndex] : null;

  return (
    <div className="flex flex-col gap-8 md:flex-row md:items-center">
      <div className="relative mx-auto shrink-0" style={{ width: SIZE, height: SIZE }}>
        <svg
          width={SIZE}
          height={SIZE}
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          className="absolute inset-0"
          aria-hidden="true"
        >
          <circle
            cx={CENTER}
            cy={CENTER}
            r={RADIUS}
            fill="none"
            strokeWidth={1.5}
            className="stroke-ink/10"
          />
          <circle
            cx={CENTER}
            cy={CENTER}
            r={RADIUS * 0.55}
            fill="none"
            strokeWidth={1}
            strokeDasharray="4 4"
            className="stroke-ink/10"
          />
          {cricketShots.map((shot, i) => {
            const p = polar(shot.angle, RADIUS * 0.92);
            const style = RUN_STYLE[shot.runs];
            return (
              <line
                key={i}
                x1={CENTER}
                y1={CENTER}
                x2={p.x}
                y2={p.y}
                strokeWidth={activeIndex === i ? 3 : 1.5}
                className={cn(style.stroke, "transition-all duration-200")}
              />
            );
          })}
          <circle cx={CENTER} cy={CENTER} r={5} className="fill-ink" />
        </svg>

        {cricketShots.map((shot, i) => {
          const p = polar(shot.angle, RADIUS * 0.92);
          const style = RUN_STYLE[shot.runs];
          return (
            <button
              key={i}
              type="button"
              onMouseEnter={() => setActiveIndex(i)}
              onFocus={() => setActiveIndex(i)}
              onMouseLeave={() => setActiveIndex(null)}
              onBlur={() => setActiveIndex(null)}
              onClick={() => setActiveIndex(i)}
              aria-label={`${shot.runs} runs, ${shot.zone}: ${shot.note}`}
              className="absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-data"
              style={{ left: p.x, top: p.y }}
            >
              <span
                className={cn(
                  "h-3 w-3 rounded-full transition-transform",
                  style.dot,
                  activeIndex === i && "scale-150",
                )}
              />
            </button>
          );
        })}
      </div>

      <div className="flex-1 rounded-2xl border border-ink/10 bg-paper p-6 md:min-h-[200px]">
        <p className="mb-3 font-mono text-[11px] tracking-widest text-ink-muted uppercase">
          Sample data — illustrative, not a real innings
        </p>
        {active ? (
          <>
            <p className="mb-2 font-display text-2xl font-bold text-ink">
              {active.runs} runs · {active.zone}
            </p>
            <p className="font-body text-ink-muted">{active.note}</p>
          </>
        ) : (
          <p className="font-body text-ink-muted">
            Hover, tap, or tab through the wheel to see each shot.
          </p>
        )}
      </div>
    </div>
  );
}
