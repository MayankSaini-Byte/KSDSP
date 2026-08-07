"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Confetti } from "@/components/primitives/Confetti";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** Scroll progress, read as a cricket innings: 100% of the page = a century. */
const INNINGS_OVERS = 20;

type Milestone = { runs: number; headline: string; sub: string };

const MILESTONES: Milestone[] = [
  { runs: 50, headline: "FIFTY", sub: "Halfway. Raise the bat." },
  { runs: 100, headline: "CENTURY", sub: "You read the whole thing. Take a bow." },
];

/** 0.42 of an over is "2.5 overs and change" — cricket counts balls, not decimals. */
function formatOvers(progress: number) {
  const totalBalls = Math.floor(progress * INNINGS_OVERS * 6);
  return `${Math.floor(totalBalls / 6)}.${totalBalls % 6}`;
}

export function ScoreboardProgress() {
  const reducedMotion = useReducedMotion();
  const [runs, setRuns] = useState(0);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(true);
  const [celebrating, setCelebrating] = useState<Milestone | null>(null);
  const reached = useRef<Set<number>>(new Set());
  const celebrationTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const p = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      const nextRuns = Math.round(p * 100);
      setProgress(p);
      setRuns(nextRuns);

      for (const milestone of MILESTONES) {
        if (nextRuns >= milestone.runs && !reached.current.has(milestone.runs)) {
          reached.current.add(milestone.runs);
          setCelebrating(milestone);
          if (celebrationTimer.current) clearTimeout(celebrationTimer.current);
          celebrationTimer.current = setTimeout(() => setCelebrating(null), 2600);
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (celebrationTimer.current) clearTimeout(celebrationTimer.current);
    };
  }, []);

  const overs = formatOvers(progress);
  const runRate = progress > 0.02 ? (runs / Math.max(progress * INNINGS_OVERS, 0.1)).toFixed(2) : "—";

  return (
    <>
      <div className="fixed right-4 bottom-4 z-[80] md:right-6 md:bottom-6">
        <motion.button
          type="button"
          layout
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={
            open ? "Collapse the scroll scoreboard" : "Expand the scroll scoreboard"
          }
          transition={{ type: "spring", stiffness: 320, damping: 30 }}
          className="block overflow-hidden rounded-2xl border border-ink/10 bg-ink/95 text-left text-paper shadow-[0_8px_30px_rgba(23,24,28,0.22)] backdrop-blur"
        >
          {open ? (
            <div className="px-4 py-3">
              <div className="mb-2 flex items-center gap-2 font-mono text-[9px] tracking-[0.18em] text-paper/60 uppercase">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ball opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ball" />
                </span>
                Live · your innings
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-3xl leading-none font-bold tabular-nums">
                  {runs}
                  <span className="text-paper/40">/0</span>
                </span>
                <span className="font-mono text-[10px] text-paper/60">({overs} ov)</span>
              </div>
              <div className="mt-2 h-1 w-40 overflow-hidden rounded-full bg-paper/15">
                <div
                  className="h-full rounded-full bg-energy transition-[width] duration-150 ease-out"
                  style={{ width: `${progress * 100}%` }}
                />
              </div>
              <div className="mt-1.5 font-mono text-[9px] tracking-widest text-paper/45 uppercase">
                RR {runRate} · scroll to score
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2 px-3 py-2">
              <span className="h-2 w-2 rounded-full bg-ball" />
              <span className="font-display text-sm font-bold tabular-nums">{runs}</span>
            </div>
          )}
        </motion.button>
      </div>

      <AnimatePresence>
        {celebrating && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none fixed inset-0 z-[95] flex items-center justify-center"
          >
            <div className="relative">
              {!reducedMotion && <Confetti />}
              {/* Red offset shadow rather than ink: the celebration fires over both
                  the paper and the dark cricket sections, and ink-on-ink would
                  vanish on the latter. */}
              <motion.div
                initial={{ scale: 0.6, y: 24, rotate: -4 }}
                animate={{ scale: 1, y: 0, rotate: -2 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 16 }}
                className="rounded-3xl border-2 border-ink bg-energy px-10 py-6 text-center shadow-[8px_8px_0_0_var(--color-ball)]"
              >
                <p className="font-display text-5xl leading-none font-bold text-ink uppercase md:text-7xl">
                  {celebrating.headline}
                </p>
                <p className="mt-3 font-mono text-[10px] tracking-[0.2em] text-ink/70 uppercase">
                  🏏 {celebrating.sub}
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
