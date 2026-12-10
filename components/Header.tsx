"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { BOOKING_URL, PHONE_DISPLAY, PHONE_HREF } from "@/lib/booking";

const NAV = [
  { label: "Treatment Menu", href: "#menu" },
  { label: "Find Your Focus", href: "#focus" },
  { label: "Client Notes", href: "#notes" },
  { label: "Visit", href: "#visit" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  // Lock the page behind the menu and let Escape close it.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open ]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-hairline bg-travertine/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-[72px] sm:px-8">
          <a href="#top" className="leading-none" aria-label="Belle Vie Esthetics, back to top">
            <span className="block font-display text-[22px] font-semibold tracking-[0.22em] text-ink sm:text-2xl">
              BELLE VIE
            </span>
            <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.3em] text-bronze">
              Esthetics · Natick, MA
            </span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[13px] font-medium tracking-wide text-ink/80 transition-colors duration-200 ease-out hover:text-bronze-deep"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover-lift inline-flex min-h-11 items-center bg-ink px-4 text-[13px] font-semibold tracking-wide text-travertine transition-colors duration-200 ease-out hover:bg-bronze-deep active:scale-[0.97] sm:px-5"
            >
              <span className="hidden sm:inline">Book Free Consultation</span>
              <span className="sm:hidden">Book</span>
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="inline-flex min-h-11 min-w-11 items-center justify-center border border-hairline text-ink lg:hidden"
            >
              <Menu size={20} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu: rendered as a sibling of the header, NOT inside it.
          The header carries backdrop-blur, which makes it the containing
          block for any fixed-position descendant. An overlay nested
          inside it collapses to the header's 64px height, its background
          paints only that strip, and the links spill over the hero photo
          with no backdrop. As a sibling, fixed inset-0 covers the viewport. */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="fixed inset-0 z-[60] flex min-h-dvh flex-col overflow-y-auto bg-travertine lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-hairline px-6">
              <span className="font-display text-[22px] font-semibold tracking-[0.22em] text-ink">
                BELLE VIE
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="inline-flex min-h-11 min-w-11 items-center justify-center border border-hairline text-ink"
              >
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>
            <nav className="flex flex-1 flex-col justify-center gap-2 px-6" aria-label="Mobile">
              {NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-hairline py-5 font-display text-4xl font-medium text-ink"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="shrink-0 px-6 pb-10">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-14 w-full items-center justify-center bg-ink text-sm font-semibold tracking-wide text-travertine active:scale-[0.98]"
              >
                Book Free Consultation ($0)
              </a>
              <a
                href={PHONE_HREF}
                className="mt-4 block text-center text-sm font-medium text-muted"
              >
                {PHONE_DISPLAY}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
