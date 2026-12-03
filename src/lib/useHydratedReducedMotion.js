"use client";

import { useSyncExternalStore } from "react";

/**
 * Hydration-safe reduced-motion flag.
 *
 * `motion`'s `useReducedMotion()` reads the media query during render, so it
 * returns `false` on the server and `true` on the client whenever the user
 * prefers reduced motion. Any component that branches its markup on that
 * value then renders different HTML on each side and React throws a hydration
 * error.
 *
 * `useSyncExternalStore` takes a separate server snapshot, so the first client
 * render is guaranteed to match the server HTML (`false`) and React re-renders
 * with the real preference immediately after. Reduced-motion users still get
 * the simplified UI, just one paint later.
 */
const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange) {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

export function useHydratedReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
