"use client";

import { motion } from "framer-motion";
import { HeadsetIllustration } from "./HeadsetIllustration";

export function OperatorConsole() {
  return (
    <section
      id="operator"
      aria-labelledby="operator-heading"
      className="relative border-y border-bone-200 bg-bone-50/40 py-24 sm:py-28 lg:py-32 dark:border-ink-700 dark:bg-ink-900/30"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Copy */}
          <div className="lg:col-span-5">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widish text-bone-500"
            >
              <span className="inline-block h-px w-8 bg-hazard" aria-hidden="true" />
              MR operator console · HG-02
            </motion.p>
            <motion.h2
              id="operator-heading"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.05, ease: [0.2, 0.8, 0.2, 1] }}
              className="mt-5 font-display text-[36px] leading-[1.05] tracking-tightish text-ink-950 sm:text-[48px] lg:text-[56px] dark:text-bone-100"
            >
              The headset is the cockpit.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="mt-6 max-w-md text-[15.5px] leading-relaxed text-bone-700 dark:text-bone-400"
            >
              Field-hardened mixed-reality headgear that puts the operator inside the robot.
              Designed for hours under helmet, gloves and stress — not five minutes in a demo.
            </motion.p>

            <ul role="list" className="mt-10 space-y-4">
              {[
                "Hot-swap cell, six-hour mission profile",
                "Operator voice-print lock",
                "Stereoscopic overlay, sub-frame latency",
                "Bone-conduction audio under 110 dB ambient",
              ].map((line, i) => (
                <motion.li
                  key={line}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: 0.05 * i, duration: 0.4 }}
                  className="flex items-start gap-3 text-[14.5px] text-bone-700 dark:text-bone-300"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 inline-block h-1.5 w-1.5 shrink-0 bg-hazard"
                  />
                  {line}
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Illustration viewport */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
            className="relative mx-auto w-full max-w-[600px] lg:col-span-7"
          >
            <HeadsetIllustration />
            <p className="mt-4 text-center font-mono text-[10.5px] uppercase tracking-widish text-bone-500">
              Fig. 04 — Operator headgear, illustrative
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
