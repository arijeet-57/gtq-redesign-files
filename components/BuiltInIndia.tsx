"use client";

import { motion } from "framer-motion";

const STATS = [
  { v: "92%", k: "Indigenous content" },
  { v: "47", k: "Indian suppliers" },
  { v: "3", k: "Defence-corridor cities" },
  { v: "100%", k: "Assembled in India" },
];

export function BuiltInIndia() {
  return (
    <section
      id="about"
      aria-labelledby="india-heading"
      className="relative border-y border-bone-200 bg-bone-50/40 py-24 sm:py-28 lg:py-32 dark:border-ink-700 dark:bg-ink-900/30"
    >
      {/* Restrained tricolour rule */}
      <div className="absolute inset-x-0 top-0 flex" aria-hidden="true">
        <span className="h-px w-1/3 bg-[#FF9933]/70" />
        <span className="h-px w-1/3 bg-bone-300 dark:bg-bone-200/60" />
        <span className="h-px w-1/3 bg-[#138808]/70" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widish text-bone-500"
            >
              <span className="inline-block h-px w-8 bg-hazard" aria-hidden="true" />
              Built in India · Atmanirbhar Bharat
            </motion.p>
            <motion.h2
              id="india-heading"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.05, ease: [0.2, 0.8, 0.2, 1] }}
              className="mt-5 font-display text-[36px] leading-[1.05] tracking-tightish text-ink-950 sm:text-[48px] lg:text-[60px] dark:text-bone-100"
            >
              Designed, engineered and assembled in&nbsp;India.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="mt-6 max-w-lg text-[15.5px] leading-relaxed text-bone-700 dark:text-bone-400"
            >
              The Mbotics platform is built end-to-end in India — from machined chassis to
              perception stack — by an engineering team that lives in the same time zone as
              the soldier it protects.
            </motion.p>
          </div>

          <div className="lg:col-span-6">
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-bone-200 bg-bone-200 dark:border-ink-700 dark:bg-ink-700">
              {STATS.map((s, i) => (
                <motion.div
                  key={s.k}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: 0.06 * i, duration: 0.45 }}
                  className="flex flex-col gap-3 bg-bone-50 p-7 transition-colors duration-300 ease-crisp hover:bg-bone-100 dark:bg-ink-950 dark:hover:bg-ink-900"
                >
                  <dt className="font-mono text-[10.5px] uppercase tracking-widish text-bone-500">
                    {s.k}
                  </dt>
                  <dd className="font-display text-[44px] leading-none tracking-tightish text-ink-950 sm:text-[52px] dark:text-bone-100">
                    {s.v}
                  </dd>
                </motion.div>
              ))}
            </dl>
            <p className="mt-4 font-mono text-[10.5px] uppercase tracking-widish text-bone-500">
              Figures shown for context · validated tallies on request
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
