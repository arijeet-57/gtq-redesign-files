"use client";

import { motion } from "framer-motion";

const COLS = [
  {
    h: "Company",
    items: [
      { label: "About", href: "#about" },
      { label: "Mission", href: "#why" },
      { label: "Careers", href: "#contact" },
      { label: "Press kit", href: "#contact" },
    ],
  },
  {
    h: "Product",
    items: [
      { label: "Mbotics MB-07", href: "#mbotics" },
      { label: "Operator console", href: "#operator" },
      { label: "Technology stack", href: "#technology" },
      { label: "Applications", href: "#applications" },
    ],
  },
  {
    h: "Resources",
    items: [
      { label: "Datasheet (PDF)", href: "#mbotics" },
      { label: "Field reports", href: "#contact" },
      { label: "Compliance", href: "#contact" },
      { label: "News & media", href: "#contact" },
    ],
  },
  {
    h: "Contact",
    items: [
      { label: "procurement@gtqdefencesystems.com", href: "mailto:procurement@gtqdefencesystems.com" },
      { label: "partnerships@gtqdefencesystems.com", href: "mailto:partnerships@gtqdefencesystems.com" },
      { label: "press@gtqdefencesystems.com", href: "mailto:press@gtqdefencesystems.com" },
      { label: "LinkedIn", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-bone-200 bg-bone-50 pt-20 dark:border-ink-700 dark:bg-ink-950">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Top — wordmark + mission */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
          className="grid grid-cols-1 gap-10 border-b border-bone-200 pb-12 lg:grid-cols-12 dark:border-ink-700"
        >
          <div className="lg:col-span-5">
            <a href="#" className="inline-flex items-center gap-3" aria-label="GTQ Defence Systems home">
              <span className="grid h-8 w-8 place-items-center rounded-sm bg-ink-950 font-mono text-[11px] tracking-widish text-bone-100 dark:bg-bone-200 dark:text-ink-950">
                GTQ
              </span>
              <span className="font-display text-[24px] leading-none tracking-tightish text-ink-950 dark:text-bone-100">
                GTQ Defence Systems
              </span>
            </a>
            <p className="mt-5 max-w-md text-[14px] leading-relaxed text-bone-700 dark:text-bone-400">
              Indigenous defence robotics from India. Build to Protect — the platform enters,
              the operator stays safe.
            </p>
            <div className="mt-6 flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-widish text-bone-500">
              <span className="inline-block h-2 w-3 bg-[#FF9933]/80" aria-hidden="true" />
              <span className="inline-block h-2 w-3 bg-bone-300 dark:bg-bone-400" aria-hidden="true" />
              <span className="inline-block h-2 w-3 bg-[#138808]/80" aria-hidden="true" />
              <span className="ml-2">Designed & assembled in India</span>
            </div>
          </div>

          {/* Cols */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-7 lg:grid-cols-4">
            {COLS.map((col) => (
              <div key={col.h}>
                <p className="font-mono text-[10.5px] uppercase tracking-widish text-bone-500">
                  {col.h}
                </p>
                <ul role="list" className="mt-4 space-y-3">
                  {col.items.map((it) => (
                    <li key={it.label}>
                      <a
                        href={it.href}
                        className="text-[13px] text-bone-700 transition-colors duration-200 ease-crisp hover:text-hazard dark:text-bone-300 dark:hover:text-hazard"
                      >
                        {it.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Newsletter strip */}
        <div className="flex flex-col gap-4 border-b border-bone-200 py-8 sm:flex-row sm:items-center sm:justify-between dark:border-ink-700">
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-widish text-bone-500">
              Defence-tech briefings · occasional
            </p>
            <p className="mt-1 text-[14px] text-ink-950 dark:text-bone-200">
              Quarterly notes from the field. No hype, no spam.
            </p>
          </div>
          <form
            className="flex w-full max-w-md items-center gap-2"
            onSubmit={(e) => e.preventDefault()}
          >
            <label htmlFor="nl-email" className="sr-only">
              Email
            </label>
            <input
              id="nl-email"
              type="email"
              required
              placeholder="you@unit.in"
              className="h-11 flex-1 rounded-sm border border-bone-200 bg-transparent px-3 text-[13.5px] text-ink-950 placeholder:text-bone-500 focus:border-hazard dark:border-ink-700 dark:text-bone-100"
            />
            <button
              type="submit"
              className="group relative inline-flex h-11 items-center justify-center overflow-hidden rounded-sm border border-hazard/60 bg-hazard/35 px-5 text-[12.5px] font-medium uppercase tracking-widish text-bone-100 backdrop-blur-xl transition-all duration-300 ease-crisp hover:border-hazard/80 hover:bg-hazard/55"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
              />
              <span className="relative z-10">Subscribe</span>
            </button>
          </form>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col items-start justify-between gap-3 py-8 font-mono text-[11px] uppercase tracking-widish text-bone-500 sm:flex-row sm:items-center">
          <p>© 2025–2026 GTQ Defence Systems Pvt. Ltd. · All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href="#" className="hover:text-hazard">Privacy</a>
            <a href="#" className="hover:text-hazard">Terms</a>
            <a href="#" className="hover:text-hazard">Compliance</a>
            <span>CIN · [open]</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
