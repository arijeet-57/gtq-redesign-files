"use client";

import { motion } from "framer-motion";
import { Eye, Zap, ShieldCheck } from "lucide-react";

const FEATURES = [
  {
    n: "01",
    icon: Eye,
    title: "See further",
    body:
      "MR sensor fusion stitches LiDAR, thermal and multispectral feeds into a single operator overlay. The reticle sees what the soldier cannot.",
  },
  {
    n: "02",
    icon: Zap,
    title: "Decide faster",
    body:
      "Operator-in-the-loop teleoperation keeps human judgement at the centre. Sub-50 ms link latency, supervised autonomy where it earns trust.",
  },
  {
    n: "03",
    icon: ShieldCheck,
    title: "Stay protected",
    body:
      "The platform enters the breach, the operator stays kilometres away. Build to Protect is engineered into every layer of the stack.",
  },
];

export function FeatureCards() {
  return (
    <section
      id="why"
      aria-labelledby="why-heading"
      className="relative py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
          className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10"
        >
          <div className="lg:col-span-5">
            <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widish text-bone-500">
              <span className="inline-block h-px w-8 bg-hazard" aria-hidden="true" />
              MR + Robotics
            </p>
            <h2
              id="why-heading"
              className="mt-5 font-display text-[36px] leading-[1.05] tracking-tightish text-ink-950 sm:text-[48px] lg:text-[56px] dark:text-bone-100"
            >
              The fusion that makes the platform safer than its parts.
            </h2>
            <p className="mt-6 max-w-md text-[15.5px] leading-relaxed text-bone-700 dark:text-bone-400">
              Mixed reality is not a screen on the operator&apos;s face. It is the layer that turns the
              robot&apos;s sensors into intuition — and the operator&apos;s intuition into precise,
              recoverable action.
            </p>
          </div>

          <ul role="list" className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-1">
            {FEATURES.map((f, i) => (
              <motion.li
                key={f.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: 0.08 * i, duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                whileHover={{ y: -4 }}
                className="group relative flex items-start gap-5 rounded-sm border border-bone-200 bg-bone-50/40 p-6 transition-colors duration-300 ease-crisp hover:border-hazard hover:bg-bone-50 sm:p-7 dark:border-ink-700 dark:bg-ink-900/40 dark:hover:border-hazard dark:hover:bg-ink-900"
              >
                {/* number rail */}
                <div className="flex shrink-0 flex-col items-start gap-3">
                  <span className="font-mono text-[10.5px] uppercase tracking-widish text-bone-500">
                    {f.n}
                  </span>
                  <span className="grid h-10 w-10 place-items-center rounded-sm border border-bone-200 text-ink-950 transition-colors duration-300 ease-crisp group-hover:border-hazard group-hover:text-hazard dark:border-ink-700 dark:text-bone-200">
                    <f.icon size={18} strokeWidth={1.5} />
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-[24px] leading-tight text-ink-950 sm:text-[28px] dark:text-bone-100">
                    {f.title}
                  </h3>
                  <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-bone-700 dark:text-bone-400">
                    {f.body}
                  </p>
                </div>

                {/* hover rule */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-6 bottom-0 h-px origin-left scale-x-0 bg-hazard transition-transform duration-300 ease-crisp group-hover:scale-x-100"
                />
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
