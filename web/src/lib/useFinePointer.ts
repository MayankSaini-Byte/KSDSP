"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(pointer: fine)";

function subscribe(callback: () => void) {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

/**
 * True when the primary input is a mouse/trackpad. Touch-first devices have no
 * on-screen cursor to replace, so cursor decoration must opt out entirely
 * rather than render an untracked object. Mirrors useReducedMotion's shape;
 * both re-evaluate live when the pointer type changes (e.g. a tablet keyboard
 * case being attached).
 */
export function useFinePointer() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
