"use client";

import { motion } from "framer-motion";
import { Radar, Cpu, Radio, Hand, ArrowRight, ChevronRight, Footprints, Wind, Waves, Globe } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BotInteractive } from "@/components/BotInteractive";
import { OperatorConsole } from "@/components/OperatorConsole";
import { CTABand } from "@/components/CTABand";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: 0.07 * i, duration: 0.6, ease: [0.2, 0.8, 0.2, 1] },
  }),
};

const PILLARS = [
  {
    icon: Radar,
    title: "Perception",
    body: "LiDAR, thermal, depth and multispectral feeds fused on-board. The operator sees a single, denoised reality.",
  },
  {
    icon: Cpu,
    title: "Edge compute",
    body: "Mission-critical inference runs on the platform — no cloud dependency, no cliff when the link gets noisy.",
  },
  {
    icon: Radio,
    title: "Resilient comms",
    body: "Mesh radio with millisecond fallback. On link-loss the platform executes a pre-briefed safe-state, never a guess.",
  },
  {
    icon: Hand,
    title: "Human-in-the-loop",
    body: "Every action a Mbotics platform takes is one a human operator authorised. Supervised autonomy, never opaque.",
  },
];

const WORKFLOW = [
  {
    n: "01",
    title: "Operator activates",
    body: "Pilot dons the MR headset at a secure station — forward operating base, command vehicle or remote facility.",
  },
  {
    n: "02",
    title: "Platform deploys",
    body: "Mbotics MPT-1 advances into the operational zone. The operator's visual and spatial feed goes live immediately.",
  },
  {
    n: "03",
    title: "Full telemetry streams",
    body: "Live video, audio, sensor telemetry and positional data route via satellite and 5G/mesh link in real time.",
  },
  {
    n: "04",
    title: "Human decides",
    body: "Every operational decision — movement, engagement, withdrawal — is made by the trained human pilot. Always.",
  },
];

const SCENARIOS = [
  {
    domain: "Defence",
    items: [
      { label: "Naxal-affected terrain", detail: "Long-endurance patrol in forest and jungle corridors where vehicle access is limited and human exposure is unacceptable." },
      { label: "Urban counter-terror", detail: "GPS-tagged building entry in dense urban environments — the robot stacks at the threshold, the team watches from cover." },
      { label: "Forward casualty reach", detail: "Advance under suppressing fire to locate, stabilise and drag casualties back to the section — no medic in the open." },
    ],
  },
  {
    domain: "Industrial Safety",
    items: [
      { label: "Post-blast site assessment", detail: "First-pass structural and atmospheric survey of fire, blast and chemical spill sites before humans re-enter." },
      { label: "High-radiation dwell", detail: "Extended presence in nuclear and medical isotope facilities where cumulative dose makes human rotation impossible." },
      { label: "Pandemic & quarantine logistics", detail: "Last-mile supply delivery and site-access operations in quarantine or biologically-controlled zones." },
    ],
  },
];

const SYSTEMS = [
  {
    id: "land",
    code: "GS",
    label: "Ground Systems",
    tagline: "Ground Dominion",
    icon: Footprints,
    status: "Prototype · Active R&D",
    description:
      "Humanoid assault mechs, quadruped support walkers, tracked artillery drones, and armoured transport units for terrain operations human forces cannot safely enter. Hard-surface engineering, modular weapon systems, and supervised autonomy throughout.",
    capabilities: [
      "Humanoid bipedal assault platform (MPT-1)",
      "Quadruped logistics & recon walker",
      "Tracked autonomous artillery support drone",
      "Coordinated squad-level mechanised operations",
      "Forward operating base maintenance & resupply",
    ],
    environments: ["Desert sandstorm", "Mountain warfare", "Dense urban CT", "Jungle patrol"],
    accent: "from-amber-500/10 via-transparent",
  },
  {
    id: "air",
    code: "AS",
    label: "Air Systems",
    tagline: "Sky Ascension",
    icon: Wind,
    status: "Concept · Design phase",
    description:
      "Stealth UAVs, autonomous interceptors, surveillance swarms, and VTOL transports operating across storm fronts, mountain corridors, and nighttime urban airspace. Matte titanium geometry, adaptive wing systems, and AI-assisted targeting — all human-authorised.",
    capabilities: [
      "Stealth reconnaissance UAV (long-endurance)",
      "Autonomous interceptor & aerial escort",
      "Coordinated surveillance drone swarms",
      "VTOL tactical transport & resupply",
      "Operator VR control station with live aerial feeds",
    ],
    environments: ["Stormy high altitude", "Nighttime urban", "Mountain corridors", "Open ocean"],
    accent: "from-sky-500/10 via-transparent",
  },
  {
    id: "sea",
    code: "NS",
    label: "Naval Systems",
    tagline: "Ocean Shadow",
    icon: Waves,
    status: "Concept · Design phase",
    description:
      "Unmanned stealth destroyers, autonomous submarines, amphibious combat mechs, and deep-sea reconnaissance bots for naval operations in contested and storm-condition environments. Matte naval steel, glowing sonar arrays, and heavy naval machinery.",
    capabilities: [
      "Unmanned stealth surface destroyer",
      "Autonomous submarine recon platform",
      "Amphibious combat mech (shore assault)",
      "Underwater drone swarm — trench survey",
      "Holographic shipboard command system",
    ],
    environments: ["Heavy rain & swell", "Dense coastal fog", "Deep sea", "Hostile shoreline"],
    accent: "from-blue-500/10 via-transparent",
  },
  {
    id: "space",
    code: "OS",
    label: "Orbital Systems",
    tagline: "Orbital Frontier",
    icon: Globe,
    status: "Concept · Long-range R&D",
    description:
      "Military spacecraft, orbital stations, atmospheric mech-drop pods, lunar rovers, and autonomous repair drones for near-future orbital warfare logistics. NASA-grade realism fused with military-industrial engineering: modular, survivable, credible.",
    capabilities: [
      "Orbital defence & surveillance station",
      "Mech drop-pod atmospheric entry system",
      "Lunar forward operating base platform",
      "Zero-gravity autonomous maintenance drone",
      "Tactical exosuit for astronaut operations",
    ],
    environments: ["Low Earth orbit", "Lunar surface", "Asteroid field", "Atmospheric re-entry"],
    accent: "from-violet-500/10 via-transparent",
  },
];

export default function ProductPage() {
  return (
    <main className="min-h-screen bg-ink-950">
      <Navbar />

      {/* ── Page header ── */}
      <section
        id="overview"
        className="relative isolate overflow-hidden"
      >
        {/* ── Video background ── */}
        <div className="absolute inset-0 -z-10">
          <video
            src="/product-hero.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 h-full w-full object-cover object-top brightness-110"
            aria-hidden="true"
          />

          {/* ── Scrim stack — mirrors home page carousel ── */}

          {/* 1. Universal base — flattens video to a dark baseline */}
          <div aria-hidden="true" className="absolute inset-0 bg-ink-950/60" />

          {/* 2. Left column — reinforces copy readability */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-ink-950/80 via-ink-950/40 to-transparent"
          />

          {/* 3. Top band — guarantees navbar contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-ink-950/80 to-transparent"
          />

          {/* 4. Bottom band — dissolves fully into page background */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[36rem] bg-gradient-to-t from-ink-950 via-ink-950/90 to-transparent"
          />
        </div>

        <div className="relative mx-auto grid min-h-[88vh] max-w-7xl grid-cols-1 items-center px-5 pb-20 pt-32 sm:px-8 sm:pb-24 sm:pt-36 lg:grid-cols-12 lg:gap-10 lg:pt-40">
          <div className="lg:col-span-7">
          <motion.p custom={0} initial="hidden" animate="show" variants={fadeUp}
            className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widish text-bone-500"
          >
            <span className="inline-block h-px w-8 bg-hazard" aria-hidden="true" />
            Mbotics · MPT-1 · Prototype R&D · Ahmedabad, India
          </motion.p>

          <motion.h1 custom={1} initial="hidden" animate="show" variants={fadeUp}
            className="mt-6 max-w-4xl font-display text-[42px] leading-[1.04] tracking-tightish text-bone-100 sm:text-[62px] lg:text-[76px]"
          >
            MR + Robotics.{" "}
            <span className="relative inline-block">
              One integrated
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.8, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
                className="absolute -bottom-1 left-0 right-0 h-[3px] origin-left bg-hazard"
              />
            </span>{" "}
            defence system.
          </motion.h1>

          <motion.p custom={2} initial="hidden" animate="show" variants={fadeUp}
            className="mt-7 max-w-2xl text-[16px] leading-relaxed text-bone-400"
          >
            An integrated platform combining Mixed Reality — VR fused with AR — with a
            humanoid robotic body. Controlled via satellite and GPS by a trained human
            pilot operating from a safe, remote station.{" "}
            <span className="text-bone-200 font-medium">Build to Protect.</span>
          </motion.p>

          <motion.div custom={3} initial="hidden" animate="show" variants={fadeUp}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
          >
            <a
              href="mailto:procurement@gtqdefencesystems.com"
              className="group inline-flex h-11 items-center gap-2 rounded-sm border border-hazard/60 bg-hazard/30 px-6 text-[13px] font-medium text-white backdrop-blur-md transition-all duration-300 hover:bg-hazard/50"
            >
              Request a confidential briefing
              <ArrowRight size={15} strokeWidth={1.75} className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            <a
              href="#demo"
              className="group inline-flex h-11 items-center gap-2 rounded-sm border border-white/15 bg-white/[0.06] px-6 text-[13px] font-medium text-bone-200 transition-all duration-300 hover:border-white/30 hover:bg-white/[0.12]"
            >
              Watch demo
              <ChevronRight size={15} strokeWidth={1.75} className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          </motion.div>

          {/* Spec strip */}
          <motion.dl custom={4} initial="hidden" animate="show" variants={fadeUp}
            className="mt-14 grid max-w-2xl grid-cols-2 divide-x divide-white/10 border-y border-white/10 py-5 sm:grid-cols-4"
          >
            {[
              { k: "Platform",  v: "MPT-1" },
              { k: "Control",   v: "MR · Satellite" },
              { k: "Variants",  v: "Biped · Tracked" },
              { k: "Origin",    v: "India" },
            ].map((s) => (
              <div key={s.k} className="px-4 first:pl-0 last:pr-0">
                <dt className="font-mono text-[10px] uppercase tracking-widish text-bone-500">{s.k}</dt>
                <dd className="mt-1.5 text-[13px] font-medium text-bone-200">{s.v}</dd>
              </div>
            ))}
          </motion.dl>
          </div>
        </div>
      </section>

      {/* ── Demo video ── */}
      <section
        id="demo"
        className="relative py-24 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <motion.p
            initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }}
            className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widish text-bone-500"
          >
            <span className="inline-block h-px w-8 bg-hazard" aria-hidden="true" />
            Platform demo
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.05, ease: [0.2, 0.8, 0.2, 1] }}
            className="mt-5 font-display text-[32px] leading-[1.05] tracking-tightish text-bone-100 sm:text-[44px]"
          >
            Mbotics — Future of Defence.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }}
            className="relative mt-10 overflow-hidden rounded-sm border border-ink-700/60"
          >
            {/* Corner brackets */}
            {[
              "top-0 left-0 border-t border-l",
              "top-0 right-0 border-t border-r",
              "bottom-0 left-0 border-b border-l",
              "bottom-0 right-0 border-b border-r",
            ].map((cls, i) => (
              <span key={i} aria-hidden="true" className={`absolute z-10 h-5 w-5 border-hazard/60 ${cls}`} />
            ))}

            <video
              src="/product-video.mp4"
              controls
              playsInline
              preload="metadata"
              className="aspect-video w-full bg-ink-900 object-cover"
              aria-label="Mbotics MPT-1 platform demonstration video"
            />
          </motion.div>

          <p className="mt-4 font-mono text-[10.5px] uppercase tracking-widish text-bone-500">
            Fig. 01 — Mbotics MPT-1 · Platform demonstration · Confidential
          </p>
        </div>
      </section>

      {/* ── Platform / The stack — same format as TechDetail on home ── */}
      <section
        id="platform"
        aria-labelledby="platform-heading"
        className="relative border-y border-ink-700/50 bg-ink-900/30 py-24 sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">

            {/* Bot interactive visual */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
              className="lg:col-span-5"
            >
              <BotInteractive />
              <p className="mt-4 font-mono text-[10.5px] uppercase tracking-widish text-bone-500">
                Fig. 02 — Mbotics MB-07 · interactive · hover hotspots to inspect
              </p>
            </motion.div>

            {/* Copy + pillars */}
            <div className="lg:col-span-7">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
                className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widish text-bone-500"
              >
                <span className="inline-block h-px w-8 bg-hazard" aria-hidden="true" />
                The stack
              </motion.p>

              <motion.h2
                id="platform-heading"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.05, ease: [0.2, 0.8, 0.2, 1] }}
                className="mt-5 max-w-2xl font-display text-[36px] leading-[1.05] tracking-tightish text-bone-100 sm:text-[48px] lg:text-[58px]"
              >
                A robot that an operator pilots from the next ridge — or the next state.
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.12 }}
                className="mt-6 max-w-2xl text-[15.5px] leading-relaxed text-bone-300 sm:text-[16.5px]"
              >
                The Mbotics console is a mixed-reality cockpit. Sensor feeds collapse into one
                spatial overlay; commands route through a low-latency mesh; the platform&apos;s
                compute holds the loop closed even when the radio doesn&apos;t. The operator stays
                behind cover. The mission still happens.
              </motion.p>

              <ul role="list" className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-ink-700 bg-ink-700 sm:grid-cols-2">
                {PILLARS.map((p, i) => (
                  <motion.li
                    key={p.title}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ delay: 0.06 * i, duration: 0.45 }}
                    className="group flex items-start gap-4 bg-ink-950 p-6 transition-colors duration-300 ease-crisp hover:bg-ink-900"
                  >
                    <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-sm border border-ink-700 text-bone-200 transition-colors duration-300 ease-crisp group-hover:border-hazard group-hover:text-hazard">
                      <p.icon size={16} strokeWidth={1.5} />
                    </span>
                    <div>
                      <h3 className="text-[14.5px] font-medium tracking-tightish text-bone-100">
                        {p.title}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-bone-400">
                        {p.body}
                      </p>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Headset / Operator console ── */}
      <div id="headset">
        <OperatorConsole />
      </div>

      {/* ── Operational workflow ── */}
      <section
        id="workflow"
        aria-labelledby="workflow-heading"
        className="relative border-y border-ink-700/50 bg-ink-900/30 py-24 sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <motion.p
            initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.5 }}
            className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widish text-bone-500"
          >
            <span className="inline-block h-px w-8 bg-hazard" aria-hidden="true" />
            Operational workflow
          </motion.p>
          <motion.h2
            id="workflow-heading"
            initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.05, ease: [0.2, 0.8, 0.2, 1] }}
            className="mt-5 max-w-2xl font-display text-[36px] leading-[1.05] tracking-tightish text-bone-100 sm:text-[48px]"
          >
            Four steps. Human in command throughout.
          </motion.h2>

          <div className="mt-14 grid grid-cols-1 gap-px border border-ink-700/50 bg-ink-700/50 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW.map((w, i) => (
              <motion.div
                key={w.n}
                initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: 0.09 * i, duration: 0.5 }}
                className="group relative flex flex-col gap-5 bg-ink-950 p-7 transition-colors duration-300 ease-crisp hover:bg-ink-900"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-hazard transition-transform duration-300 ease-crisp group-hover:scale-x-100"
                />
                <span className="font-mono text-[11px] tracking-widish text-hazard/60">{w.n}</span>
                <h3 className="font-display text-[22px] leading-snug tracking-tightish text-bone-100">{w.title}</h3>
                <p className="text-[13.5px] leading-relaxed text-bone-500">{w.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Operational scenarios ── */}
      <section
        id="scenarios"
        aria-labelledby="scenarios-heading"
        className="relative py-24 sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <motion.p
            initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.5 }}
            className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widish text-bone-500"
          >
            <span className="inline-block h-px w-8 bg-hazard" aria-hidden="true" />
            Operational scenarios
          </motion.p>
          <motion.h2
            id="scenarios-heading"
            initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.05, ease: [0.2, 0.8, 0.2, 1] }}
            className="mt-5 max-w-2xl font-display text-[36px] leading-[1.05] tracking-tightish text-bone-100 sm:text-[48px]"
          >
            Deployed across defence and industry.
          </motion.h2>

          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-2">
            {SCENARIOS.map((domain, di) => (
              <motion.div
                key={domain.domain}
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: 0.1 * di, duration: 0.6 }}
              >
                <p className="mb-5 font-mono text-[10.5px] uppercase tracking-widish text-hazard/70">
                  {domain.domain}
                </p>
                <ul role="list" className="flex flex-col gap-px overflow-hidden rounded-sm border border-ink-700/60 bg-ink-700/60">
                  {domain.items.map((item, i) => (
                    <motion.li
                      key={item.label}
                      initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ delay: 0.06 * i, duration: 0.4 }}
                      className="group flex flex-col gap-2 bg-ink-950 px-6 py-5 transition-colors duration-300 ease-crisp hover:bg-ink-900"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="text-[15px] font-medium tracking-tightish text-bone-100 group-hover:text-white">
                          {item.label}
                        </h3>
                        <span className="font-mono text-[10px] uppercase tracking-widish text-bone-600 transition-colors duration-150 group-hover:text-hazard/70">
                          {domain.domain.slice(0, 3).toUpperCase()}/{String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <p className="text-[13.5px] leading-relaxed text-bone-500">{item.detail}</p>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Systems family ── */}
      <section
        id="systems"
        aria-labelledby="systems-heading"
        className="relative isolate overflow-hidden py-24 sm:py-28 lg:py-32"
      >
        {/* Video */}
        <video
          src="/systems-bg.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 -z-10 h-full w-full object-cover object-top"
          aria-hidden="true"
        />
        {/* Base tint */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink-950/75" />
        {/* Top edge fade */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-ink-950 to-transparent" />
        {/* Bottom edge fade */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-ink-950 to-transparent" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <motion.p
            initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.5 }}
            className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widish text-bone-500"
          >
            <span className="inline-block h-px w-8 bg-hazard" aria-hidden="true" />
            Mbotics systems family
          </motion.p>
          <motion.h2
            id="systems-heading"
            initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.05, ease: [0.2, 0.8, 0.2, 1] }}
            className="mt-5 max-w-3xl font-display text-[36px] leading-[1.05] tracking-tightish text-bone-100 sm:text-[48px]"
          >
            One doctrine. Four domains.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-5 max-w-2xl text-[15.5px] leading-relaxed text-bone-400"
          >
            The Mbotics platform architecture — human-in-the-loop, resilient comms, edge compute — scales across every operational domain. Ground is active R&D today. Air, naval, and orbital systems share the same control doctrine and are in early design.
          </motion.p>

          <div className="mt-16 grid grid-cols-1 gap-4 lg:grid-cols-2">
            {SYSTEMS.map((sys, i) => (
              <motion.div
                key={sys.id}
                id={`system-${sys.id}`}
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: 0.08 * i, duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
                className="group relative flex flex-col gap-6 rounded-sm border border-white/10 bg-white/5 p-8 backdrop-blur-md transition-all duration-300 ease-crisp hover:border-hazard/30 hover:bg-white/10 sm:p-10"
              >
                {/* Top accent gradient */}
                <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r ${sys.accent} to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />
                {/* Hover top rule */}
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-hazard transition-transform duration-300 ease-crisp group-hover:scale-x-100" />

                {/* Header row */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-sm border border-white/15 bg-white/5 text-bone-400 backdrop-blur-sm transition-colors duration-300 group-hover:border-hazard/60 group-hover:text-hazard">
                      <sys.icon size={18} strokeWidth={1.5} />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-widish text-bone-600">{sys.code}</p>
                      <h3 className="text-[16px] font-medium tracking-tightish text-bone-100 group-hover:text-white">
                        {sys.label}
                      </h3>
                    </div>
                  </div>
                  <span className="mt-0.5 shrink-0 rounded-[2px] border border-white/15 bg-black/20 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-widish text-bone-400 backdrop-blur-sm">
                    {sys.status}
                  </span>
                </div>

                {/* Tagline */}
                <p className="font-mono text-[10px] uppercase tracking-widish text-hazard/60">
                  &ldquo;{sys.tagline}&rdquo;
                </p>

                {/* Description */}
                <p className="text-[13.5px] leading-relaxed text-bone-400">
                  {sys.description}
                </p>

                {/* Capabilities */}
                <div>
                  <p className="mb-3 font-mono text-[9.5px] uppercase tracking-widish text-bone-600">Capabilities</p>
                  <ul role="list" className="flex flex-col gap-2">
                    {sys.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2.5 text-[13px] text-bone-400">
                        <span aria-hidden="true" className="mt-[5px] h-1.5 w-1.5 shrink-0 rounded-full bg-hazard/50" />
                        {cap}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Environment tags */}
                <div className="flex flex-wrap gap-2">
                  {sys.environments.map((env) => (
                    <span key={env} className="rounded-[2px] border border-ink-700/80 bg-ink-900/60 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-widish text-bone-600">
                      {env}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <p className="mt-6 font-mono text-[10px] uppercase tracking-widish text-bone-600">
            Air, naval, and orbital systems are not yet in production. Research and design activity is ongoing.
          </p>
        </div>
      </section>

      <CTABand />
      <Footer />
    </main>
  );
}
