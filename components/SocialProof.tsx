"use client";

import { motion } from "framer-motion";

/**
 * Affiliation strip — context file §10 explicitly says: don't display a logo
 * you can't justify. So this renders as TYPESET wordmarks (verifiable, swap to
 * SVG logos once partnerships are confirmed) with a clear "engaged with" frame.
 */
const PARTNERS = [
  "iDEX",
  "DRDO",
  "Make in India",
  "DefExpo",
  "MoD · India",
  "Atmanirbhar Bharat",
];

export function SocialProof() {
  return (
    <section
      aria-label="Ecosystem and affiliations"
      className="relative border-y border-bone-200 bg-bone-50/60 py-12 sm:py-14 dark:border-ink-700 dark:bg-ink-900/40"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
          className="flex flex-col items-center gap-8 sm:gap-10"
        >
          <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widish text-bone-500">
            <span className="inline-block h-px w-6 bg-hazard" aria-hidden="true" />
            Aligned with India&apos;s defence ecosystem
            <span className="inline-block h-px w-6 bg-hazard" aria-hidden="true" />
          </p>

          <ul
            role="list"
            className="grid w-full grid-cols-2 items-center gap-x-6 gap-y-7 sm:grid-cols-3 lg:grid-cols-6"
          >
            {PARTNERS.map((p, i) => (
              <motion.li
                key={p}
                initial={{ opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: 0.05 * i, duration: 0.4 }}
                className="group relative flex items-center justify-center"
              >
                <span className="font-display text-[19px] tracking-tightish text-bone-700 transition-colors duration-200 ease-crisp group-hover:text-ink-950 sm:text-[22px] dark:text-bone-400 dark:group-hover:text-bone-100">
                  {p}
                </span>
              </motion.li>
            ))}
          </ul>

          <p className="max-w-xl text-center font-mono text-[10.5px] uppercase tracking-widish text-bone-500">
            Programme alignment shown for context · formal affiliations on request
          </p>
        </motion.div>
      </div>
    </section>
  );
}
