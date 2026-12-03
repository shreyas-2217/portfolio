"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { useHydratedReducedMotion } from "@/lib/useHydratedReducedMotion";

/**
 * A band of light that crosses a card as the card crosses the viewport.
 *
 * The measured element is a static, full-bleed wrapper — the band inside it
 * moves on its own, so the scroll reading never chases the thing it moves.
 * The host card needs `isolate` and this sits at `-z-10`, which puts the
 * light above the card's own background and below its text.
 */
export default function CardSheen({ className = "" }) {
  const reduce = useHydratedReducedMotion();
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 26,
    mass: 0.4,
  });
  const x = useTransform(smooth, [0, 1], ["-130%", "230%"]);
  const opacity = useTransform(smooth, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <div
      ref={ref}
      className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <motion.span
        className="absolute inset-y-[-25%] left-0 w-[38%] -rotate-12 bg-linear-to-r from-transparent via-white/60 to-transparent"
        style={reduce ? { opacity: 0 } : { x, opacity }}
      />
    </div>
  );
}
