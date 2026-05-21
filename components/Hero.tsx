"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, duration: 0.6, ease: [0.2, 0.8, 0.2, 1] },
  }),
};

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Background image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/hero.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[60%_center] sm:object-center"
        />
        {/* Layered scrim — kept light so the image reads through */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-bone-50/70 via-bone-50/30 to-transparent dark:from-ink-950/70 dark:via-ink-950/25 dark:to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bone-50 to-transparent dark:from-ink-950"
        />
      </div>

      {/* Faint top hairline */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-[72px] h-px bg-gradient-to-r from-transparent via-bone-400/40 to-transparent dark:via-ink-700"
      />

      <div className="relative mx-auto grid min-h-[88vh] max-w-7xl grid-cols-1 items-center px-5 pb-20 pt-32 sm:px-8 sm:pb-24 sm:pt-36 lg:grid-cols-12 lg:gap-10 lg:pt-40">
        {/* Copy column */}
        <div className="lg:col-span-7">
          <motion.p
            custom={0}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widish text-bone-700 dark:text-bone-400"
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
            className="mt-6 font-display text-[46px] leading-[1.02] tracking-tightish text-ink-950 sm:text-[68px] lg:text-[88px] dark:text-bone-100"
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
            className="mt-7 max-w-xl text-[15.5px] leading-relaxed text-bone-700 sm:text-[17px] dark:text-bone-300"
          >
            <span className="font-medium text-ink-950 dark:text-bone-100">Mbotics</span> — mixed-reality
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
            {/* Primary — colored (hazard-tinted) glass */}
            <motion.a
              href="#contact"
              whileTap={{ scale: 0.97 }}
              className="group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-sm border border-hazard/60 bg-hazard/35 px-6 text-[13.5px] font-medium tracking-tightish text-bone-100 shadow-[0_8px_30px_-12px_rgba(255,106,44,0.55)] backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 ease-crisp hover:border-hazard/80 hover:bg-hazard/55 hover:shadow-[0_10px_36px_-10px_rgba(255,106,44,0.7)]"
            >
              {/* inner highlight */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
              />
              {/* sheen sweep on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-crisp group-hover:translate-x-[300%]"
              />
              <span className="relative z-10">Request a Briefing</span>
              <ArrowRight
                size={16}
                strokeWidth={1.75}
                className="relative z-10 transition-transform duration-200 ease-crisp group-hover:translate-x-0.5"
              />
            </motion.a>

            {/* Secondary — transparent glass */}
            <motion.a
              href="#mbotics"
              whileTap={{ scale: 0.97 }}
              className="group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-sm border border-white/20 bg-white/10 px-6 text-[13.5px] font-medium tracking-tightish text-ink-950 shadow-[0_8px_30px_-15px_rgba(0,0,0,0.35)] backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 ease-crisp hover:border-white/35 hover:bg-white/20 dark:border-white/15 dark:bg-white/[0.06] dark:text-bone-100 dark:hover:border-white/25 dark:hover:bg-white/[0.12]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent"
              />
              <PlayCircle size={16} strokeWidth={1.5} className="relative z-10 text-hazard" />
              <span className="relative z-10">See Mbotics in action</span>
            </motion.a>
          </motion.div>

          <motion.dl
            custom={4}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mt-14 grid max-w-xl grid-cols-3 divide-x divide-bone-200/80 border-y border-bone-200/80 py-5 dark:divide-ink-700 dark:border-ink-700"
          >
            {[
              { k: "Operator", v: "In-the-loop" },
              { k: "Range", v: "Tele-op · km-class" },
              { k: "Built in", v: "India" },
            ].map((s) => (
              <div key={s.k} className="px-4 first:pl-0 last:pr-0">
                <dt className="font-mono text-[10px] uppercase tracking-widish text-bone-500">
                  {s.k}
                </dt>
                <dd className="mt-1.5 text-[13px] font-medium text-ink-950 dark:text-bone-200">
                  {s.v}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Caption pinned bottom-right */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.7 }}
          className="absolute bottom-6 right-5 hidden font-mono text-[10.5px] uppercase tracking-widish text-bone-500 sm:right-8 sm:block"
        >
          Fig. 01 — Mbotics platform, field render
        </motion.p>
      </div>
    </section>
  );
}
