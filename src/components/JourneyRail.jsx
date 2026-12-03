"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { useHydratedReducedMotion } from "@/lib/useHydratedReducedMotion";

/**
 * The journey rail, drawn by the reader's own scrolling.
 *
 * The outer wrapper is never transformed, so the element the scroll is
 * measured against keeps a fixed box; only the lit line inside it grows.
 * The base track still fades in on mount beneath it.
 */
export default function JourneyRail() {
  const reduce = useHydratedReducedMotion();
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 82%", "end 55%"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 30,
    mass: 0.35,
  });
  const scaleY = useTransform(smooth, [0, 1], [0, 1]);

  return (
    <div
      ref={ref}
      className="absolute bottom-4 left-[7px] top-2 w-px md:left-1/2 md:-translate-x-1/2"
      aria-hidden="true"
    >
      <span className="rail-grow absolute inset-0 block bg-linear-to-b from-emerald-300 via-line to-transparent" />
      {reduce ? null : (
        <motion.span
          className="absolute inset-0 block origin-top bg-linear-to-b from-emerald-500 via-emerald-400 to-emerald-300"
          style={{ scaleY }}
        />
      )}
    </div>
  );
}
