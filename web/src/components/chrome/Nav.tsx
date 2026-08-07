"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AvailabilityIndicator } from "@/components/chrome/AvailabilityIndicator";
import { navSections } from "@/lib/sections";
import { cn } from "@/lib/cn";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = navSections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    // IntersectionObserver's own entry.boundingClientRect/isIntersecting can
    // be a stale snapshot from the moment observation started (observed in
    // practice: the footer's first callback reported a rect near the top of
    // the page before immediately correcting itself). Re-measuring the
    // target live at callback time sidesteps that staleness entirely,
    // regardless of when observation begins.
    const observer = new IntersectionObserver(
      (entries) => {
        const viewportCenter = window.innerHeight / 2;
        entries.forEach((entry) => {
          const rect = entry.target.getBoundingClientRect();
          if (rect.top <= viewportCenter && rect.bottom >= viewportCenter) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <motion.nav
        layout
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className={cn(
          "flex w-full items-center justify-between gap-6 rounded-full border border-ink/10 bg-paper/80 backdrop-blur-md transition-[max-width,padding] duration-300",
          scrolled ? "max-w-[560px] px-4 py-2" : "max-w-[1200px] px-6 py-3",
        )}
      >
        <Link
          href="#hero"
          className="group flex items-center gap-1.5 font-display text-lg font-bold tracking-tight text-ink"
          aria-label="Back to top"
        >
          K
          {/* The full stop is a cricket ball that spins up when you go for it. */}
          <span
            aria-hidden="true"
            className="mt-2 h-2 w-2 rounded-full bg-ball transition-transform duration-300 group-hover:scale-150"
          />
        </Link>

        <ul className="hidden items-center gap-6 font-mono text-xs tracking-widest uppercase md:flex">
          {navSections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className={cn(
                  "transition-colors hover:text-data",
                  activeId === section.id ? "font-bold text-data" : "text-ink-muted",
                )}
              >
                {section.navLabel}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <AvailabilityIndicator compact={scrolled} />
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            className="flex h-11 w-11 items-center justify-center rounded-full text-ink md:hidden"
          >
            <span className="sr-only">Menu</span>
            <div className="flex flex-col gap-1.5">
              <span className="block h-[1.5px] w-5 bg-ink" />
              <span className="block h-[1.5px] w-5 bg-ink" />
            </div>
          </button>
        </div>
      </motion.nav>

      {menuOpen && (
        <div className="absolute top-20 right-4 left-4 rounded-2xl border border-ink/10 bg-paper p-6 shadow-lg md:hidden">
          <ul className="flex flex-col gap-4 font-mono text-sm tracking-widest uppercase">
            {navSections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="block py-1 text-ink"
                >
                  {section.navLabel}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
