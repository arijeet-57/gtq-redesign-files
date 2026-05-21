"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type Hotspot = {
  id: string;
  label: string;
  body: string;
  /** position as % within the bot bounding box */
  top: number;
  left: number;
  anchor: "left" | "right";
};

const HOTSPOTS: Hotspot[] = [
  {
    id: "sensor",
    label: "Sensor cluster",
    body: "Stereo MR cameras + LiDAR + thermal, fused at the edge into one perception layer.",
    top: 10,
    left: 50,
    anchor: "right",
  },
  {
    id: "shoulder",
    label: "Payload pod · 06",
    body: "Hot-swap mission module. Recce, EOD or CBRN — same mount, same operator interface.",
    top: 16,
    left: 76,
    anchor: "right",
  },
  {
    id: "core",
    label: "Composite core",
    body: "Aramid-layered torso. Sustains rifle-calibre impact while protecting the avionics bay.",
    top: 42,
    left: 50,
    anchor: "right",
  },
  {
    id: "weapon",
    label: "Arm payload",
    body: "Operator-locked. Manipulator profile swaps between rifle, breach tool and recovery hook.",
    top: 50,
    left: 18,
    anchor: "left",
  },
  {
    id: "actuator",
    label: "Leg actuator",
    body: "Closed-loop hydraulic-electric hybrid. 60 km/h sustained on graded terrain.",
    top: 80,
    left: 40,
    anchor: "left",
  },
];

export function BotInteractive() {
  const wrap = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);

  // Parallax tilt
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 110, damping: 18, mass: 0.5 });
  const sy = useSpring(py, { stiffness: 110, damping: 18, mass: 0.5 });
  const rotY = useTransform(sx, [0, 1], [12, -12]);
  const rotX = useTransform(sy, [0, 1], [-7, 7]);
  const tx = useTransform(sx, [0, 1], [-14, 14]);
  const ty = useTransform(sy, [0, 1], [-10, 10]);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      px.set((e.clientX - r.left) / r.width);
      py.set((e.clientY - r.top) / r.height);
    };
    const onLeave = () => {
      px.set(0.5);
      py.set(0.5);
      setActive(null);
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [px, py]);

  return (
    <div
      ref={wrap}
      style={{ perspective: 1400 }}
      className="relative mx-auto w-full max-w-[520px]"
      aria-label="Interactive Mbotics platform. Hover hotspots to inspect components."
    >
      {/* Soft hazard ground glow — sits behind the bot, no enclosing frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[2%] mx-auto h-32 w-[70%] rounded-[50%] opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255,106,44,0.45) 0%, rgba(255,43,214,0.18) 40%, transparent 70%)",
        }}
      />

      {/* Bot — free-floating, no frame */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
        style={{
          rotateX: rotX,
          rotateY: rotY,
          x: tx,
          y: ty,
          transformStyle: "preserve-3d",
        }}
        className="relative will-change-transform"
      >
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="relative aspect-[3/5] w-full"
        >
          <Image
            src="/robot.png"
            alt="Mbotics MB-07 platform — illustrative front view"
            fill
            sizes="(min-width: 1024px) 42vw, 90vw"
            className="select-none object-contain object-center"
            priority={false}
            style={{
              // Stacked drop-shadows trace the PNG alpha — tight hazard rim,
              // wider hazard halo, then a soft dark ground shadow for weight.
              filter: [
                "drop-shadow(0 0 5px rgba(255,106,44,0.42))",
                "drop-shadow(0 0 16px rgba(255,106,44,0.25))",
                "drop-shadow(0 0 36px rgba(255,106,44,0.14))",
                "drop-shadow(0 40px 60px rgba(0,0,0,0.55))",
              ].join(" "),
            }}
          />
        </motion.div>

        {/* Hotspots layered on top of the bot, sharing its parallax transform */}
        {HOTSPOTS.map((h, i) => (
          <HotspotDot
            key={h.id}
            h={h}
            index={i}
            active={active === h.id}
            onEnter={() => setActive(h.id)}
            onLeave={() => setActive((cur) => (cur === h.id ? null : cur))}
          />
        ))}
      </motion.div>

      {/* Floating telemetry — sits outside the bot, no border */}
      <div className="pointer-events-none absolute -top-1 left-0 hidden font-mono text-[10px] uppercase tracking-widish text-bone-500 sm:block">
        <span className="block">MBOTICS · MB-07</span>
        <span className="mt-0.5 flex items-center gap-2 text-hazard">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-hazard" />
          LIVE
        </span>
      </div>
      <div className="pointer-events-none absolute -top-1 right-0 hidden text-right font-mono text-[10px] uppercase tracking-widish text-bone-500 sm:block">
        <span className="block">OP-LINK · 38 ms</span>
        <span className="mt-0.5 block">{active ? `INSPECT · ${active.toUpperCase()}` : "MR · ENGAGED"}</span>
      </div>
      <div className="pointer-events-none absolute -bottom-1 left-0 hidden font-mono text-[10px] uppercase tracking-widish text-bone-500 sm:block">
        <span>FIG. 02 · INTERACTIVE</span>
      </div>
      <div className="pointer-events-none absolute -bottom-1 right-0 hidden text-right font-mono text-[10px] uppercase tracking-widish text-bone-500 sm:block">
        <span>HOVER · 5 / 5 NODES</span>
      </div>
    </div>
  );
}

function HotspotDot({
  h,
  index,
  active,
  onEnter,
  onLeave,
}: {
  h: Hotspot;
  index: number;
  active: boolean;
  onEnter: () => void;
  onLeave: () => void;
}) {
  return (
    <div
      style={{ top: `${h.top}%`, left: `${h.left}%` }}
      className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
    >
      <motion.button
        type="button"
        initial={{ opacity: 0, scale: 0.4 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ delay: 0.25 + index * 0.1, duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
        onPointerEnter={onEnter}
        onPointerLeave={onLeave}
        onFocus={onEnter}
        onBlur={onLeave}
        aria-label={`${h.label}: ${h.body}`}
        className="relative grid h-5 w-5 place-items-center"
      >
        <span
          aria-hidden="true"
          className="absolute h-full w-full animate-ping rounded-full bg-hazard/45"
        />
        <span
          aria-hidden="true"
          className="relative h-2.5 w-2.5 rounded-full bg-hazard ring-4 ring-hazard/30"
        />
      </motion.button>

      <motion.div
        initial={false}
        animate={{
          opacity: active ? 1 : 0,
          y: active ? 0 : 6,
          pointerEvents: active ? "auto" : "none",
        }}
        transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
        className={`absolute top-1/2 hidden w-[200px] -translate-y-1/2 rounded-sm border border-white/15 bg-ink-950/75 p-3 backdrop-blur-md sm:block ${
          h.anchor === "right" ? "left-7" : "right-7"
        }`}
      >
        <p className="font-mono text-[10px] uppercase tracking-widish text-hazard">
          {h.label}
        </p>
        <p className="mt-1.5 text-[12px] leading-snug text-bone-200">{h.body}</p>
      </motion.div>
    </div>
  );
}
