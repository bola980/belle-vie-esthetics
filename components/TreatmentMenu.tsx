"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { BOOKING_URL } from "@/lib/booking";

type MenuItem = { name: string; desc: string; price: string };
type Category = { id: string; label: string; items: MenuItem[] };

const CATEGORIES: Category[] = [
  {
    id: "facials",
    label: "Facials & Peels",
    items: [
      { name: "Belle Vie Signature Facial", desc: "Our signature facial, planned around your skin on the day.", price: "Custom Quote / Deposit" },
      { name: "HydroFacial", desc: "Deep cleanse and hydration for a clear, rested glow.", price: "Custom Quote / Deposit" },
      { name: "Classic Facial", desc: "A thorough cleanse, exfoliation and mask for everyday skin.", price: "Custom Quote / Deposit" },
      { name: "Acne Facial", desc: "Targeted care for breakouts, congestion and oily skin.", price: "Custom Quote / Deposit" },
      { name: "Back Facial", desc: "The same careful facial care, for the back.", price: "Custom Quote / Deposit" },
      { name: "Derma Peel", desc: "A light peel to refresh tone and texture.", price: "Custom Quote / Deposit" },
    ],
  },
  {
    id: "lymphatic",
    label: "Dermaplaning & Lymphatic",
    items: [
      { name: "Precision Dermaplaning", desc: "Gentle exfoliation that leaves skin smooth and bright.", price: "Custom Quote / Deposit" },
      { name: "Facial Lymphatic Drainage", desc: "Light, rhythmic drainage to ease puffiness and tension.", price: "Custom Quote / Deposit" },
      { name: "Signature Facial + Lymphatic Drainage Combo", desc: "Our facial and lymphatic drainage in one appointment.", price: "Starting at $200+" },
    ],
  },
  {
    id: "ipl",
    label: "IPL Hair Removal",
    items: [
      { name: "Targeted Area Sessions", desc: "IPL for one area, on a plan that fits your routine.", price: "Custom Quote / Deposit" },
      { name: "Full Body IPL", desc: "Full body IPL across a course of sessions.", price: "$180" },
    ],
  },
  {
    id: "body",
    label: "Body & Massage",
    items: [
      { name: "Targeted Body Contouring", desc: "Focused sculpting care for stubborn areas.", price: "Custom Quote / Deposit" },
      { name: "Women-Only Relaxation Massage", desc: "A calm, unhurried massage for women, in a private room.", price: "$120" },
    ],
  },
  {
    id: "consultations",
    label: "Consultations",
    items: [
      { name: "Complimentary Skin & Body Consultation", desc: "Meet the team, talk through your skin, and plan next steps.", price: "$0" },
      { name: "Follow-Up Evaluation", desc: "A check-in after treatment, to keep your plan on track.", price: "$0" },
    ],
  },
];

export default function TreatmentMenu() {
  const [active, setActive] = useState(CATEGORIES[0].id);
  const category = CATEGORIES.find((c) => c.id === active) ?? CATEGORIES[0];

  return (
    <section id="menu" className="bg-cream">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex flex-col gap-4 border-b border-hairline pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-4xl font-medium leading-[1.08] text-ink sm:text-5xl">
              The menu
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            Five groups of care, priced plainly. Reserve any treatment
            straight from the menu.
          </p>
        </div>

        <div
          className="no-scrollbar -mx-5 flex gap-7 overflow-x-auto border-b border-hairline px-5 sm:mx-0 sm:px-0"
          role="tablist"
          aria-label="Treatment categories"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active === cat.id}
              onClick={() => setActive(cat.id)}
              className={`tab shrink-0 border-b-2 py-4 text-sm font-semibold tracking-wide transition-colors duration-200 ease-out ${
                active === cat.id
                  ? "border-bronze text-ink"
                  : "border-transparent text-muted hover:text-ink"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          >
            {category.items.map((item) => (
              <div
                key={item.name}
                className="grid gap-2 border-b border-hairline py-6 sm:grid-cols-12 sm:items-center sm:gap-6"
              >
                <div className="sm:col-span-7">
                  <h3 className="font-display text-[22px] font-medium leading-snug text-ink sm:text-2xl">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {item.desc}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-4 sm:col-span-5 sm:justify-end">
                  <span className="font-display text-lg font-medium text-ink">
                    {item.price}
                  </span>
                  <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Reserve ${item.name}`}
                    className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-bronze-deep transition-colors duration-200 ease-out hover:text-ink"
                  >
                    Reserve
                    <ArrowUpRight size={16} strokeWidth={1.75} />
                  </a>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        <p className="mt-6 text-xs leading-relaxed text-muted">
          Prices shown are verified. Treatments marked Custom Quote / Deposit
          are priced at your consultation.
        </p>
      </div>
    </section>
  );
}
