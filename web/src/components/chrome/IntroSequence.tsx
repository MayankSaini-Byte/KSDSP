"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState, useSyncExternalStore } from "react";
import { site } from "@/content/site";
import { useReducedMotion } from "@/lib/useReducedMotion";

const STORAGE_KEY = "km-intro-seen";
const WORD_STEP_MS = 130;
const CURSOR_MS = 150;
const NAME_HOLD_MS = 420;
const FADE_MS = 260;

type Phase = "cursor" | "name" | "words" | "done";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getSnapshot() {
  return window.localStorage.getItem(STORAGE_KEY) === "1";
}

// Never show the intro during SSR / the first hydration paint — avoids a
// flash for no-JS/crawler requests and any hydration mismatch. If this is
// genuinely a first visit, useSyncExternalStore re-renders with the real
// value immediately after hydration.
function getServerSnapshot() {
  return true;
}

export function IntroSequence() {
  const reducedMotion = useReducedMotion();
  const hasSeenIntro = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const shouldShowIntro = !hasSeenIntro && !reducedMotion;

  const [phase, setPhase] = useState<Phase>("cursor");
  const [wordIndex, setWordIndex] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (!shouldShowIntro) return;

    const timers: ReturnType<typeof setTimeout>[] = [];
    timers.push(setTimeout(() => setPhase("name"), CURSOR_MS));
    timers.push(setTimeout(() => setPhase("words"), CURSOR_MS + NAME_HOLD_MS));

    const words = site.rotatingWords;
    words.forEach((_, i) => {
      timers.push(
        setTimeout(() => setWordIndex(i), CURSOR_MS + NAME_HOLD_MS + i * WORD_STEP_MS),
      );
    });

    const totalMs = CURSOR_MS + NAME_HOLD_MS + words.length * WORD_STEP_MS;
    timers.push(setTimeout(() => setPhase("done"), totalMs));
    timers.push(
      setTimeout(() => {
        window.localStorage.setItem(STORAGE_KEY, "1");
        setDismissed(true);
      }, totalMs + FADE_MS),
    );

    return () => timers.forEach(clearTimeout);
  }, [shouldShowIntro]);

  const visible = shouldShowIntro && !dismissed;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro"
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === "done" ? 0 : 1 }}
          transition={{ duration: FADE_MS / 1000, ease: "easeOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-paper"
          aria-hidden="true"
        >
          <div className="font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
            {phase === "cursor" && <span className="cursor-blink" />}
            {phase === "name" && <span>KSHITIJ</span>}
            {(phase === "words" || phase === "done") && (
              <span className="font-mono text-lg tracking-widest text-data uppercase md:text-2xl">
                {site.rotatingWords[wordIndex]}
              </span>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
