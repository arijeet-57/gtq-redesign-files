"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const BOOT_LINES = [
  { t: 700,  msg: "BOOT SEQUENCE INITIATED" },
  { t: 1600, msg: "SENSOR ARRAY ONLINE" },
  { t: 2600, msg: "MR OVERLAY CALIBRATED" },
  { t: 3600, msg: "OPERATOR LINK ESTABLISHED" },
  { t: 4400, msg: "MBOTICS PLATFORM READY" },
];

const LAST_MSG = BOOT_LINES[BOOT_LINES.length - 1].msg;

interface Props {
  onDone: () => void;
}

export function LoadingScreen({ onDone }: Props) {
  const [visible, setVisible] = useState<string[]>([]);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    BOOT_LINES.forEach(({ t, msg }) => {
      timers.push(setTimeout(() => setVisible((p) => [...p, msg]), t));
    });

    // trigger parent dismiss after 5 s; exit animation runs for 0.6 s
    timers.push(setTimeout(onDone, 5000));

    return () => timers.forEach(clearTimeout);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-ink-950"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      style={{
        backgroundImage:
          "radial-gradient(circle, rgba(255,106,44,0.045) 1px, transparent 1px)",
        backgroundSize: "36px 36px",
      }}
    >
      {/* ── Corner brackets ── */}
      {[
        "top-6 left-6 border-t-2 border-l-2",
        "top-6 right-6 border-t-2 border-r-2",
        "bottom-6 left-6 border-b-2 border-l-2",
        "bottom-6 right-6 border-b-2 border-r-2",
      ].map((cls, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.05 * i, duration: 0.45, ease: "easeOut" }}
          className={`absolute h-9 w-9 border-hazard/50 ${cls}`}
        />
      ))}

      {/* ── Horizontal scan line ── */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(255,106,44,0.55) 40%, rgba(255,106,44,0.55) 60%, transparent)",
        }}
        initial={{ top: "0%" }}
        animate={{ top: "105%" }}
        transition={{ delay: 0.15, duration: 1.5, ease: "linear" }}
      />

      {/* ── Centre content ── */}
      <div className="flex flex-col items-center">
        {/* Reticle */}
        <motion.div
          initial={{ opacity: 0, scale: 0.75 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative mb-6 flex h-[72px] w-[72px] items-center justify-center"
        >
          {/* Outer spinning arc */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full"
            style={{
              border: "1.5px solid transparent",
              borderTopColor: "rgba(255,106,44,0.85)",
              borderRightColor: "rgba(255,106,44,0.25)",
            }}
          />
          {/* Counter-spinning inner arc */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
            className="absolute inset-[10px] rounded-full"
            style={{
              border: "1px solid transparent",
              borderBottomColor: "rgba(255,106,44,0.6)",
              borderLeftColor: "rgba(255,106,44,0.15)",
            }}
          />
          {/* Static crosshair */}
          <div
            aria-hidden="true"
            className="absolute inset-x-3 top-1/2 h-px -translate-y-1/2 bg-hazard/20"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-3 left-1/2 w-px -translate-x-1/2 bg-hazard/20"
          />
          {/* Pulsing centre dot */}
          <motion.div
            animate={{ opacity: [1, 0.25, 1], scale: [1, 1.4, 1] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            className="h-2 w-2 rounded-full bg-hazard shadow-[0_0_8px_2px_rgba(255,106,44,0.6)]"
          />
        </motion.div>

        {/* Wordmark */}
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="font-mono text-[10.5px] uppercase tracking-[0.28em] text-bone-600"
        >
          GTQ Defence Systems
        </motion.p>

        {/* Display headline */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.68, duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
          className="mt-2 font-display text-[32px] tracking-tightish text-bone-100"
        >
          Build to{" "}
          <motion.span
            initial={{ color: "#E6EAF0" }}
            animate={{ color: "#FF6A2C" }}
            transition={{ delay: 0.9, duration: 0.4 }}
          >
            Protect
          </motion.span>
          .
        </motion.p>

        {/* Progress bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-8 h-[2px] w-56 overflow-hidden rounded-full bg-ink-700"
        >
          <motion.div
            className="h-full rounded-full bg-hazard"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ delay: 0.7, duration: 4.4, ease: "easeInOut" }}
            style={{
              boxShadow: "0 0 8px 1px rgba(255,106,44,0.5)",
            }}
          />
        </motion.div>

        {/* Boot log */}
        <div className="mt-5 w-56 space-y-[5px]">
          <AnimatePresence>
            {visible.map((line) => (
              <motion.p
                key={line}
                initial={{ opacity: 0, x: -10 }}
                animate={{
                  opacity: line === LAST_MSG ? 1 : 0.38,
                  x: 0,
                }}
                transition={{ duration: 0.28 }}
                className={`font-mono text-[9.5px] uppercase tracking-widish ${
                  line === LAST_MSG ? "text-hazard" : "text-bone-700"
                }`}
              >
                <span className="mr-1.5 text-hazard/50">&gt;</span>
                {line}
              </motion.p>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* ── Bottom status strip ── */}
      <div className="absolute bottom-7 inset-x-0 flex items-center justify-center gap-2">
        <motion.span
          animate={{ opacity: [1, 0.1, 1] }}
          transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
          className="h-[5px] w-[5px] rounded-full bg-hazard shadow-[0_0_6px_1px_rgba(255,106,44,0.5)]"
        />
        <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-bone-700">
          Initialising Mbotics Platform
        </span>
      </div>
    </motion.div>
  );
}
