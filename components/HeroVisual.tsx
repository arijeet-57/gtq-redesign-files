"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

/**
 * MR operator POV visual — pure SVG so it ships ~0 KB of raster + scales perfectly.
 * A subtle HUD reticle tracks the cursor across the frame.
 */
export function HeroVisual() {
  const wrap = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 120, damping: 18, mass: 0.4 });
  const sy = useSpring(my, { stiffness: 120, damping: 18, mass: 0.4 });
  const cx = useTransform(sx, (v) => `${v * 100}%`);
  const cy = useTransform(sy, (v) => `${v * 100}%`);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      mx.set((e.clientX - r.left) / r.width);
      my.set((e.clientY - r.top) / r.height);
    };
    const onLeave = () => {
      mx.set(0.5);
      my.set(0.5);
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [mx, my]);

  return (
    <motion.div
      ref={wrap}
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1], delay: 0.2 }}
      className="relative aspect-[5/6] w-full overflow-hidden rounded-sm border border-bone-200 bg-bone-100 sm:aspect-[4/5] dark:border-ink-700 dark:bg-ink-900"
      aria-label="Mbotics MR operator point-of-view, illustrative"
      role="img"
    >
      {/* Depth grid */}
      <svg
        className="absolute inset-0 h-full w-full text-bone-400/35 dark:text-bone-500/20"
        aria-hidden="true"
      >
        <defs>
          <pattern id="grid-sm" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </pattern>
          <radialGradient id="vignette" cx="50%" cy="50%" r="70%">
            <stop offset="60%" stopColor="black" stopOpacity="0" />
            <stop offset="100%" stopColor="black" stopOpacity="0.6" />
          </radialGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-sm)" />
        <rect width="100%" height="100%" fill="url(#vignette)" />
      </svg>

      {/* Subject — humanoid silhouette in profile */}
      <svg
        viewBox="0 0 400 480"
        className="absolute inset-0 h-full w-full text-ink-950 dark:text-bone-200"
        aria-hidden="true"
        preserveAspectRatio="xMidYMax meet"
      >
        {/* shadow under feet */}
        <ellipse cx="200" cy="455" rx="78" ry="6" className="fill-current opacity-15" />
        {/* torso */}
        <path
          d="M155 175 L245 175 L255 290 L240 360 L210 360 L205 320 L195 320 L190 360 L160 360 L145 290 Z"
          className="fill-current opacity-90"
        />
        {/* head / visor */}
        <rect x="172" y="115" width="56" height="58" rx="6" className="fill-current opacity-95" />
        <rect x="180" y="132" width="40" height="14" rx="2" fill="#FF6A2C" opacity="0.85" />
        {/* arms */}
        <path
          d="M150 188 L120 240 L118 320 L132 322 L138 252 L160 210 Z"
          className="fill-current opacity-85"
        />
        <path
          d="M250 188 L280 240 L282 320 L268 322 L262 252 L240 210 Z"
          className="fill-current opacity-85"
        />
        {/* legs */}
        <path d="M165 360 L160 450 L188 450 L195 360 Z" className="fill-current opacity-90" />
        <path d="M235 360 L240 450 L212 450 L205 360 Z" className="fill-current opacity-90" />
        {/* neckline / sensor strip */}
        <rect x="172" y="168" width="56" height="4" className="fill-current opacity-60" />
      </svg>

      {/* Tracking reticle (follows cursor) */}
      <motion.div
        style={{ left: cx, top: cy }}
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
        aria-hidden="true"
      >
        <svg width="120" height="120" viewBox="0 0 120 120" className="text-hazard">
          <g fill="none" stroke="currentColor" strokeWidth="1">
            {/* corner brackets */}
            <path d="M10 26 V10 H26" />
            <path d="M94 10 H110 V26" />
            <path d="M110 94 V110 H94" />
            <path d="M26 110 H10 V94" />
            {/* crosshair */}
            <line x1="60" y1="44" x2="60" y2="56" />
            <line x1="60" y1="64" x2="60" y2="76" />
            <line x1="44" y1="60" x2="56" y2="60" />
            <line x1="64" y1="60" x2="76" y2="60" />
            <circle cx="60" cy="60" r="22" strokeOpacity="0.35" />
          </g>
        </svg>
      </motion.div>

      {/* HUD chrome — corners */}
      <div className="pointer-events-none absolute inset-3 sm:inset-4" aria-hidden="true">
        <Corner className="absolute left-0 top-0" />
        <Corner className="absolute right-0 top-0 rotate-90" />
        <Corner className="absolute bottom-0 right-0 rotate-180" />
        <Corner className="absolute bottom-0 left-0 -rotate-90" />
      </div>

      {/* Telemetry strip */}
      <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-end justify-between font-mono text-[10px] uppercase tracking-widish text-ink-950/70 sm:inset-x-4 sm:bottom-4 sm:text-[11px] dark:text-bone-400/80">
        <div className="flex flex-col gap-0.5">
          <span>OP-LINK · 38 ms</span>
          <span className="text-hazard">MR · ENGAGED</span>
        </div>
        <div className="flex flex-col items-end gap-0.5">
          <span>LAT 12.97° N</span>
          <span>LON 77.59° E</span>
        </div>
      </div>

      {/* Top status bar */}
      <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-widish text-ink-950/70 sm:inset-x-4 sm:top-4 sm:text-[11px] dark:text-bone-400/80">
        <span>MBOTICS · UNIT 07</span>
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-hazard" />
          REC
        </span>
      </div>
    </motion.div>
  );
}

function Corner({ className = "" }: { className?: string }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 22 22"
      className={`text-ink-950/60 dark:text-bone-200/70 ${className}`}
      aria-hidden="true"
    >
      <path d="M1 10 V1 H10" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
