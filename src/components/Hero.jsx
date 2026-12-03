"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import PixelField from "@/components/PixelField";
import Magnetic from "@/components/Magnetic";
import { ArrowDown, ArrowUpRight } from "@/components/Icons";
import { openBrief } from "@/lib/brief";
import { useHydratedReducedMotion } from "@/lib/useHydratedReducedMotion";
import { site } from "@/data/site";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.06 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Hero() {
  const reduce = useHydratedReducedMotion();
  const initial = reduce ? false : "hidden";

  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  });

  // The opening is a small stack of planes: the field sinks and fades, the
  // copy lifts and thins out, the chrome at the bottom goes first. Each plane
  // travels a different distance, which is what reads as depth.
  // Depth is separation, not disappearance: the field sinks 130px while the
  // copy barely lifts, so the two planes slide apart. The copy only fades as
  // the section is genuinely leaving, which avoids a half-grey ghost sitting
  // above the next section.
  const fieldY = useTransform(smooth, [0, 1], [0, 130]);
  const fieldOpacity = useTransform(smooth, [0, 0.9], [1, 0.15]);
  const copyY = useTransform(smooth, [0, 1], [0, -34]);
  const copyOpacity = useTransform(smooth, [0.45, 0.95], [1, 0]);
  const chromeOpacity = useTransform(smooth, [0, 0.45], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 pb-20 pt-24 md:pt-28"
      aria-labelledby="hero-title"
    >
      <motion.div
        className="absolute inset-0 z-0"
        style={reduce ? undefined : { y: fieldY, opacity: fieldOpacity }}
        aria-hidden="true"
      >
        <PixelField />
      </motion.div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-44 bg-linear-to-b from-transparent to-paper" aria-hidden="true" />

      <motion.div
        className="relative z-10 w-full max-w-4xl text-center"
        variants={container}
        initial={initial}
        animate="show"
        style={reduce ? undefined : { y: copyY, opacity: copyOpacity }}
      >
        <motion.p
          variants={item}
          className="mx-auto inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-3.5 py-1.5 text-[11.5px] font-medium tracking-wide text-body backdrop-blur-sm"
        >
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70" />
            <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
          </span>
          Open to analyst, cloud &amp; AI roles
        </motion.p>

        <motion.h1
          id="hero-title"
          variants={item}
          className="mt-8 text-balance text-[1.55rem] leading-[1.55] tracking-[-0.01em] text-body sm:text-[1.9rem] md:text-[2.45rem] md:leading-[1.5]"
        >
          Hello, I&apos;m{" "}
          <span className="font-medium text-emerald-700">Shreyas</span>. I{" "}
          <span className="group relative inline-block whitespace-nowrap font-accent italic text-orange-700">
            make sense
            <motion.span
              className="absolute -inset-x-1.5 bottom-[0.08em] -z-10 h-[0.42em] origin-left -rotate-1 rounded-[2px] bg-orange-200/70"
              initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.15, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              aria-hidden="true"
            />
          </span>{" "}
          of messy data and{" "}
          <span className="inline-block pr-[0.14em] font-script text-[1.4em] leading-[0.6] text-rose-600">
            build
          </span>{" "}
          small, honest products with it.
        </motion.h1>

        <motion.p
          variants={item}
          className="mx-auto mt-7 max-w-lg font-mono text-[12px] leading-relaxed tracking-tight text-faint md:text-[12.5px]"
        >
          <span className="text-emerald-700" aria-hidden="true">
            $&nbsp;
          </span>
          whoami — BCA at CHRIST, Bengaluru · analytics, cloud, applied AI
        </motion.p>

        <motion.div
          variants={item}
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Magnetic>
            <a
              href="#work"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-[13.5px] font-medium text-white shadow-lift transition-[background-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:bg-ink/90 hover:shadow-ink-lift"
              data-cursor="Scroll"
            >
              See selected work
              <ArrowDown
                size={15}
                className="transition-transform duration-300 group-hover:translate-y-0.5"
              />
            </a>
          </Magnetic>
          <Magnetic>
            <button
              type="button"
              onClick={openBrief}
              className="group inline-flex h-12 items-center gap-2 rounded-full border border-line bg-white/70 px-6 text-[13.5px] font-medium text-ink backdrop-blur-sm transition-colors hover:border-emerald-300 hover:bg-emerald-50"
              data-cursor="Brief"
            >
              The 30-second brief
              <ArrowUpRight
                size={15}
                className="text-emerald-600 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </button>
          </Magnetic>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute inset-x-0 bottom-7 z-10 px-6 md:px-10"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        style={reduce ? undefined : { opacity: chromeOpacity }}
      >
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <a
            href="#about"
            className="group flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-faint transition-colors hover:text-ink"
            aria-label="Scroll to explore — jump to the about section"
          >
            <span className="scroll-cue inline-grid size-6 place-items-center rounded-full border border-line">
              <ArrowDown size={11} />
            </span>
            Scroll to explore
          </a>
          <div className="hidden items-center gap-3 text-[11px] text-faint sm:flex">
            <span>Analytics</span>
            <span className="text-emerald-400" aria-hidden="true">✳</span>
            <span>Cloud</span>
            <span className="text-emerald-400" aria-hidden="true">✳</span>
            <span>Applied AI</span>
            <span className="ml-2 hidden md:inline">· {site.location}</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
