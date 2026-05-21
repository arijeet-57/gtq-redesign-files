"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function CTABand() {
  return (
    <section
      id="contact"
      aria-labelledby="cta-heading"
      className="relative overflow-hidden py-24 sm:py-28"
    >
      {/* Background tint */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-bone-50 dark:bg-ink-950"
      />
      {/* Diagonal hairline grid as decoration */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.06] dark:opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(45deg, currentColor 1px, transparent 1px), linear-gradient(-45deg, currentColor 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          color: "var(--text)",
        }}
      />
      {/* Hazard glow */}
      <div
        aria-hidden="true"
        className="absolute -bottom-32 left-1/2 h-72 w-[60%] -translate-x-1/2 rounded-full bg-hazard/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative overflow-hidden rounded-sm border border-bone-200 bg-bone-50/60 p-8 backdrop-blur-md sm:p-12 lg:p-16 dark:border-ink-700 dark:bg-ink-900/40"
        >
          <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widish text-bone-500">
            <span className="inline-block h-px w-8 bg-hazard" aria-hidden="true" />
            Request a briefing
          </p>
          <h2
            id="cta-heading"
            className="mt-5 max-w-3xl font-display text-[36px] leading-[1.04] tracking-tightish text-ink-950 sm:text-[52px] lg:text-[64px] dark:text-bone-100"
          >
            Operating in a hostile or hazardous environment? Let&apos;s talk.
          </h2>
          <p className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-bone-700 dark:text-bone-400">
            We respond to procurement, partnership and press enquiries within two working days.
            Defence buyers can route through a dedicated procurement line.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <motion.a
              href="mailto:procurement@gtqdefencesystems.com"
              whileTap={{ scale: 0.97 }}
              className="group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-sm border border-hazard/60 bg-hazard/35 px-7 text-[13.5px] font-medium tracking-tightish text-bone-100 shadow-[0_8px_30px_-12px_rgba(255,106,44,0.55)] backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 ease-crisp hover:border-hazard/80 hover:bg-hazard/55"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-crisp group-hover:translate-x-[300%]"
              />
              <span className="relative z-10">Procurement enquiry</span>
              <ArrowRight
                size={16}
                strokeWidth={1.75}
                className="relative z-10 transition-transform duration-200 ease-crisp group-hover:translate-x-0.5"
              />
            </motion.a>
            <motion.a
              href="mailto:partnerships@gtqdefencesystems.com"
              whileTap={{ scale: 0.97 }}
              className="group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-sm border border-white/20 bg-white/10 px-7 text-[13.5px] font-medium tracking-tightish text-ink-950 backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 ease-crisp hover:border-white/35 hover:bg-white/20 dark:border-white/15 dark:bg-white/[0.06] dark:text-bone-100 dark:hover:border-white/25 dark:hover:bg-white/[0.12]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent"
              />
              <span className="relative z-10">Partnerships</span>
            </motion.a>
            <a
              href="mailto:press@gtqdefencesystems.com"
              className="ml-1 text-[13px] font-medium text-bone-700 underline decoration-bone-300 underline-offset-4 transition-colors duration-200 ease-crisp hover:text-hazard hover:decoration-hazard dark:text-bone-400 dark:decoration-ink-600"
            >
              Press enquiries →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
