"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck,
  CalendarDays,
  Compass,
  Droplets,
  Flower2,
  MessageCircle,
  RefreshCw,
  Sparkles,
  Star,
  Sun,
  Waves,
  Zap,
} from "lucide-react";

/* Interactive Treatment Finder: two quick questions, then a matched
   service recommendation with a direct booking button. Client-side only.
   Booking lives on GlossGenius; see BOOKING_URL below. */
const BOOKING_URL = "https://belleviebyandreiamiranda.glossgenius.com/";

const GOALS = [
  { id: "glow", label: "HydroFacial & Glow", icon: Sparkles },
  { id: "acne", label: "Acne & Skin Clarity", icon: Droplets },
  { id: "lymph", label: "Dermaplaning & Lymphatic Sculpt", icon: Waves },
  { id: "ipl", label: "IPL Hair Removal", icon: Zap },
  { id: "body", label: "Body Contouring & Massage", icon: Flower2 },
  { id: "consult", label: "Free Consultation", icon: MessageCircle },
];

const PREFERENCES = [
  { id: "first", label: "First-Time Visit", icon: Star },
  { id: "maintenance", label: "Maintenance Plan", icon: RefreshCw },
  { id: "event", label: "Event Prep", icon: CalendarDays },
  { id: "unsure", label: "Not Sure Yet", icon: Compass },
];

const RECOMMENDATIONS: Record<
  string,
  { service: string; text: string; price: string; icon: typeof Sun }
> = {
  glow: {
    service: "Signature & Corrective Facials",
    text: "Start with the Belle Vie Signature Facial or a HydroFacial. Deep cleansing, hydration, and a fresh glow that lasts for days.",
    price: "Facials planned for your skin",
    icon: Sparkles,
  },
  acne: {
    service: "Signature & Corrective Facials",
    text: "An Acne Facial or Derma Peel protocol, planned for your skin and checked at a free follow-up evaluation.",
    price: "Acne Facial and Derma Peel protocols",
    icon: Droplets,
  },
  lymph: {
    service: "Dermaplaning & Lymphatic Drainage",
    text: "The signature Facial + Lymphatic Drainage combo. Smooth skin, less puffiness, and a lighter feel in one visit.",
    price: "Combo starting at $200+",
    icon: Waves,
  },
  ipl: {
    service: "IPL Hair Removal",
    text: "Gentle Intense Pulsed Light for targeted areas or full body, planned for your skin type and your comfort.",
    price: "Full Body $180",
    icon: Zap,
  },
  body: {
    service: "Body Contouring & Relaxation Massage",
    text: "Targeted body sculpting with a soothing women-only relaxation massage in a calm, private room.",
    price: "Massage $120",
    icon: Flower2,
  },
  consult: {
    service: "Complimentary Consultation",
    text: "Book a complimentary skin and body consultation, $0. We look at your skin together and plan from there.",
    price: "Consultation and follow-up $0",
    icon: MessageCircle,
  },
};

const PREFERENCE_NOTES: Record<string, string> = {
  first:
    "First visit? We take our time and explain every step before we start.",
  maintenance: "A steady plan, booked around your schedule.",
  event: "Timed so your skin looks its best on the day.",
  unsure: "No pressure. The consultation is free, and the plan is yours to take home.",
};

const STEP_TITLES = [
  "What is your primary goal?",
  "How would you like to plan it?",
  "Your matched treatment",
];

function OptionGrid({
  options,
  selected,
  onSelect,
  label,
}: {
  options: { id: string; label: string; icon: typeof Sun }[];
  selected: string | null;
  onSelect: (id: string) => void;
  label: string;
}) {
  return (
    <fieldset>
      <legend className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-text">
        {label}
      </legend>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {options.map((opt) => {
          const Icon = opt.icon;
          const active = selected === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              aria-pressed={active}
              onClick={() => onSelect(opt.id)}
              className={`flex min-h-12 items-center gap-3 rounded-2xl border px-4 text-left text-[15px] font-medium transition-[border-color,background-color,transform] duration-200 active:scale-[0.98] ${
                active
                  ? "border-gold-deep bg-rose-mist text-espresso shadow-[0_8px_24px_-12px_rgba(201,162,75,0.55)]"
                  : "border-line bg-white/70 text-ink hover:border-gold-deep/60"
              }`}
            >
              <Icon
                className={`h-5 w-5 shrink-0 ${active ? "text-gold-text" : "text-muted"}`}
                strokeWidth={1.8}
              />
              {opt.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export default function Wizard() {
  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState<string | null>(null);
  const [preference, setPreference] = useState<string | null>(null);
  const reduce = useReducedMotion();

  const canContinue = step === 0 ? goal !== null : step === 1 ? preference !== null : true;

  function next() {
    if (!canContinue) return;
    setStep((s) => Math.min(s + 1, 2));
  }

  function reset() {
    setStep(0);
    setGoal(null);
    setPreference(null);
  }

  const stepAnim = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, x: 24 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -24 },
      };

  const recommendation = goal ? RECOMMENDATIONS[goal] : null;
  const RecIcon = recommendation?.icon;

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-text">
          Step {step + 1} of 3
        </p>
        <div className="flex gap-1.5" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ${
                i === step ? "w-8 bg-gold" : i < step ? "w-1.5 bg-gold-deep/60" : "w-1.5 bg-line"
              }`}
            />
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={stepAnim.initial}
          animate={stepAnim.animate}
          exit={stepAnim.exit}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <h3 className="font-display text-[26px] font-semibold leading-snug text-espresso sm:text-3xl">
            {STEP_TITLES[step]}
          </h3>

          <div className="mt-6">
            {step === 0 && (
              <OptionGrid label="Choose one" options={GOALS} selected={goal} onSelect={setGoal} />
            )}

            {step === 1 && (
              <OptionGrid
                label="Choose one"
                options={PREFERENCES}
                selected={preference}
                onSelect={setPreference}
              />
            )}

            {step === 2 && recommendation && RecIcon && (
              <div className="rounded-2xl border border-line-gold/60 bg-white/70 p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-line-gold/50 bg-rose-mist text-gold-text">
                    <RecIcon className="h-6 w-6" strokeWidth={1.6} />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-text">
                      Your match
                    </p>
                    <p className="mt-1 font-display text-2xl font-semibold leading-tight text-espresso">
                      {recommendation.service}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-[15px] leading-relaxed text-muted">
                  {recommendation.text}
                </p>
                <p className="mt-3 text-[15px] font-semibold text-espresso">
                  {recommendation.price}
                </p>
                {preference && (
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">
                    {PREFERENCE_NOTES[preference]}
                  </p>
                )}
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex h-13 w-full items-center justify-center gap-2 rounded-full bg-espresso px-7 py-3.5 text-[15px] font-semibold text-ivory transition-transform duration-200 active:scale-95 sm:w-auto sm:px-8"
                >
                  <CalendarCheck className="h-5 w-5" strokeWidth={1.8} />
                  Book Your Free Consultation
                </a>
                <button
                  type="button"
                  onClick={reset}
                  className="mt-4 min-h-11 w-full text-sm font-medium text-gold-text underline-offset-4 transition-colors duration-200 hover:text-gold-dark hover:underline sm:w-auto"
                >
                  Start over
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {step < 2 && (
        <div className="mt-8 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(s - 1, 0))}
            disabled={step === 0}
            className="min-h-12 rounded-full px-5 text-sm font-semibold text-muted transition-colors duration-200 hover:text-espresso disabled:opacity-0"
          >
            Back
          </button>
          <button
            type="button"
            onClick={next}
            disabled={!canContinue}
            className="flex h-12 items-center gap-2 rounded-full bg-espresso px-7 text-sm font-semibold text-ivory transition-[transform,opacity] duration-200 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Continue
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>
      )}
    </div>
  );
}
