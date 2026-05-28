"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArrowRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: 0.07 * i, duration: 0.6, ease: [0.2, 0.8, 0.2, 1] },
  }),
};

const VALUES = [
  {
    n: "01",
    title: "Human-Piloted",
    body: "Every Mbotics platform keeps a trained operator in the loop. The machine moves; the human decides. Accountability never transfers to the robot.",
  },
  {
    n: "02",
    title: "Indigenous by design",
    body: "Conceived, engineered and assembled in India for India and allied nations. Dependency on foreign supply chains is a tactical liability we refuse to carry.",
  },
  {
    n: "03",
    title: "Cost-effective protection",
    body: "Advanced protection should not be a privilege of large budgets. We engineer for the procurement realities of Indian defence and industrial safety buyers.",
  },
  {
    n: "04",
    title: "Job-preserving",
    body: "Mbotics does not replace the operator — it shields them. The platform enters hostile terrain. The specialist stays alive to serve another mission.",
  },
];

const LEADERSHIP = [
  {
    initials: "AV",
    name: "Avik Gajjar",
    role: "Co-founder · Director · Chief Product Architect",
    bio: "15 years of software QA experience including 10 years of Virtual Reality application and device testing, combined with hands-on robotics engineering expertise.",
  },
  {
    initials: "AN",
    name: "Anik Gajjar",
    role: "Co-founder · Director · Business Development Head",
    bio: "Master in IT Systems with 11+ years of experience developing global products. Leads strategy, partnerships and market development for GTQ.",
  },
];

const GOALS = [
  {
    n: "01",
    title: "Save lives",
    detail: "Eliminate avoidable casualties of armed and security forces operating in hostile terrain.",
  },
  {
    n: "02",
    title: "Indigenous tech",
    detail: "Develop advanced technologies for India and allied nations — no foreign dependency.",
  },
  {
    n: "03",
    title: "Mbotics platform",
    detail: "Integrate MR and robotics into a unified, field-proven humanoid platform.",
  },
  {
    n: "04",
    title: "Global reach",
    detail: "Establish GTQ as a trusted defence-products manufacturer and exporter.",
  },
];

const MILESTONES = [
  { year: "Oct 2020", label: "Incorporated", detail: "GTQ Defence Systems Pvt. Ltd. registered in Ahmedabad, Gujarat." },
  { year: "2021",     label: "Platform research", detail: "MR + robotics integration research initiated. Core sensor fusion architecture defined." },
  { year: "2022",     label: "First prototype", detail: "Mbotics proof-of-concept validated under lab conditions." },
  { year: "2023",     label: "Field trials",   detail: "First field demonstrations. Operator console HG-02 design locked." },
  { year: "2026",     label: "MB-07 platform", detail: "Current generation. Active procurement outreach with MoD and industrial safety verticals." },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-ink-950">
      <Navbar />

      {/* ── Page header ── */}
      <section className="relative overflow-hidden pt-40 pb-24 sm:pt-48 sm:pb-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ backgroundImage: "radial-gradient(circle, rgba(57,211,83,0.04) 1px, transparent 1px)", backgroundSize: "36px 36px" }}
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink-950 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <motion.p custom={0} initial="hidden" animate="show" variants={fadeUp}
            className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widish text-bone-500"
          >
            <span className="inline-block h-px w-8 bg-hazard" aria-hidden="true" />
            GTQ Defence Systems · Ahmedabad, Gujarat · Est. Oct 2020
          </motion.p>

          <motion.h1 custom={1} initial="hidden" animate="show" variants={fadeUp}
            className="mt-6 max-w-3xl font-display text-[42px] leading-[1.04] tracking-tightish text-bone-100 sm:text-[60px] lg:text-[72px]"
          >
            Protecting lives through emerging tech.
          </motion.h1>

          <motion.p custom={2} initial="hidden" animate="show" variants={fadeUp}
            className="mt-7 max-w-xl text-[16px] leading-relaxed text-bone-400"
          >
            We are a defence-tech startup that merges AR/VR with robotics to protect military
            personnel and industrial workers. <span className="text-bone-200 font-medium">Build to Protect</span> — the platform enters, the operator stays safe.
          </motion.p>

          <motion.a custom={3} initial="hidden" animate="show" variants={fadeUp}
            href="mailto:contact@genesistq.com"
            className="group mt-10 inline-flex h-11 items-center gap-2 rounded-sm border border-hazard/60 bg-hazard/30 px-5 text-[13px] font-medium text-white backdrop-blur-md transition-all duration-300 hover:bg-hazard/50"
          >
            Get in touch
            <ArrowRight size={15} strokeWidth={1.75} className="transition-transform duration-200 group-hover:translate-x-0.5" />
          </motion.a>
        </div>
      </section>

      {/* ── Mission & Vision ── */}
      <section id="mission" className="border-t border-ink-700/50 py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">

            <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6 }}
              className="border border-ink-700/50 bg-ink-900/30 p-8"
            >
              <p className="font-mono text-[10.5px] uppercase tracking-widish text-hazard/80">Mission</p>
              <p className="mt-4 font-display text-[22px] leading-snug tracking-tightish text-bone-100 sm:text-[26px]">
                Develop advanced, automated and safe technologies for industrial and defence sectors
                by combining software, robotics, drones and AR/VR.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6, delay: 0.1 }}
              className="border border-ink-700/50 bg-ink-900/30 p-8"
            >
              <p className="font-mono text-[10.5px] uppercase tracking-widish text-hazard/80">Vision</p>
              <p className="mt-4 font-display text-[22px] leading-snug tracking-tightish text-bone-100 sm:text-[26px]">
                Become a global, trustworthy defence-products manufacturer by developing indigenous
                advanced technologies.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── Strategic goals ── */}
      <section id="goals" className="border-t border-ink-700/50 py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }}
            className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widish text-bone-500"
          >
            <span className="inline-block h-px w-8 bg-hazard" aria-hidden="true" />
            Strategic goals
          </motion.p>

          <div className="mt-12 grid grid-cols-1 gap-px border border-ink-700/50 bg-ink-700/50 sm:grid-cols-2 lg:grid-cols-4">
            {GOALS.map((g, i) => (
              <motion.div key={g.n}
                initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: 0.08 * i, duration: 0.5 }}
                className="flex flex-col gap-3 bg-ink-950 p-7"
              >
                <span className="font-mono text-[11px] tracking-widish text-hazard/70">{g.n}</span>
                <h3 className="font-display text-[20px] leading-snug tracking-tightish text-bone-100">{g.title}</h3>
                <p className="text-[13.5px] leading-relaxed text-bone-500">{g.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Operating principles ── */}
      <section id="values" className="border-t border-ink-700/50 py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }}
            className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widish text-bone-500"
          >
            <span className="inline-block h-px w-8 bg-hazard" aria-hidden="true" />
            Operating principles
          </motion.p>

          <div className="mt-12 grid grid-cols-1 gap-px border border-ink-700/50 bg-ink-700/50 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <motion.div key={v.n}
                initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: 0.08 * i, duration: 0.5 }}
                className="flex flex-col gap-4 bg-ink-950 p-7"
              >
                <span className="font-mono text-[11px] tracking-widish text-hazard/70">{v.n}</span>
                <h3 className="font-display text-[22px] leading-snug tracking-tightish text-bone-100">{v.title}</h3>
                <p className="text-[13.5px] leading-relaxed text-bone-500">{v.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Leadership ── */}
      <section id="leadership" className="border-t border-ink-700/50 py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }}
            className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widish text-bone-500"
          >
            <span className="inline-block h-px w-8 bg-hazard" aria-hidden="true" />
            Leadership
          </motion.p>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:max-w-3xl">
            {LEADERSHIP.map((p, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: 0.1 * i, duration: 0.55 }}
                className="flex flex-col gap-5 border border-ink-700/60 bg-ink-900/40 p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center border border-hazard/40 bg-hazard/10 font-mono text-[13px] font-medium text-hazard">
                  {p.initials}
                </div>
                <div>
                  <p className="text-[16px] font-medium text-bone-100">{p.name}</p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-widish text-hazard/70">{p.role}</p>
                </div>
                <p className="text-[13.5px] leading-relaxed text-bone-400">{p.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section id="timeline" className="border-t border-ink-700/50 py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }}
            className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widish text-bone-500"
          >
            <span className="inline-block h-px w-8 bg-hazard" aria-hidden="true" />
            Milestones
          </motion.p>

          <div className="mt-12 ml-2 border-l border-ink-700/60 pl-8">
            {MILESTONES.map((m, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: 0.08 * i, duration: 0.5 }}
                className="relative mb-10 last:mb-0"
              >
                <span aria-hidden="true"
                  className="absolute -left-[37px] top-1.5 h-2.5 w-2.5 border border-hazard/60 bg-ink-950"
                  style={{ boxShadow: "0 0 6px 1px rgba(57,211,83,0.25)" }}
                />
                <p className="font-mono text-[10.5px] uppercase tracking-widish text-hazard/70">{m.year}</p>
                <h3 className="mt-1 text-[17px] font-medium text-bone-200">{m.label}</h3>
                <p className="mt-1 text-[13.5px] leading-relaxed text-bone-500">{m.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact strip ── */}
      <section className="border-t border-ink-700/50 py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5 }}
            className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widish text-bone-500">Headquartered in</p>
              <p className="mt-1 text-[15px] text-bone-200">Ahmedabad, Gujarat, India</p>
            </div>
            <a href="mailto:contact@genesistq.com"
              className="group inline-flex h-10 items-center gap-2 border border-hazard/50 bg-hazard/15 px-5 font-mono text-[11px] uppercase tracking-widish text-hazard transition-all duration-150 hover:bg-hazard/30 hover:text-white"
            >
              contact@genesistq.com
              <ArrowRight size={13} strokeWidth={1.75} className="transition-transform duration-150 group-hover:translate-x-0.5" />
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
