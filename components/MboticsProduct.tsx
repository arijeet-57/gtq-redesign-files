"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const SPECS = [
  { k: "Height", v: "4.2 m" },
  { k: "Mass", v: "1,200 kg" },
  { k: "Top speed", v: "60 km/h" },
  { k: "Operating range", v: "12 km" },
  { k: "Control", v: "Remote · MR" },
  { k: "Power", v: "Hot-swap pack" },
];

/**
 * Each component points to a position on one of the four orthographic views
 * in /sides.png. Coordinates are % of the image bounding box, where the four
 * bots roughly occupy the columns:
 *   View 1 (front-ish)   ~12% — 25%
 *   View 2 (side)        ~28% — 45%
 *   View 3 (rear)        ~55% — 72%
 *   View 4 (alt-side)    ~75% — 92%
 */
type Component = {
  id: string;
  label: string;
  view: string;
  detail: string;
  top: number; // %
  left: number; // %
  anchor: "left" | "right";
};

const COMPONENTS: Component[] = [
  {
    id: "sensor",
    label: "Sensor suite",
    view: "Front view",
    detail: "Fused stereo MR, LiDAR and thermal — the operator's primary perception layer.",
    top: 13,
    left: 12,
    anchor: "right",
  },
  {
    id: "arm",
    label: "Arm payload",
    view: "Front view",
    detail: "Modular manipulator mount. Profile swaps for rifle, breach tool or recovery hook.",
    top: 50,
    left: 5,
    anchor: "right",
  },
  {
    id: "power",
    label: "Power unit",
    view: "Side view",
    detail: "Hot-swap cell housed in the lower torso bay. Six-hour mission profile.",
    top: 50,
    left: 39,
    anchor: "right",
  },
  {
    id: "leg",
    label: "Leg actuator",
    view: "Front view",
    detail: "Closed-loop hydraulic-electric hybrid. 60 km/h sustained on graded terrain.",
    top: 82,
    left: 17,
    anchor: "right",
  },
  {
    id: "comms",
    label: "Comms antenna",
    view: "Rear view",
    detail: "Mesh radio with millisecond fallback to a pre-briefed safe-state.",
    top: 14,
    left: 60,
    anchor: "left",
  },
  {
    id: "armour",
    label: "Composite armour",
    view: "Alt-side view",
    detail: "Aramid-layered shell. Sustains rifle-calibre impact while protecting the avionics bay.",
    top: 40,
    left: 88,
    anchor: "left",
  },
];

export function MboticsProduct() {
  const [activeId, setActiveId] = useState<string | null>(COMPONENTS[0].id);
  const active = COMPONENTS.find((c) => c.id === activeId) ?? null;

  return (
    <section
      id="mbotics"
      aria-labelledby="mbotics-heading"
      className="relative py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widish text-bone-500"
            >
              <span className="inline-block h-px w-8 bg-hazard" aria-hidden="true" />
              The platform · MB-07
            </motion.p>
            <motion.h2
              id="mbotics-heading"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.05, ease: [0.2, 0.8, 0.2, 1] }}
              className="mt-5 font-display text-[40px] leading-[1.04] tracking-tightish text-ink-950 sm:text-[56px] lg:text-[68px] dark:text-bone-100"
            >
              Meet Mbotics.
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="max-w-md text-[15.5px] leading-relaxed text-bone-700 dark:text-bone-400"
          >
            A four-metre humanoid built for breach, recce and recovery in places a soldier
            should not be sent. Modular by design, hardened against the field.
          </motion.p>
        </div>

        {/* Four-view image with interactive hotspots driven by the chips below */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.85, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative mt-14 sm:mt-16"
        >
          <div className="relative mx-auto aspect-[16/9] w-full max-w-[1100px]">
            <Image
              src="/sides.png"
              alt="Mbotics MB-07 multi-view orthographic — four angles showing the platform's silhouette, joint articulation and panel layout."
              fill
              sizes="(min-width: 1280px) 1100px, 100vw"
              className="relative select-none object-contain object-center"
              style={{ mixBlendMode: "screen" }}
            />

            {/* Hotspot dot — appears at the active component's position */}
            <AnimatePresence>
              {active && (
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, scale: 0.4 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.4 }}
                  transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
                  style={{ top: `${active.top}%`, left: `${active.left}%` }}
                  className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2"
                >
                  {/* Pulsing ping */}
                  <span
                    aria-hidden="true"
                    className="absolute -inset-3 animate-ping rounded-full bg-hazard/40"
                  />
                  {/* Solid dot */}
                  <span
                    aria-hidden="true"
                    className="relative block h-3.5 w-3.5 rounded-full bg-hazard ring-4 ring-hazard/30 shadow-[0_0_18px_rgba(255,106,44,0.85)]"
                  />
                  {/* Crosshair lines */}
                  <svg
                    aria-hidden="true"
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-hazard"
                    width="80"
                    height="80"
                    viewBox="0 0 80 80"
                  >
                    <g fill="none" stroke="currentColor" strokeWidth="1" strokeOpacity="0.6">
                      <line x1="40" y1="6" x2="40" y2="22" />
                      <line x1="40" y1="58" x2="40" y2="74" />
                      <line x1="6" y1="40" x2="22" y2="40" />
                      <line x1="58" y1="40" x2="74" y2="40" />
                    </g>
                  </svg>

                  {/* Label card */}
                  <motion.div
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.25 }}
                    className={`absolute top-1/2 hidden w-[220px] -translate-y-1/2 rounded-sm border border-white/15 bg-ink-950/75 p-3 backdrop-blur-md sm:block ${
                      active.anchor === "right" ? "left-8" : "right-8"
                    }`}
                  >
                    <p className="font-mono text-[10px] uppercase tracking-widish text-hazard">
                      {active.label} · {active.view}
                    </p>
                    <p className="mt-1.5 text-[12px] leading-snug text-bone-200">
                      {active.detail}
                    </p>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mono caption pinned below the image */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 font-mono text-[10.5px] uppercase tracking-widish text-bone-500">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-hazard" aria-hidden="true" />
              Datasheet · MB-07 · Rev 03
              {active && (
                <span className="ml-2 text-hazard">
                  · INSPECT · {active.label.toUpperCase()}
                </span>
              )}
            </span>
            <span>Fig. 03 — General arrangement · Scale 1:60</span>
          </div>
        </motion.div>

        {/* Contents — below the image */}
        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Spec table */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-[10.5px] uppercase tracking-widish text-bone-500">
              Specifications
            </p>
            <dl className="mt-4 grid grid-cols-1 divide-y divide-bone-200 border-y border-bone-200 sm:grid-cols-2 sm:divide-y-0 sm:divide-x dark:divide-ink-700 dark:border-ink-700">
              {[SPECS.slice(0, 3), SPECS.slice(3, 6)].map((col, ci) => (
                <div key={ci} className="sm:px-0">
                  {col.map((s) => (
                    <motion.div
                      key={s.k}
                      initial={{ opacity: 0, x: 8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.4 }}
                      className="flex items-baseline justify-between border-b border-bone-200 px-2 py-4 last:border-b-0 sm:px-5 dark:border-ink-700"
                    >
                      <dt className="font-mono text-[11px] uppercase tracking-widish text-bone-500">
                        {s.k}
                      </dt>
                      <dd className="text-[15px] font-medium tracking-tightish text-ink-950 dark:text-bone-100">
                        {s.v}
                      </dd>
                    </motion.div>
                  ))}
                </div>
              ))}
            </dl>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-widish text-bone-500">
              Indicative · validated against MIL-STD-810
            </p>
          </motion.div>

          {/* Components — clickable, drive the hotspot above */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.05, ease: [0.2, 0.8, 0.2, 1] }}
            className="lg:col-span-5"
          >
            <div className="flex items-center justify-between">
              <p className="font-mono text-[10.5px] uppercase tracking-widish text-bone-500">
                Main components
              </p>
              <p className="font-mono text-[10px] uppercase tracking-widish text-bone-500">
                Click to inspect ↑
              </p>
            </div>
            <ul role="list" className="mt-4 grid grid-cols-2 gap-3">
              {COMPONENTS.map((c, i) => {
                const isActive = c.id === activeId;
                return (
                  <li key={c.id}>
                    <motion.button
                      type="button"
                      onClick={() => {
                        setActiveId((cur) => (cur === c.id ? null : c.id));
                        // Scroll the image into view on small screens so the dot is visible
                        if (typeof window !== "undefined" && window.innerWidth < 1024) {
                          document
                            .getElementById("mbotics")
                            ?.scrollIntoView({ behavior: "smooth", block: "start" });
                        }
                      }}
                      aria-pressed={isActive}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ delay: 0.05 * i, duration: 0.4 }}
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.97 }}
                      className={`group relative flex w-full items-center gap-3 overflow-hidden rounded-sm border px-4 py-3 text-left transition-all duration-300 ease-crisp ${
                        isActive
                          ? "border-hazard/70 bg-hazard/15 shadow-[0_8px_28px_-14px_rgba(255,106,44,0.6)]"
                          : "border-bone-200 bg-bone-50/40 hover:border-hazard hover:bg-bone-50 dark:border-ink-700 dark:bg-ink-900/40 dark:hover:bg-ink-900"
                      }`}
                    >
                      <span
                        className={`font-mono text-[10px] uppercase tracking-widish ${
                          isActive ? "text-hazard" : "text-bone-500 group-hover:text-hazard"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`text-[13px] font-medium ${
                          isActive
                            ? "text-ink-950 dark:text-bone-100"
                            : "text-ink-950 dark:text-bone-200"
                        }`}
                      >
                        {c.label}
                      </span>

                      {/* Active dot indicator on the chip */}
                      {isActive && (
                        <motion.span
                          layoutId="active-dot-chip"
                          aria-hidden="true"
                          className="ml-auto inline-flex items-center gap-1.5"
                        >
                          <span className="relative grid h-2 w-2 place-items-center">
                            <span className="absolute h-full w-full animate-ping rounded-full bg-hazard/60" />
                            <span className="relative h-2 w-2 rounded-full bg-hazard" />
                          </span>
                        </motion.span>
                      )}
                    </motion.button>
                  </li>
                );
              })}
            </ul>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-widish text-bone-500">
              {active
                ? `Showing · ${active.label} on ${active.view}`
                : "Click any component to locate it on the platform"}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
