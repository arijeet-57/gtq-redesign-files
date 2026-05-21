"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  Crosshair,
  Mountain,
  Bomb,
  ShieldAlert,
  Wind,
  Heart,
  HardHat,
  Flame,
  Atom,
  PickaxeIcon,
  Droplets,
  Construction,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Tab = "defence" | "industrial";

const USE_CASES: Record<
  Tab,
  { icon: LucideIcon; title: string; body: string }[]
> = {
  defence: [
    {
      icon: Crosshair,
      title: "Counter-terror · CQB",
      body: "Room-by-room clearance in built environments. The robot is the first profile through the door.",
    },
    {
      icon: Mountain,
      title: "Tunnel & cave recce",
      body: "GPS-denied subsurface mapping with MR overlays piped back to the section commander.",
    },
    {
      icon: Bomb,
      title: "IED · EOD approach",
      body: "Reach, identify and stage the disposal — the operator never enters the cordon.",
    },
    {
      icon: ShieldAlert,
      title: "Perimeter & patrol",
      body: "Persistent recce on the unit boundary. Frees soldiers from low-intent overwatch.",
    },
    {
      icon: Wind,
      title: "CBRN reconnaissance",
      body: "Sensors built for nuclear, biological and chemical environments — the robot stays, the team withdraws.",
    },
    {
      icon: Heart,
      title: "Casualty evac assist",
      body: "Reach the casualty under fire. Stabilise, drag, hand off to combat medics.",
    },
  ],
  industrial: [
    {
      icon: HardHat,
      title: "Confined-space inspection",
      body: "Refineries, pipelines, storage tanks. Inspections without a permit-to-enter.",
    },
    {
      icon: Droplets,
      title: "Hazardous material handling",
      body: "Move, sample and contain chemical loads with operator judgement, never operator exposure.",
    },
    {
      icon: Flame,
      title: "Post-incident assessment",
      body: "First-pass survey of fire, blast and chemical spill sites before humans re-enter.",
    },
    {
      icon: Atom,
      title: "High-radiation environments",
      body: "Nuclear and medical isotope facilities — extended dwell where humans cannot.",
    },
    {
      icon: PickaxeIcon,
      title: "Mine inspection",
      body: "Underground shaft and stope inspection with low-light and gas-aware sensing.",
    },
    {
      icon: Construction,
      title: "Heavy-civil safety",
      body: "Bridges, towers, demolition zones — pre-occupancy structural recce.",
    },
  ],
};

export function Applications() {
  const [tab, setTab] = useState<Tab>("defence");

  return (
    <section
      id="applications"
      aria-labelledby="apps-heading"
      className="relative py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widish text-bone-500"
            >
              <span className="inline-block h-px w-8 bg-hazard" aria-hidden="true" />
              Where Mbotics works
            </motion.p>
            <motion.h2
              id="apps-heading"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.05, ease: [0.2, 0.8, 0.2, 1] }}
              className="mt-5 font-display text-[36px] leading-[1.05] tracking-tightish text-ink-950 sm:text-[48px] lg:text-[56px] dark:text-bone-100"
            >
              Two missions. <span className="text-hazard">One platform.</span>
            </motion.h2>
          </div>

          {/* Tab switcher */}
          <div
            role="tablist"
            aria-label="Application domains"
            className="relative inline-flex self-start rounded-sm border border-bone-200 bg-bone-50/40 p-1 backdrop-blur-md dark:border-ink-700 dark:bg-ink-900/40"
          >
            {(["defence", "industrial"] as Tab[]).map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={tab === t}
                aria-controls={`panel-${t}`}
                id={`tab-${t}`}
                onClick={() => setTab(t)}
                className="relative z-10 inline-flex h-9 items-center justify-center px-5 text-[12.5px] font-medium uppercase tracking-widish text-bone-700 transition-colors duration-200 ease-crisp aria-selected:text-bone-100 dark:text-bone-400"
              >
                {tab === t && (
                  <motion.span
                    layoutId="tab-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-sm border border-hazard/60 bg-hazard/35 shadow-[0_6px_22px_-12px_rgba(255,106,44,0.55)] backdrop-blur-xl"
                    aria-hidden="true"
                  />
                )}
                <span className="relative">{t === "defence" ? "Defence" : "Industrial"}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Cards grid */}
        <div
          id={`panel-${tab}`}
          role="tabpanel"
          aria-labelledby={`tab-${tab}`}
          className="mt-12"
        >
          <AnimatePresence mode="wait">
            <motion.ul
              key={tab}
              role="list"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
              className="grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-bone-200 bg-bone-200 sm:grid-cols-2 lg:grid-cols-3 dark:border-ink-700 dark:bg-ink-700"
            >
              {USE_CASES[tab].map((u, i) => (
                <motion.li
                  key={u.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.4 }}
                  whileHover={{ y: -3 }}
                  className="group flex flex-col gap-4 bg-bone-50 p-6 transition-colors duration-300 ease-crisp hover:bg-bone-100 sm:p-7 dark:bg-ink-950 dark:hover:bg-ink-900"
                >
                  <div className="flex items-start justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-sm border border-bone-200 text-ink-950 transition-colors duration-300 ease-crisp group-hover:border-hazard group-hover:text-hazard dark:border-ink-700 dark:text-bone-200">
                      <u.icon size={18} strokeWidth={1.5} />
                    </span>
                    <span className="font-mono text-[10.5px] uppercase tracking-widish text-bone-500">
                      {tab === "defence" ? "DEF" : "IND"}/{String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="text-[16px] font-medium tracking-tightish text-ink-950 dark:text-bone-100">
                    {u.title}
                  </h3>
                  <p className="text-[13.5px] leading-relaxed text-bone-700 dark:text-bone-400">
                    {u.body}
                  </p>
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
