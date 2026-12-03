"use client";

import { motion, useMotionTemplate, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { useHydratedReducedMotion } from "@/lib/useHydratedReducedMotion";

/**
 * Ink settling into a sentence.
 *
 * The phrase keeps its place in the paragraph and wraps normally; only the
 * fill changes as it rises through the viewport — body ink at the leading
 * edge, emerald behind it. One element, so the line breaks never move.
 * Read as plain text by assistive tech; with reduced motion it is simply
 * already filled.
 */
export default function TypeSweep({ children, className = "" }) {
  const reduce = useHydratedReducedMotion();
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 92%", "end 62%"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    mass: 0.35,
  });
  const percent = useTransform(smooth, [0, 1], [0, 100]);

  const backgroundImage = useMotionTemplate`linear-gradient(90deg, var(--color-emerald-600) 0%, var(--color-emerald-600) ${percent}%, var(--color-ink) ${percent}%, var(--color-ink) 100%)`;

  const style = {
    backgroundImage: reduce ? "none" : backgroundImage,
    WebkitBackgroundClip: reduce ? undefined : "text",
    backgroundClip: reduce ? undefined : "text",
    WebkitTextFillColor: reduce ? undefined : "transparent",
    color: reduce ? "var(--color-emerald-600)" : undefined,
  };

  return (
    <motion.span
      ref={ref}
      className={className}
      data-sweep=""
      style={style}
    >
      {children}
    </motion.span>
  );
}
