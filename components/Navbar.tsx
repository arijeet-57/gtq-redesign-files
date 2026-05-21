"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import clsx from "clsx";
const NAV = [
  { label: "Mbotics", href: "#mbotics" },
  { label: "Technology", href: "#technology" },
  { label: "Applications", href: "#applications" },
  { label: "About", href: "#about" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-crisp",
        scrolled
          ? "border-b border-bone-200/70 bg-bone-50/85 backdrop-blur-md dark:border-ink-700/70 dark:bg-ink-950/80"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-[72px] sm:px-8">
        {/* Wordmark */}
        <a
          href="#"
          className="group flex items-center gap-2.5"
          aria-label="GTQ Defence Systems — home"
        >
          <span
            className="grid h-7 w-7 place-items-center rounded-[2px] bg-ink-950 font-mono text-[11px] font-medium tracking-widish text-bone-100 transition-colors duration-200 ease-crisp group-hover:bg-hazard dark:bg-bone-200 dark:text-ink-950 dark:group-hover:bg-hazard dark:group-hover:text-bone-100"
            aria-hidden="true"
          >
            GTQ
          </span>
          <span className="hidden flex-col leading-none sm:flex">
            <span className="text-[13px] font-medium tracking-tightish text-ink-950 dark:text-bone-200">
              GTQ Defence Systems
            </span>
            <span className="mt-1 font-mono text-[10px] uppercase tracking-widish text-bone-500">
              Build to Protect
            </span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-9 md:flex" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-tick text-[13px] font-medium tracking-tightish text-bone-700 transition-colors duration-200 ease-crisp hover:text-ink-950 dark:text-bone-400 dark:hover:text-bone-200"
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
            className="group relative hidden h-9 items-center gap-2 overflow-hidden rounded-sm border border-hazard/60 bg-hazard/30 px-4 text-[12.5px] font-medium tracking-tightish text-bone-100 shadow-[0_6px_24px_-12px_rgba(255,106,44,0.55)] backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 ease-crisp hover:border-hazard/80 hover:bg-hazard/50 md:inline-flex"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
            />
            <span className="relative z-10">Request a Briefing</span>
            <span aria-hidden="true" className="relative z-10 text-bone-100/85 transition-transform duration-200 ease-crisp group-hover:translate-x-0.5">
              →
            </span>
          </motion.a>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-bone-200 text-ink-950 transition-colors duration-200 ease-crisp hover:border-hazard hover:text-hazard dark:border-ink-700 dark:text-bone-200 md:hidden"
          >
            {open ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
            className="border-t border-bone-200 bg-bone-50/95 backdrop-blur-md md:hidden dark:border-ink-700 dark:bg-ink-950/95"
          >
            <nav className="mx-auto flex max-w-7xl flex-col px-5 py-4" aria-label="Mobile">
              {NAV.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.25 }}
                  className="flex items-center justify-between border-b border-bone-200 py-3.5 text-[15px] font-medium text-ink-950 transition-colors duration-200 ease-crisp hover:text-hazard dark:border-ink-800 dark:text-bone-200 dark:hover:text-hazard"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[11px] text-bone-500">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </motion.a>
              ))}
              <div className="mt-5 flex items-center justify-between gap-3">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="group relative inline-flex h-10 flex-1 items-center justify-center gap-2 overflow-hidden rounded-sm border border-hazard/60 bg-hazard/35 px-4 text-[13px] font-medium text-bone-100 shadow-[0_8px_24px_-12px_rgba(255,106,44,0.6)] backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 ease-crisp hover:border-hazard/80 hover:bg-hazard/55"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
                  />
                  <span className="relative z-10">Request a Briefing →</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
