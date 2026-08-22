"use client";

import { useRef, useState } from "react";
import { celebrateEighteen } from "@/lib/eighteen";

/**
 * Not advertised anywhere: a jersey number sitting at watermark opacity in the
 * cricket section. Three clicks fires the celebration. Kept out of the
 * accessibility tree and the tab order — it is pure decoration, and the
 * keyboard route (typing "18") is the equivalent path for anyone not hunting
 * with a mouse.
 */
export function HiddenEighteen() {
  const [nudge, setNudge] = useState(false);
  const clicks = useRef(0);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleClick = () => {
    clicks.current += 1;

    // Give it the smallest possible tell after the first click, so someone who
    // pokes it once knows something is there without being told what.
    setNudge(true);
    setTimeout(() => setNudge(false), 220);

    if (resetTimer.current) clearTimeout(resetTimer.current);
    if (clicks.current >= 3) {
      clicks.current = 0;
      celebrateEighteen();
    } else {
      resetTimer.current = setTimeout(() => {
        clicks.current = 0;
      }, 2500);
    }
  };

  return (
    <button
      type="button"
      aria-hidden="true"
      tabIndex={-1}
      onClick={handleClick}
      className="absolute right-6 bottom-8 font-display text-7xl leading-none font-bold text-paper/[0.07] transition-transform duration-200 select-none md:right-16 md:text-8xl"
      style={{ transform: nudge ? "scale(1.08) rotate(-3deg)" : undefined }}
    >
      18
    </button>
  );
}
