"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { useHydratedReducedMotion } from "@/lib/useHydratedReducedMotion";

/**
 * Depth for decorative layers.
 *
 * Anything inside drifts against the page as it crosses the viewport, so the
 * copy in front stays still while the scenery behind it moves. `distance` is
 * the total travel across a full pass — positive sinks (lags the page),
 * negative leads.
 */
export default function ScrollParallax({
  children,
  distance = 28,
  className = "",
  style,
}) {
  const reduce = useHydratedReducedMotion();
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 28,
    mass: 0.35,
  });
  const y = useTransform(smooth, [0, 1], [distance / 2, -distance / 2]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={reduce ? style : { ...style, y }}
    >
      {children}
    </motion.div>
  );
}
