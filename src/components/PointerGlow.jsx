"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { useRef } from "react";
import { useHydratedReducedMotion } from "@/lib/useHydratedReducedMotion";

/**
 * A card surface with a soft light that leans toward the pointer.
 *
 * Only runs for fine pointers and only when motion is welcome — the card
 * keeps its own static gradient underneath either way, so nothing is lost on
 * a phone or under reduced motion. Must stay `relative isolate` so the light
 * sits above the card's background and below its content.
 */
export default function GlowSurface({ children, className = "", ...props }) {
  const reduce = useHydratedReducedMotion();
  const ref = useRef(null);

  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const spring = { stiffness: 120, damping: 22, mass: 0.4 };
  const x = useSpring(mx, spring);
  const y = useSpring(my, spring);

  const background = useMotionTemplate`radial-gradient(360px circle at ${x}% ${y}%, rgb(16 185 129 / 0.14), transparent 70%)`;

  const onPointerMove = (event) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set(((event.clientX - rect.left) / rect.width) * 100);
    my.set(((event.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <div
      ref={ref}
      className={className}
      onPointerMove={reduce ? undefined : onPointerMove}
      {...props}
    >
      {reduce ? null : (
        <motion.span
          className="pointer-events-none absolute inset-0 -z-10 hidden rounded-[inherit] lg:block"
          style={{ background }}
          aria-hidden="true"
        />
      )}
      {children}
    </div>
  );
}
