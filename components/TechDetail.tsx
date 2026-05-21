"use client";

import { motion } from "framer-motion";
import { Radar, Cpu, Radio, Hand } from "lucide-react";
import { BotInteractive } from "./BotInteractive";

const PILLARS = [
  {
    icon: Radar,
    title: "Perception",
    body:
      "LiDAR, thermal, depth and multispectral feeds fused on-board. The operator sees a single, denoised reality.",
  },
  {
    icon: Cpu,
    title: "Edge compute",
    body:
      "Mission-critical inference runs on the platform — no cloud dependency, no cliff when the link gets noisy.",
  },
  {
    icon: Radio,
    title: "Resilient comms",
    body:
      "Mesh radio with millisecond fallback. On link-loss the platform executes a pre-briefed safe-state, never a guess.",
  },
  {
    icon: Hand,
    title: "Human-in-the-loop",
    body:
      "Every action a Mbotics platform takes is one a human operator authorised. Supervised autonomy, never opaque.",
  },
];

export function TechDetail() {
  return (
    <section
      id="technology"
      aria-labelledby="tech-heading"
      className="relative border-y border-bone-200 bg-bone-50/40 py-24 sm:py-28 lg:py-32 dark:border-ink-700 dark:bg-ink-900/30"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* HUD visual — moved here from hero */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
            className="lg:col-span-5"
          >
            <BotInteractive />
            <p className="mt-4 font-mono text-[10.5px] uppercase tracking-widish text-bone-500">
              Fig. 02 — Mbotics MB-07, interactive · hover hotspots to inspect
            </p>
          </motion.div>

          {/* Copy + pillars */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widish text-bone-500"
            >
              <span className="inline-block h-px w-8 bg-hazard" aria-hidden="true" />
              The stack
            </motion.p>

            <motion.h2
              id="tech-heading"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.05, ease: [0.2, 0.8, 0.2, 1] }}
              className="mt-5 max-w-2xl font-display text-[36px] leading-[1.05] tracking-tightish text-ink-950 sm:text-[48px] lg:text-[58px] dark:text-bone-100"
            >
              A robot that an operator pilots from the next ridge — or the next state.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="mt-6 max-w-2xl text-[15.5px] leading-relaxed text-bone-700 sm:text-[16.5px] dark:text-bone-300"
            >
              The Mbotics console is a mixed-reality cockpit. Sensor feeds collapse into one
              spatial overlay; commands route through a low-latency mesh; the platform&apos;s
              compute holds the loop closed even when the radio doesn&apos;t. The operator stays
              behind cover. The mission still happens.
            </motion.p>

            <ul role="list" className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-bone-200 bg-bone-200 sm:grid-cols-2 dark:border-ink-700 dark:bg-ink-700">
              {PILLARS.map((p, i) => (
                <motion.li
                  key={p.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: 0.06 * i, duration: 0.45 }}
                  className="group flex items-start gap-4 bg-bone-50 p-6 transition-colors duration-300 ease-crisp hover:bg-bone-100 dark:bg-ink-950 dark:hover:bg-ink-900"
                >
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-sm border border-bone-200 text-ink-950 transition-colors duration-300 ease-crisp group-hover:border-hazard group-hover:text-hazard dark:border-ink-700 dark:text-bone-200">
                    <p.icon size={16} strokeWidth={1.5} />
                  </span>
                  <div>
                    <h3 className="text-[14.5px] font-medium tracking-tightish text-ink-950 dark:text-bone-100">
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-bone-700 dark:text-bone-400">
                      {p.body}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
