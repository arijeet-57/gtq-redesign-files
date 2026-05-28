"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, CheckCircle } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: 0.07 * i, duration: 0.6, ease: [0.2, 0.8, 0.2, 1] },
  }),
};

const CHANNELS = [
  { value: "procurement", label: "Procurement / MoD",   email: "procurement@gtqdefencesystems.com", sla: "2 working days" },
  { value: "partnerships", label: "Partnerships / OEM",  email: "partnerships@gtqdefencesystems.com", sla: "3 working days" },
  { value: "press",        label: "Press & Media",       email: "press@gtqdefencesystems.com", sla: "1 working day" },
  { value: "general",      label: "General / Careers",   email: "contact@genesistq.com", sla: "5 working days" },
];

type Field = "name" | "email" | "org" | "channel" | "message";

export default function ContactPage() {
  const [fields, setFields] = useState({ name: "", email: "", org: "", channel: "procurement", message: "" });
  const [sent, setSent] = useState(false);

  const channel = CHANNELS.find((c) => c.value === fields.channel) ?? CHANNELS[0];

  function set(f: Field) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setFields((p) => ({ ...p, [f]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`[${channel.label}] Enquiry from ${fields.org || fields.name}`);
    const body = encodeURIComponent(
      `Name: ${fields.name}\nEmail: ${fields.email}\nOrganisation: ${fields.org}\n\n${fields.message}`
    );
    window.location.href = `mailto:${channel.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  const inputBase =
    "h-11 w-full rounded-sm border bg-ink-900/60 px-4 text-[14px] text-bone-100 placeholder:text-bone-600 outline-none transition-colors duration-150 focus:border-hazard focus:ring-0 border-ink-700";

  return (
    <main className="min-h-screen bg-ink-950">
      <Navbar />

      {/* ── Page header ── */}
      <section className="relative overflow-hidden pt-40 pb-16 sm:pt-48 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(57,211,83,0.04) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink-950 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <motion.p custom={0} initial="hidden" animate="show" variants={fadeUp}
            className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widish text-bone-500"
          >
            <span className="inline-block h-px w-8 bg-hazard" aria-hidden="true" />
            GTQ Defence Systems · Ahmedabad, Gujarat · India
          </motion.p>
          <motion.h1 custom={1} initial="hidden" animate="show" variants={fadeUp}
            className="mt-6 font-display text-[42px] leading-[1.04] tracking-tightish text-bone-100 sm:text-[60px] lg:text-[72px]"
          >
            Get in touch.
          </motion.h1>
          <motion.p custom={2} initial="hidden" animate="show" variants={fadeUp}
            className="mt-5 max-w-lg text-[16px] leading-relaxed text-bone-400"
          >
            Select the channel that matches your purpose. We route your message directly
            and respond within the stated timeframe.
          </motion.p>
        </div>
      </section>

      {/* ── Form + sidebar ── */}
      <section id="channels" className="relative border-t border-ink-700/50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">

            {/* ── Form ── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
              className="lg:col-span-7"
            >
              {sent ? (
                <div className="flex flex-col items-start gap-5 rounded-sm border border-hazard/30 bg-hazard/10 p-8">
                  <CheckCircle size={28} strokeWidth={1.5} className="text-hazard" />
                  <div>
                    <p className="font-display text-[22px] tracking-tightish text-bone-100">Message opened.</p>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-bone-400">
                      Your email client has opened a draft addressed to{" "}
                      <span className="font-mono text-[13px] text-hazard">{channel.email}</span>.
                      Send it from there to reach us.
                    </p>
                  </div>
                  <button
                    onClick={() => setSent(false)}
                    className="font-mono text-[10.5px] uppercase tracking-widish text-bone-500 underline underline-offset-4 hover:text-hazard"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>

                  {/* Enquiry type */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="channel" className="font-mono text-[10.5px] uppercase tracking-widish text-bone-500">
                      Enquiry type
                    </label>
                    <select
                      id="channel"
                      value={fields.channel}
                      onChange={set("channel")}
                      className={inputBase + " cursor-pointer appearance-none bg-ink-900/60"}
                    >
                      {CHANNELS.map((c) => (
                        <option key={c.value} value={c.value}>{c.label}</option>
                      ))}
                    </select>
                    <p className="font-mono text-[10px] uppercase tracking-widish text-hazard/70">
                      Routes to · {channel.email} · response in {channel.sla}
                    </p>
                  </div>

                  {/* Name + email */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="name" className="font-mono text-[10.5px] uppercase tracking-widish text-bone-500">
                        Full name <span className="text-hazard">*</span>
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        placeholder="Col. A. Sharma"
                        value={fields.name}
                        onChange={set("name")}
                        className={inputBase}
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="font-mono text-[10.5px] uppercase tracking-widish text-bone-500">
                        Email <span className="text-hazard">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        placeholder="you@unit.in"
                        value={fields.email}
                        onChange={set("email")}
                        className={inputBase}
                      />
                    </div>
                  </div>

                  {/* Organisation */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="org" className="font-mono text-[10.5px] uppercase tracking-widish text-bone-500">
                      Organisation
                    </label>
                    <input
                      id="org"
                      type="text"
                      placeholder="MoD · DRDO · Company name"
                      value={fields.org}
                      onChange={set("org")}
                      className={inputBase}
                    />
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="font-mono text-[10.5px] uppercase tracking-widish text-bone-500">
                      Message <span className="text-hazard">*</span>
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={6}
                      placeholder="Briefly describe your enquiry…"
                      value={fields.message}
                      onChange={set("message")}
                      className={inputBase + " h-auto resize-none py-3 leading-relaxed"}
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileTap={{ scale: 0.97 }}
                    className="group relative mt-2 inline-flex h-12 w-fit items-center gap-2 overflow-hidden rounded-sm border border-hazard/60 bg-hazard/30 px-8 text-[13.5px] font-medium tracking-tightish text-white shadow-[0_8px_30px_-12px_rgba(57,211,83,0.4)] backdrop-blur-md transition-all duration-300 ease-crisp hover:border-hazard/80 hover:bg-hazard/50"
                  >
                    <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
                    <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-crisp group-hover:translate-x-[300%]" />
                    <span className="relative z-10">Send message</span>
                    <ArrowRight size={15} strokeWidth={1.75} className="relative z-10 transition-transform duration-200 ease-crisp group-hover:translate-x-0.5" />
                  </motion.button>

                  <p className="font-mono text-[10px] uppercase tracking-widish text-bone-600">
                    Submitting opens your email client with the message pre-filled.
                  </p>
                </form>
              )}
            </motion.div>

            {/* ── Sidebar: channels + location ── */}
            <motion.aside
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }}
              className="flex flex-col gap-10 lg:col-span-5"
            >
              {/* Channel list */}
              <div id="contact-channels">
                <p className="font-mono text-[10.5px] uppercase tracking-widish text-bone-500">Contact channels</p>
                <ul role="list" className="mt-5 flex flex-col gap-px overflow-hidden rounded-sm border border-ink-700/60 bg-ink-700/60">
                  {CHANNELS.map((c) => (
                    <li
                      key={c.value}
                      id={c.value}
                      className={`flex flex-col gap-1 px-5 py-4 transition-colors duration-150 ${
                        fields.channel === c.value ? "bg-hazard/10" : "bg-ink-950 hover:bg-ink-900"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className={`text-[14px] font-medium ${fields.channel === c.value ? "text-hazard" : "text-bone-200"}`}>
                          {c.label}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-widish text-bone-600">{c.sla}</span>
                      </div>
                      <span className="font-mono text-[10.5px] text-bone-600">{c.email}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Location */}
              <div id="location">
                <p className="font-mono text-[10.5px] uppercase tracking-widish text-bone-500">Registered office</p>
                <div className="mt-5 flex items-start gap-3">
                  <MapPin size={15} strokeWidth={1.5} className="mt-0.5 shrink-0 text-hazard" />
                  <div>
                    <p className="text-[15px] font-medium text-bone-100">GTQ Defence Systems Pvt. Ltd.</p>
                    <p className="mt-1 text-[14px] leading-relaxed text-bone-400">Ahmedabad, Gujarat, India</p>
                    <p className="mt-3 font-mono text-[10px] uppercase tracking-widish text-bone-600">
                      Est. Oct 2020 · CIN [open]
                    </p>
                  </div>
                </div>
              </div>

              {/* Confidentiality note */}
              <div className="rounded-sm border border-ink-700/50 bg-ink-900/40 p-5">
                <p className="font-mono text-[10px] uppercase tracking-widish text-hazard/70">Confidentiality</p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-bone-500">
                  All procurement and partnership communications are treated as confidential.
                  GTQ does not share enquiry details with third parties.
                </p>
              </div>
            </motion.aside>

          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
