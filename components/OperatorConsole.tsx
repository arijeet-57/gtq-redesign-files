"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";

export function OperatorConsole() {
  const [lightbox, setLightbox] = useState(false);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setLightbox(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  return (
    <>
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
                    <span aria-hidden="true" className="mt-2 inline-block h-1.5 w-1.5 shrink-0 bg-hazard" />
                    {line}
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Image with glow + click-to-zoom */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
              className="relative mx-auto w-full max-w-[600px] lg:col-span-7"
            >
              {/* Green glow blob behind the image */}
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 translate-y-4 scale-90 rounded-full blur-3xl"
                style={{ background: "radial-gradient(ellipse at center, rgba(74,222,128,0.22) 0%, rgba(34,197,94,0.10) 50%, transparent 75%)" }}
              />

              {/* Clickable image container */}
              <button
                type="button"
                onClick={() => setLightbox(true)}
                aria-label="View headset image fullscreen"
                className="group relative block w-full cursor-zoom-in overflow-hidden rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-hazard"
              >
                <Image
                  src="/headset.png"
                  alt="Mbotics operator headset — MR console HG-02"
                  width={1200}
                  height={900}
                  className="w-full object-cover transition-transform duration-500 ease-crisp group-hover:scale-[1.03]"
                />
                {/* Zoom hint overlay */}
                <span className="absolute inset-0 flex items-center justify-center bg-ink-950/0 transition-colors duration-300 group-hover:bg-ink-950/30">
                  <span className="flex items-center gap-2 rounded-sm border border-white/30 bg-ink-950/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widish text-bone-200 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                    <ZoomIn size={12} strokeWidth={1.5} />
                    Expand
                  </span>
                </span>
              </button>

              <p className="mt-4 text-center font-mono text-[10.5px] uppercase tracking-widish text-bone-500">
                Fig. 04 — Operator headgear · HG-02
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[9998] flex items-center justify-center p-4 sm:p-10"
            onClick={() => setLightbox(false)}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-ink-950/92 backdrop-blur-md" />

            {/* Green glow inside lightbox */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-0"
              style={{ background: "radial-gradient(ellipse at center, rgba(74,222,128,0.10) 0%, transparent 65%)" }}
            />

            {/* Image */}
            <motion.div
              initial={{ scale: 0.88, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 12 }}
              transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
              className="relative z-10 w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Corner brackets */}
              {["top-0 left-0 border-t border-l", "top-0 right-0 border-t border-r", "bottom-0 left-0 border-b border-l", "bottom-0 right-0 border-b border-r"].map((cls, i) => (
                <span key={i} aria-hidden="true" className={`absolute h-6 w-6 border-green-400/50 ${cls}`} />
              ))}

              <Image
                src="/headset.png"
                alt="Mbotics operator headset — MR console HG-02"
                width={1920}
                height={1440}
                className="w-full rounded-sm object-contain"
                priority
              />

              <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-widish text-bone-600">
                Fig. 04 — Operator headgear · HG-02 · click outside to close
              </p>
            </motion.div>

            {/* Close button */}
            <button
              type="button"
              onClick={() => setLightbox(false)}
              aria-label="Close"
              className="absolute right-5 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-sm border border-white/15 text-bone-400 transition-colors duration-150 hover:border-white/30 hover:text-white sm:right-8 sm:top-8"
            >
              <X size={16} strokeWidth={1.5} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
