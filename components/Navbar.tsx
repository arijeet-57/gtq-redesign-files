"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const NAV = [
  { label: "Mbotics",      href: "#mbotics",      n: "01" },
  { label: "Technology",   href: "#technology",   n: "02" },
  { label: "Applications", href: "#applications", n: "03" },
  { label: "About",        href: "/about",        n: "04" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.82);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">

        {/* ════════════════ TOP NAV (hero) ════════════════ */}
        {!scrolled && (
          <motion.header
            key="topnav"
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -30, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
            className="fixed inset-x-0 top-0 z-50"
          >
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-[72px] sm:px-8">

              {/* Wordmark */}
              <a href="#" className="group flex items-center gap-2.5" aria-label="GTQ Defence Systems — home">
                <span className="grid h-7 w-7 place-items-center rounded-[2px] bg-hazard font-mono text-[11px] font-medium tracking-widish text-white transition-colors duration-150 group-hover:bg-hazard/75">
                  GTQ
                </span>
                <span className="hidden flex-col leading-none sm:flex">
                  <span className="text-[13px] font-medium tracking-tightish text-bone-200 drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]">
                    GTQ Defence Systems
                  </span>
                  <span className="mt-0.5 font-mono text-[10px] uppercase tracking-widish text-bone-400">
                    Build to Protect
                  </span>
                </span>
              </a>

              {/* Desktop links */}
              <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
                {NAV.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="relative text-[13px] font-medium tracking-tightish text-bone-400 drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)] transition-colors duration-75 hover:text-white after:absolute after:inset-x-0 after:-bottom-1 after:h-[2px] after:scale-x-0 after:bg-hazard after:transition-none hover:after:scale-x-100"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              {/* Right cluster */}
              <div className="flex items-center gap-3">
                <motion.a
                  href="#contact"
                  whileTap={{ scale: 0.96 }}
                  className="group relative hidden h-9 items-center gap-2 overflow-hidden rounded-sm border border-hazard/60 bg-hazard/35 px-4 text-[12.5px] font-medium tracking-tightish text-white shadow-[0_6px_24px_-12px_rgba(255,106,44,0.6)] backdrop-blur-md transition-all duration-300 ease-crisp hover:border-hazard/80 hover:bg-hazard/55 md:inline-flex"
                >
                  <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />
                  <span className="relative z-10">Request a Briefing</span>
                  <span aria-hidden="true" className="relative z-10 text-white/80 transition-transform duration-200 ease-crisp group-hover:translate-x-0.5">→</span>
                </motion.a>

                <button
                  type="button"
                  onClick={() => setOpen((v) => !v)}
                  aria-expanded={open}
                  aria-controls="mobile-nav-top"
                  aria-label={open ? "Close menu" : "Open menu"}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/20 text-bone-200 backdrop-blur-sm transition-colors duration-200 ease-crisp hover:border-hazard hover:text-hazard md:hidden"
                >
                  {open ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
                </button>
              </div>
            </div>

            {/* Mobile drawer */}
            <AnimatePresence>
              {open && (
                <motion.div
                  id="mobile-nav-top"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="border-t border-ink-700/60 bg-ink-950/90 backdrop-blur-xl md:hidden"
                >
                  <nav className="mx-auto flex max-w-7xl flex-col px-5 py-4" aria-label="Mobile primary">
                    {NAV.map((item, i) => (
                      <motion.a
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.04 * i, duration: 0.2 }}
                        className="flex items-center justify-between border-b border-ink-800 py-3.5 text-[15px] font-medium text-bone-200 transition-colors duration-150 hover:text-hazard"
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-[11px] text-bone-600">{item.n}</span>
                      </motion.a>
                    ))}
                    <div className="mt-5">
                      <a
                        href="#contact"
                        onClick={() => setOpen(false)}
                        className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-sm border border-hazard/60 bg-hazard/35 px-4 text-[13px] font-medium text-white transition-colors duration-150 hover:bg-hazard/55"
                      >
                        Request a Briefing →
                      </a>
                    </div>
                  </nav>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.header>
        )}

        {/* ════════════════ LEFT SIDEBAR (scrolled) ════════════════ */}
        {scrolled && (
          <motion.aside
            key="sidenav"
            initial={{ x: -44, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -44, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
            className="fixed left-5 top-1/2 z-50 flex -translate-y-1/2 flex-col sm:left-7"
          >
            {/* Hazard accent rail */}
            <div aria-hidden="true" className="absolute -left-3 bottom-0 top-0 w-px bg-hazard/30" />

            {/* GTQ badge — scrolls back to top */}
            <a
              href="#top"
              aria-label="Scroll to top"
              className="group mb-6"
            >
              <span className="grid h-7 w-7 place-items-center rounded-[2px] bg-hazard font-mono text-[11px] font-medium tracking-widish text-white transition-colors duration-150 group-hover:bg-hazard/70">
                GTQ
              </span>
            </a>

            {/* Desktop nav links */}
            <nav className="hidden flex-col md:flex" aria-label="Side navigation">
              {NAV.map((item, i) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`group relative flex items-center gap-2.5 py-[9px] pl-3 text-bone-500 transition-colors duration-75 hover:text-white${i !== 0 ? " border-t border-ink-700/35" : ""}`}
                >
                  {/* snap left bar — brutal */}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 inset-y-[7px] w-[2px] scale-y-0 bg-hazard transition-none group-hover:scale-y-100"
                  />
                  <span className="font-mono text-[9px] tracking-widish text-hazard/45 transition-colors duration-75 group-hover:text-hazard">
                    {item.n}
                  </span>
                  <span className="text-[10.5px] font-medium uppercase tracking-widish">
                    {item.label}
                  </span>
                </a>
              ))}
            </nav>

            {/* Mobile hamburger (sidebar state) */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="mt-2 flex h-8 w-8 items-center justify-center rounded-sm border border-white/15 text-bone-300 transition-colors duration-150 hover:border-hazard hover:text-hazard md:hidden"
            >
              {open ? <X size={15} strokeWidth={1.5} /> : <Menu size={15} strokeWidth={1.5} />}
            </button>

            {/* Brief CTA — desktop only */}
            <a
              href="#contact"
              className="mt-6 hidden items-center gap-1.5 border border-hazard/40 bg-hazard/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widish text-hazard transition-all duration-75 hover:bg-hazard/25 hover:text-white md:flex"
            >
              Brief <span aria-hidden="true">→</span>
            </a>
          </motion.aside>
        )}

      </AnimatePresence>

      {/* Mobile slide-in drawer when sidebar is active */}
      <AnimatePresence>
        {scrolled && open && (
          <motion.div
            initial={{ x: -280, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -280, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
            className="fixed inset-y-0 left-0 z-40 w-64 border-r border-ink-700/60 bg-ink-950/95 pt-16 backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col px-5 pt-4" aria-label="Mobile side">
              {NAV.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.2 }}
                  className="flex items-center justify-between border-b border-ink-800 py-4 text-[15px] font-medium text-bone-200 transition-colors duration-150 hover:text-hazard"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[11px] text-bone-600">{item.n}</span>
                </motion.a>
              ))}
              <div className="mt-5">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-10 w-full items-center justify-center rounded-sm border border-hazard/60 bg-hazard/35 text-[13px] font-medium text-white transition-colors duration-150 hover:bg-hazard/55"
                >
                  Request a Briefing →
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
