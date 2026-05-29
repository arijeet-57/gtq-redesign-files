"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";

const ROUTES = [
  { label: "Home",    href: "/" },
  { label: "Product", href: "/product" },
  { label: "About",   href: "/about" },
  { label: "Contact", href: "/contact" },
];

const PAGE_SECTIONS: Record<string, { n: string; label: string; href: string }[]> = {
  "/": [
    { n: "01", label: "Platform",     href: "#mbotics" },
    { n: "02", label: "Technology",   href: "#technology" },
    { n: "03", label: "Applications", href: "#applications" },
    { n: "04", label: "Built in India", href: "#about" },
    { n: "05", label: "Contact",      href: "#contact" },
  ],
  "/about": [
    { n: "01", label: "Mission",    href: "#mission" },
    { n: "02", label: "Goals",      href: "#goals" },
    { n: "03", label: "Values",     href: "#values" },
    { n: "04", label: "Leadership", href: "#leadership" },
    { n: "05", label: "Timeline",   href: "#timeline" },
  ],
  "/contact": [
    { n: "01", label: "Form",        href: "#channels" },
    { n: "02", label: "Procurement", href: "#procurement" },
    { n: "03", label: "Partnerships", href: "#partnerships" },
    { n: "04", label: "Press",       href: "#press" },
    { n: "05", label: "Location",    href: "#location" },
  ],
  "/product": [
    { n: "01", label: "Overview",  href: "#overview" },
    { n: "02", label: "Demo",      href: "#demo" },
    { n: "03", label: "Platform",  href: "#platform" },
    { n: "04", label: "Headset",   href: "#headset" },
    { n: "05", label: "Workflow",  href: "#workflow" },
    { n: "06", label: "Scenarios", href: "#scenarios" },
    { n: "07", label: "Systems",   href: "#systems" },
  ],
};

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const sections = PAGE_SECTIONS[pathname] ?? [];

  // Scroll threshold: large on home (past the hero), small on other pages
  const threshold =
    typeof window !== "undefined"
      ? pathname === "/"
        ? window.innerHeight * 0.82
        : 100
      : 400;

  useEffect(() => {
    const t = pathname === "/" ? window.innerHeight * 0.82 : 100;
    const onScroll = () => setScrolled(window.scrollY > t);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const contactHref = pathname === "/" ? "#contact" : "/#contact";

  return (
    <>
      {/* ════════════════ TOP NAV — always fixed, routes only ════════════════ */}
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-crisp ${
          scrolled
            ? "border-b border-ink-700/60 bg-ink-950/85 shadow-[0_1px_24px_rgba(0,0,0,0.4)] backdrop-blur-xl"
            : ""
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-[72px] sm:px-8">

          {/* Wordmark */}
          <a href="/" className="group flex items-center gap-2.5" aria-label="GTQ Defence Systems — home">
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

          {/* Desktop route links */}
          <nav className="hidden items-center gap-8 md:flex" aria-label="Site routes">
            {ROUTES.map((item) => {
              const active = pathname === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`group relative text-[13px] font-medium tracking-tightish drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)] transition-colors duration-150 hover:text-white ${
                    active ? "text-white" : "text-bone-400"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`mr-0.5 inline-block font-mono text-hazard transition-all duration-200 ease-crisp group-hover:translate-x-0 group-hover:opacity-100 ${active ? "translate-x-0 opacity-100" : "translate-x-1 opacity-0"}`}
                  >[</span>
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`ml-0.5 inline-block font-mono text-hazard transition-all duration-200 ease-crisp group-hover:translate-x-0 group-hover:opacity-100 ${active ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0"}`}
                  >]</span>
                </a>
              );
            })}
          </nav>

          {/* Right cluster */}
          <div className="flex items-center gap-3">
            <motion.a
              href={contactHref}
              whileTap={{ scale: 0.96 }}
              className="group relative hidden h-9 items-center gap-2 overflow-hidden rounded-sm border border-hazard/60 bg-hazard/35 px-4 text-[12.5px] font-medium tracking-tightish text-white shadow-[0_6px_24px_-12px_rgba(57,211,83,0.6)] backdrop-blur-md transition-all duration-300 ease-crisp hover:border-hazard/80 hover:bg-hazard/55 md:inline-flex"
            >
              <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />
              <span className="relative z-10">Request a Briefing</span>
              <span aria-hidden="true" className="relative z-10 text-white/80 transition-transform duration-200 ease-crisp group-hover:translate-x-0.5">→</span>
            </motion.a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/20 text-bone-200 backdrop-blur-sm transition-colors duration-200 ease-crisp hover:border-hazard hover:text-hazard md:hidden"
            >
              {open ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
            </button>
          </div>
        </div>

        {/* Mobile drawer — routes + page sections */}
        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-nav"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="border-t border-ink-700/60 bg-ink-950/95 backdrop-blur-xl md:hidden"
            >
              <div className="mx-auto max-w-7xl px-5 py-4">
                {/* Routes */}
                <p className="mb-2 font-mono text-[9.5px] uppercase tracking-widish text-bone-600">Pages</p>
                <nav className="flex flex-col" aria-label="Mobile routes">
                  {ROUTES.map((item, i) => (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * i, duration: 0.2 }}
                      className={`flex items-center justify-between border-b border-ink-800 py-3 text-[15px] font-medium transition-colors duration-150 hover:text-hazard ${
                        pathname === item.href ? "text-white" : "text-bone-300"
                      }`}
                    >
                      {item.label}
                    </motion.a>
                  ))}
                </nav>

                {/* Page sections */}
                {sections.length > 0 && (
                  <>
                    <p className="mb-2 mt-5 font-mono text-[9.5px] uppercase tracking-widish text-bone-600">On this page</p>
                    <nav className="flex flex-col" aria-label="Mobile sections">
                      {sections.map((s, i) => (
                        <motion.a
                          key={s.href}
                          href={s.href}
                          onClick={() => setOpen(false)}
                          initial={{ opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.04 * (ROUTES.length + i), duration: 0.2 }}
                          className="flex items-center justify-between border-b border-ink-800 py-3 text-[14px] text-bone-300 transition-colors duration-150 hover:text-hazard"
                        >
                          <span>{s.label}</span>
                          <span className="font-mono text-[10px] text-bone-600">{s.n}</span>
                        </motion.a>
                      ))}
                    </nav>
                  </>
                )}

                <div className="mt-5">
                  <a
                    href={contactHref}
                    onClick={() => setOpen(false)}
                    className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-sm border border-hazard/60 bg-hazard/35 px-4 text-[13px] font-medium text-white transition-colors duration-150 hover:bg-hazard/55"
                  >
                    Request a Briefing →
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* ════════════════ LEFT SIDEBAR — page sections, appears on scroll ════════════════ */}
      <AnimatePresence>
        {scrolled && sections.length > 0 && (
          <motion.aside
            key={`sidebar-${pathname}`}
            initial={{ x: -44, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -44, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
            className="fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col md:flex sm:left-7"
          >
            {/* Accent rail */}
            <div aria-hidden="true" className="absolute -left-3 bottom-0 top-0 w-px bg-hazard/25" />

            {/* GTQ badge — back to top */}
            <a
              href={pathname === "/" ? "#top" : "/"}
              aria-label={pathname === "/" ? "Scroll to top" : "Back to home"}
              className="group mb-5"
            >
              <span className="grid h-7 w-7 place-items-center rounded-[2px] bg-hazard font-mono text-[11px] font-medium tracking-widish text-white transition-colors duration-150 group-hover:bg-hazard/70">
                GTQ
              </span>
            </a>

            {/* Section links */}
            <nav className="flex flex-col" aria-label="Page sections">
              {sections.map((s, i) => (
                <a
                  key={s.href}
                  href={s.href}
                  className={`group relative flex items-center gap-2.5 py-[9px] pl-3 text-bone-500 transition-colors duration-75 hover:text-white${
                    i !== 0 ? " border-t border-ink-700/35" : ""
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-[7px] left-0 w-[2px] scale-y-0 bg-hazard transition-none group-hover:scale-y-100"
                  />
                  <span className="font-mono text-[9px] tracking-widish text-hazard/45 transition-colors duration-75 group-hover:text-hazard">
                    {s.n}
                  </span>
                  <span className="text-[10.5px] font-medium uppercase tracking-widish">
                    {s.label}
                  </span>
                </a>
              ))}
            </nav>

            {/* Brief CTA */}
            <a
              href={contactHref}
              className="mt-5 flex items-center gap-1.5 border border-hazard/40 bg-hazard/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widish text-hazard transition-all duration-75 hover:bg-hazard/25 hover:text-white"
            >
              Brief <span aria-hidden="true">→</span>
            </a>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
