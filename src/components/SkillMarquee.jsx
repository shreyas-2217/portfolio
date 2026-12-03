"use client";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { useRef } from "react";
import { useHydratedReducedMotion } from "@/lib/useHydratedReducedMotion";
import { skillGroups } from "@/data/site";

const allSkills = skillGroups.flatMap((group) => group.items);

// Percent of one group per second at rest. Two groups are rendered, so a
// shift of 50% lands on an identical frame and the loop is invisible.
const BASE_SPEED = 1.15;

function Group() {
  return (
    <div className="flex shrink-0 items-center">
      {allSkills.map((skill) => (
        <span key={skill} className="flex items-center">
          <span className="whitespace-nowrap px-5 font-mono text-[13.5px] font-medium text-body md:px-7 md:text-[15px]">
            {skill}
          </span>
          <span className="text-[11px] text-emerald-400" aria-hidden="true">
            ✳
          </span>
        </span>
      ))}
    </div>
  );
}

function wrap(min, max, value) {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
}

/**
 * The skill strip, driven by how fast the page is moving.
 *
 * It drifts on its own at a reading pace and accelerates as the reader
 * scrolls, so the strip feels attached to the hand rather than to a clock.
 * With reduced motion (or no JS) it simply sits still and stays legible.
 */
export default function SkillMarquee() {
  const reduce = useHydratedReducedMotion();
  const paused = useRef(false);

  const baseX = useMotionValue(0);
  const x = useTransform(baseX, (value) => `${wrap(-50, 0, value)}%`);

  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smoothed = useSpring(velocity, { damping: 50, stiffness: 400 });
  const boost = useTransform(smoothed, [-1200, 0, 1200], [3.5, 0, 3.5], {
    clamp: true,
  });

  useAnimationFrame((time, delta) => {
    if (reduce || paused.current) return;
    const factor = Math.min(4, Math.abs(boost.get()));
    baseX.set(baseX.get() + BASE_SPEED * (1 + factor) * (delta / 1000));
  });

  return (
    <div
      className="marquee mt-10 overflow-hidden border-y border-line bg-white/60 py-4 md:mt-12"
      onMouseEnter={() => {
        paused.current = true;
      }}
      onMouseLeave={() => {
        paused.current = false;
      }}
    >
      <motion.div
        className="marquee-track"
        style={reduce ? undefined : { x }}
        aria-hidden="true"
      >
        <Group />
        <Group />
      </motion.div>
    </div>
  );
}
