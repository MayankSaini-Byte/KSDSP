"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { EIGHTEEN_EVENT } from "@/lib/eighteen";

const TARGET = "18";

/** Bat raised to the crowd — deliberately small, ~1s, no confetti. */
function BatRaise() {
  return (
    <svg width="34" height="42" viewBox="0 0 34 42" aria-hidden="true">
      <motion.g
        initial={{ rotate: 62 }}
        animate={{ rotate: [62, -12, 4, 0] }}
        transition={{ duration: 0.9, ease: "easeOut", times: [0, 0.55, 0.8, 1] }}
        style={{ originX: "17px", originY: "40px" }}
      >
        <rect x="14.6" y="2" width="4.2" height="15" rx="2.1" fill="var(--color-paper)" opacity="0.55" />
        <path
          d="M11 20 Q11 16.5 16.7 16.5 Q22.4 16.5 22.4 20 L22.4 36 Q22.4 40 16.7 40 Q11 40 11 36 Z"
          fill="var(--color-energy)"
        />
      </motion.g>
    </svg>
  );
}

export function CricketEasterEgg() {
  const [visible, setVisible] = useState(false);
  const bufferRef = useRef("");
  const dismissTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const trigger = () => {
      setVisible(true);
      if (dismissTimer.current) clearTimeout(dismissTimer.current);
      dismissTimer.current = setTimeout(() => setVisible(false), 4200);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA"].includes(target.tagName)) return;

      bufferRef.current = (bufferRef.current + e.key).slice(-TARGET.length);
      if (bufferRef.current === TARGET) trigger();
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener(EIGHTEEN_EVENT, trigger);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener(EIGHTEEN_EVENT, trigger);
      if (dismissTimer.current) clearTimeout(dismissTimer.current);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ type: "spring", stiffness: 300, damping: 22 }}
          className="fixed bottom-6 left-1/2 z-[90] flex max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-4 rounded-2xl border border-pitch/30 bg-ink px-6 py-4 text-paper shadow-lg"
        >
          <BatRaise />
          <div>
            <p className="font-display text-sm font-bold tracking-wide uppercase">
              You found the 18 easter egg.
            </p>
            <p className="mt-0.5 font-body text-sm text-paper/70">Okay. We can be friends.</p>
            <p className="mt-2 font-mono text-[10px] tracking-widest text-energy uppercase">
              +18 respect
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
