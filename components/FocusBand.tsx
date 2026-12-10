"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BOOKING_URL } from "@/lib/booking";

type Concern = {
  id: string;
  label: string;
  treatment: string;
  firstStep: string;
};

const CONCERNS: Concern[] = [
  {
    id: "dullness",
    label: "Dullness & Hydration",
    treatment: "HydroFacial",
    firstStep: "First step: a complimentary consultation, then your first HydroFacial.",
  },
  {
    id: "acne",
    label: "Acne & Texture",
    treatment: "Acne Facial",
    firstStep: "First step: a complimentary consultation, then an Acne Facial.",
  },
  {
    id: "contouring",
    label: "Contouring & Puffiness",
    treatment: "Signature Facial + Lymphatic Drainage Combo",
    firstStep: "First step: a complimentary consultation, then the combo, starting at $200+.",
  },
  {
    id: "smooth",
    label: "Smooth Hair-Free Skin",
    treatment: "Full Body IPL",
    firstStep: "First step: a complimentary consultation, then Full Body IPL at $180.",
  },
];

export default function FocusBand() {
  const [active, setActive] = useState(CONCERNS[0].id);
  const concern = CONCERNS.find((c) => c.id === active) ?? CONCERNS[0];

  return (
    <section id="focus" className="bg-ink text-travertine">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 lg:order-1">
            <div className="overflow-hidden">
              <img
                src="/images/room.jpg"
                alt="A bright, modern treatment room with a treatment table"
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.02]"
                loading="lazy"
              />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-travertine/70">
              The Natick treatment room, Suite 203.
            </p>
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="font-display text-4xl font-medium leading-[1.08] text-cream sm:text-5xl">
              Start with what bothers you most
            </h2>

            <div className="mt-9 border-t border-travertine/15" role="group" aria-label="Skin concerns">
              {CONCERNS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActive(c.id)}
                  aria-pressed={active === c.id}
                  className={`flex min-h-14 w-full items-center justify-between border-b border-travertine/15 px-1 text-left text-[15px] font-medium transition-colors duration-200 ease-out ${
                    active === c.id ? "text-cream" : "text-travertine/70 hover:text-travertine"
                  }`}
                >
                  {c.label}
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full transition-colors duration-200 ease-out ${
                      active === c.id ? "bg-bronze" : "bg-travertine/25"
                    }`}
                  />
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={concern.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                className="mt-8"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-bronze">
                  Recommended for you
                </p>
                <p className="mt-3 font-display text-3xl font-medium leading-tight text-cream sm:text-4xl">
                  {concern.treatment}
                </p>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-travertine/75">
                  {concern.firstStep}
                </p>
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-lift mt-7 inline-flex min-h-14 items-center justify-center bg-bronze px-7 text-sm font-semibold tracking-wide text-ink transition-colors duration-200 ease-out hover:bg-cream active:scale-[0.97]"
                >
                  Book Your Free Consultation
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
