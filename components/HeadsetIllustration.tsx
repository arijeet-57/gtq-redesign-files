"use client";

import { motion } from "framer-motion";

/**
 * Cyberpunk VR headset — generated as an SVG illustration so it ships
 * lightweight, scales perfectly and animates without three.js.
 */
export function HeadsetIllustration() {
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-bone-200 bg-ink-950 dark:border-ink-700">
      {/* Atmospheric backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 38%, rgba(0,229,255,0.18), transparent 55%), radial-gradient(circle at 78% 72%, rgba(255,43,214,0.18), transparent 50%), linear-gradient(180deg, #05060a, #0a0e14)",
        }}
      />
      {/* Hairline grid */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full text-bone-500/12"
      >
        <defs>
          <pattern id="hs-grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M28 0H0V28" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hs-grid)" />
      </svg>

      {/* Neon floor disc */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-[10%] mx-auto h-24 w-[70%] rounded-[50%] opacity-70 blur-2xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,229,255,0.55) 0%, rgba(255,43,214,0.35) 45%, transparent 70%)",
        }}
      />

      {/* Headset SVG — centered */}
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
        className="absolute inset-0 grid place-items-center"
      >
        <motion.svg
          viewBox="0 0 600 480"
          className="h-[80%] w-[90%]"
          aria-label="Mbotics MR operator headset — illustrative"
          role="img"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <defs>
            <linearGradient id="shell" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1b2029" />
              <stop offset="55%" stopColor="#0d1116" />
              <stop offset="100%" stopColor="#05070b" />
            </linearGradient>
            <linearGradient id="shell-hl" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2c3340" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#2c3340" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="visor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0b1a26" />
              <stop offset="50%" stopColor="#020a14" />
              <stop offset="100%" stopColor="#000307" />
            </linearGradient>
            <linearGradient id="cyan-band" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#00E5FF" stopOpacity="0" />
              <stop offset="50%" stopColor="#00E5FF" stopOpacity="1" />
              <stop offset="100%" stopColor="#00E5FF" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="eye-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#9bf3ff" stopOpacity="1" />
              <stop offset="60%" stopColor="#00E5FF" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#00E5FF" stopOpacity="0" />
            </radialGradient>
            <filter id="soft-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" />
            </filter>
            <filter id="hard-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6" />
            </filter>
          </defs>

          {/* Top strap arc */}
          <path
            d="M120 130 C 180 70, 420 70, 480 130"
            stroke="#0b0d12"
            strokeWidth="22"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M120 130 C 180 70, 420 70, 480 130"
            stroke="#00E5FF"
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
            opacity="0.85"
            filter="url(#soft-glow)"
          />

          {/* Back side housings */}
          <rect x="92" y="120" width="56" height="80" rx="14" fill="url(#shell)" />
          <rect x="452" y="120" width="56" height="80" rx="14" fill="url(#shell)" />
          <rect x="100" y="128" width="40" height="6" rx="3" fill="#FF2BD6" filter="url(#soft-glow)" />
          <rect x="460" y="128" width="40" height="6" rx="3" fill="#00E5FF" filter="url(#soft-glow)" />

          {/* Main goggle body */}
          <g>
            {/* Body shadow */}
            <ellipse cx="300" cy="380" rx="180" ry="14" fill="#000" opacity="0.55" filter="url(#hard-glow)" />

            {/* Goggle base shape — rounded wide rectangle */}
            <path
              d="M120 200
                 C 120 160, 160 150, 200 150
                 L 400 150
                 C 440 150, 480 160, 480 200
                 L 480 320
                 C 480 360, 440 380, 380 380
                 L 220 380
                 C 160 380, 120 360, 120 320 Z"
              fill="url(#shell)"
              stroke="#000"
              strokeWidth="1"
            />

            {/* Top highlight strip */}
            <path
              d="M150 158 C 220 152, 380 152, 450 158 L 440 180 C 380 174, 220 174, 160 180 Z"
              fill="url(#shell-hl)"
              opacity="0.9"
            />

            {/* Crown brand bar */}
            <rect x="220" y="166" width="160" height="14" rx="3" fill="#0b0d12" />
            <rect x="232" y="170" width="135" height="2" fill="url(#cyan-band)" filter="url(#soft-glow)" />
            <circle cx="380" cy="173" r="3" fill="#FF2BD6" filter="url(#soft-glow)" />

            {/* Visor frame */}
            <path
              d="M148 218
                 C 200 200, 400 200, 452 218
                 L 452 318
                 C 400 332, 200 332, 148 318 Z"
              fill="url(#visor)"
              stroke="#0a131b"
              strokeWidth="1"
            />
            {/* Visor inner gloss */}
            <path
              d="M160 224 C 220 214, 380 214, 440 224 L 440 248 C 380 240, 220 240, 160 248 Z"
              fill="#0a1a26"
              opacity="0.7"
            />

            {/* Twin eye glow */}
            <ellipse cx="232" cy="268" rx="46" ry="14" fill="url(#eye-glow)" />
            <ellipse cx="368" cy="268" rx="46" ry="14" fill="url(#eye-glow)" />
            {/* Pupil core */}
            <rect x="216" y="262" width="32" height="6" rx="3" fill="#aef7ff" />
            <rect x="352" y="262" width="32" height="6" rx="3" fill="#aef7ff" />

            {/* Animated scan line across visor */}
            <motion.rect
              initial={{ y: 215 }}
              animate={{ y: [215, 320, 215] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              x="156"
              width="288"
              height="1.5"
              fill="#00E5FF"
              filter="url(#soft-glow)"
              opacity="0.85"
            />

            {/* Corner accents on visor frame — cyberpunk hazard ticks */}
            {[
              [150, 218],
              [450, 218],
              [150, 318],
              [450, 318],
            ].map(([x, y], i) => (
              <rect
                key={i}
                x={x - 6}
                y={y - 2}
                width="12"
                height="4"
                rx="1"
                fill="#FF6A2C"
                filter="url(#soft-glow)"
              />
            ))}

            {/* Lower magenta seam */}
            <rect x="160" y="358" width="280" height="2" fill="#FF2BD6" opacity="0.85" filter="url(#soft-glow)" />

            {/* Chin module */}
            <rect x="240" y="362" width="120" height="20" rx="5" fill="#0b0d12" />
            {[260, 280, 300, 320, 340].map((x) => (
              <rect key={x} x={x - 3} y="368" width="6" height="8" rx="1" fill="#1a1f29" />
            ))}

            {/* Side temples */}
            <path d="M120 250 C 100 252, 92 264, 96 290 L 124 290 L 120 250 Z" fill="#0a0d12" />
            <path d="M480 250 C 500 252, 508 264, 504 290 L 476 290 L 480 250 Z" fill="#0a0d12" />
            <rect x="92" y="270" width="14" height="2" fill="#00E5FF" filter="url(#soft-glow)" />
            <rect x="494" y="270" width="14" height="2" fill="#00E5FF" filter="url(#soft-glow)" />

            {/* Brand text */}
            <text
              x="300"
              y="180"
              textAnchor="middle"
              fontFamily="ui-monospace, monospace"
              fontSize="8"
              letterSpacing="3"
              fill="#8A95A5"
            >
              GTQ · HG-02
            </text>
          </g>

          {/* Floating cyber dust dots */}
          {[
            [80, 380, 1.4, "#00E5FF"],
            [520, 360, 1.6, "#FF2BD6"],
            [60, 220, 1.2, "#00E5FF"],
            [540, 240, 1.2, "#FF2BD6"],
            [110, 90, 1.0, "#00E5FF"],
            [500, 100, 1.0, "#FF2BD6"],
          ].map(([cx, cy, r, c], i) => (
            <motion.circle
              key={i}
              cx={cx as number}
              cy={cy as number}
              r={r as number}
              fill={c as string}
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}
        </motion.svg>
      </motion.div>

      {/* HUD chrome */}
      <div className="pointer-events-none absolute inset-3" aria-hidden="true">
        <Corner className="absolute left-0 top-0" />
        <Corner className="absolute right-0 top-0 rotate-90" />
        <Corner className="absolute bottom-0 right-0 rotate-180" />
        <Corner className="absolute bottom-0 left-0 -rotate-90" />
      </div>

      <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-widish text-bone-200/85">
        <span>HEADGEAR · HG-02</span>
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-hazard" />
          LIVE
        </span>
      </div>

      <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-end justify-between font-mono text-[10px] uppercase tracking-widish text-bone-200/85">
        <span>NEURAL OVERLAY · CYAN/MAG</span>
        <span>FRAME · 04 / FIG</span>
      </div>
    </div>
  );
}

function Corner({ className = "" }: { className?: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      className={`text-bone-200/70 ${className}`}
      aria-hidden="true"
    >
      <path d="M1 9 V1 H9" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
