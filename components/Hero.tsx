"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, PlayCircle, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect, useCallback } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, duration: 0.6, ease: [0.2, 0.8, 0.2, 1] },
  }),
};

const slides = [
  { src: "/hero.png",   caption: "Fig. 01 — Mbotics platform, field render" },
  { src: "/hero-2.png", caption: "Fig. 02 — Operator in-the-loop teleop" },
  { src: "/hero-3.png", caption: "Fig. 03 — Hostile environment deployment" },
  { src: "/hero-4.png", caption: "Fig. 04 — Mbotics field operations" },
];

const INTERVAL_MS = 5000;

export function Hero() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = useCallback((index: number, dir: number) => {
    setDirection(dir);
    setCurrent(index);
  }, []);

  const prev = useCallback(() => {
    goTo((current - 1 + slides.length) % slides.length, -1);
  }, [current, goTo]);

  const next = useCallback(() => {
    goTo((current + 1) % slides.length, 1);
  }, [current, goTo]);

  useEffect(() => {
    const id = setInterval(next, INTERVAL_MS);
    return () => clearInterval(id);
  }, [next]);

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* ── Carousel images ── */}
      <div className="absolute inset-0 -z-10">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={current}
            custom={direction}
            initial={{ opacity: 0, x: direction * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -40 }}
            transition={{ duration: 0.75, ease: [0.2, 0.8, 0.2, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={slides[current].src}
              alt=""
              fill
              priority={current === 0}
              sizes="100vw"
              className="object-cover object-center brightness-125"
            />
          </motion.div>
        </AnimatePresence>

        {/* ── Scrim stack — every layer is image-agnostic ── */}

        {/* 1. Universal base — flattens every image to a dark baseline */}
        <div aria-hidden="true" className="absolute inset-0 bg-ink-950/60" />

        {/* 2. Left column — reinforces copy readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-ink-950/80 via-ink-950/40 to-transparent"
        />

        {/* 3. Top band — guarantees navbar contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-ink-950/80 to-transparent"
        />

        {/* 4. Bottom band — dissolves fully into page background */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-80 bg-gradient-to-t from-ink-950 via-ink-950/75 to-transparent"
        />
      </div>


      <div className="relative mx-auto grid min-h-[88vh] max-w-7xl grid-cols-1 items-center px-5 pb-20 pt-32 sm:px-8 sm:pb-24 sm:pt-36 lg:grid-cols-12 lg:gap-10 lg:pt-40">
        {/* ── Copy column ── */}
        <div className="lg:col-span-7">
          <motion.p
            custom={0}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widish text-bone-400"
          >
            <span className="inline-block h-px w-8 bg-hazard" aria-hidden="true" />
            Indigenous Defence Tech · India
          </motion.p>

          <motion.h1
            id="hero-heading"
            custom={1}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mt-6 font-display text-[46px] leading-[1.02] tracking-tightish text-bone-100 sm:text-[68px] lg:text-[88px]"
          >
            Build to{" "}
            <span className="relative inline-block">
              Protect
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.65, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
                className="absolute -bottom-1 left-0 right-0 h-[3px] origin-left bg-hazard sm:h-[4px]"
              />
            </span>
            .
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mt-7 max-w-xl text-[15.5px] leading-relaxed text-bone-300 sm:text-[17px]"
          >
            <span className="font-medium text-bone-100">Mbotics</span> — mixed-reality
            and robotics humanoid platforms that step into hostile and hazardous environments so
            soldiers and workers don&apos;t have to.
          </motion.p>

          <motion.div
            custom={3}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4"
          >
            {/* Primary */}
            <motion.a
              href="#contact"
              whileTap={{ scale: 0.97 }}
              className="group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-sm border border-hazard/60 bg-hazard/40 px-6 text-[13.5px] font-medium tracking-tightish text-white shadow-[0_8px_30px_-12px_rgba(255,106,44,0.6)] backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 ease-crisp hover:border-hazard/80 hover:bg-hazard/60 hover:shadow-[0_10px_36px_-10px_rgba(255,106,44,0.75)]"
            >
              <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />
              <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-crisp group-hover:translate-x-[300%]" />
              <span className="relative z-10">Request a Briefing</span>
              <ArrowRight size={16} strokeWidth={1.75} className="relative z-10 transition-transform duration-200 ease-crisp group-hover:translate-x-0.5" />
            </motion.a>

            {/* Secondary */}
            <motion.a
              href="#mbotics"
              whileTap={{ scale: 0.97 }}
              className="group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-sm border border-white/20 bg-white/[0.08] px-6 text-[13.5px] font-medium tracking-tightish text-bone-100 shadow-[0_8px_30px_-15px_rgba(0,0,0,0.4)] backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 ease-crisp hover:border-white/35 hover:bg-white/[0.15]"
            >
              <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
              <PlayCircle size={16} strokeWidth={1.5} className="relative z-10 text-hazard" />
              <span className="relative z-10">See Mbotics in action</span>
            </motion.a>
          </motion.div>

          <motion.dl
            custom={4}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mt-14 grid max-w-xl grid-cols-3 divide-x divide-white/10 border-y border-white/10 py-5"
          >
            {[
              { k: "Operator", v: "In-the-loop" },
              { k: "Range",    v: "Tele-op · km-class" },
              { k: "Built in", v: "India" },
            ].map((s) => (
              <div key={s.k} className="px-4 first:pl-0 last:pr-0">
                <dt className="font-mono text-[10px] uppercase tracking-widish text-bone-500">
                  {s.k}
                </dt>
                <dd className="mt-1.5 text-[13px] font-medium text-bone-200">
                  {s.v}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* ── Carousel controls — bottom right ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.7 }}
          className="absolute bottom-6 right-5 flex items-center gap-3 sm:right-8"
        >
          {/* Caption */}
          <AnimatePresence mode="wait">
            <motion.p
              key={current}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.3 }}
              className="hidden font-mono text-[10.5px] uppercase tracking-widish text-bone-400 sm:block"
            >
              {slides[current].caption}
            </motion.p>
          </AnimatePresence>

          {/* Dot indicators */}
          <div className="flex items-center gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i, i > current ? 1 : -1)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === current
                    ? "w-5 bg-hazard shadow-[0_0_6px_1px_rgba(255,106,44,0.5)]"
                    : "w-1.5 bg-white/35 hover:bg-white/60"
                }`}
              />
            ))}
          </div>

          {/* Prev / Next */}
          <div className="flex items-center gap-1">
            <button
              onClick={prev}
              aria-label="Previous slide"
              className="flex h-7 w-7 items-center justify-center rounded-sm border border-white/20 bg-ink-950/50 text-bone-200 backdrop-blur-sm transition-all duration-150 hover:border-white/35 hover:bg-ink-950/70"
            >
              <ChevronLeft size={14} strokeWidth={2} />
            </button>
            <button
              onClick={next}
              aria-label="Next slide"
              className="flex h-7 w-7 items-center justify-center rounded-sm border border-white/20 bg-ink-950/50 text-bone-200 backdrop-blur-sm transition-all duration-150 hover:border-white/35 hover:bg-ink-950/70"
            >
              <ChevronRight size={14} strokeWidth={2} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
