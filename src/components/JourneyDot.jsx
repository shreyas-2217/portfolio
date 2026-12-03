"use client";

import { useEffect, useRef, useState } from "react";
import { useHydratedReducedMotion } from "@/lib/useHydratedReducedMotion";

/**
 * A timeline dot that ignites when the rail reaches it.
 *
 * Server HTML is always the unlit state and the observer only ever adds a
 * class, so there is nothing for hydration to disagree about. The present
 * entry starts lit, and reduced motion gets the lit state immediately — the
 * information is the same, only the transition is dropped.
 */
export default function JourneyDot({ isNow = false }) {
  const reduce = useHydratedReducedMotion();
  const ref = useRef(null);
  const [reached, setReached] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setReached(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -35% 0px", threshold: 0 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const lit = isNow || reduce || reached;

  return (
    <span
      ref={ref}
      className={`absolute left-0 top-3 z-10 grid size-[15px] -translate-x-0 place-items-center rounded-full border-2 border-paper shadow-[0_0_0_3px_var(--color-paper-soft)] transition-[background-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:bg-emerald-400 group-hover:shadow-[0_0_0_5px_var(--color-halo)] md:left-1/2 md:-translate-x-1/2 ${
        lit
          ? "bg-emerald-500 shadow-[0_0_0_3px_var(--color-paper-soft),0_0_0_6px_var(--color-rail-lit)]"
          : "bg-slate-300"
      }`}
      aria-hidden="true"
    >
      {isNow ? (
        <span className="absolute size-6 animate-ping rounded-full bg-emerald-400/40" />
      ) : null}
    </span>
  );
}
