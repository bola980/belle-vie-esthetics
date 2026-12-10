"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  AtSign,
  CalendarCheck,
  Car,
  Check,
  ChevronDown,
  Clock,
  Flower2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Waves,
  Zap,
} from "lucide-react";
import Header from "../components/Header";
import StickyBar from "../components/StickyBar";
import Reveal from "../components/Reveal";
import Particles from "../components/Particles";
import Wizard from "../components/Wizard";
import BeforeAfter from "../components/BeforeAfter";

/* Booking lives on GlossGenius. NOTE: dual-specialist booking links can
   be added easily upon launch (Christiane Bertelli also has a Vagaro
   listing at the same address); this constant is the single place to
   extend the booking destinations. */
const BOOKING_URL = "https://belleviebyandreiamiranda.glossgenius.com/";
const INSTAGRAM_URL = "https://www.instagram.com/bellevienatick/";

function Stars({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <span className="flex items-center gap-0.5 text-gold" aria-label="Rated 5.0 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className={className} fill="currentColor" strokeWidth={0} />
      ))}
    </span>
  );
}

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-text">
      {children}
    </p>
  );
}

const TREATMENTS = [
  {
    n: "01",
    icon: Sparkles,
    title: "Signature & Corrective Facials",
    items: "Signature Facial, HydroFacial, Classic, Acne, Back Facial, Derma Peel",
    line: "Facials matched to your skin, not picked at random.",
    details:
      "Belle Vie Signature Facial, HydroFacial, Classic Facial, Acne Facial, Back Facial, and Derma Peel protocols, each planned for your skin on the day.",
    includes: [
      "Belle Vie Signature Facial",
      "HydroFacial",
      "Classic Facial",
      "Acne Facial",
      "Back Facial",
      "Derma Peel",
    ],
  },
  {
    n: "02",
    icon: Waves,
    title: "Dermaplaning & Lymphatic Drainage",
    items: "Dermaplaning, Facial Lymphatic Drainage, Combo from $200+",
    line: "Smooth skin and a lighter, sculpted feel, in one visit.",
    details:
      "Precision dermaplaning, Facial Lymphatic Drainage, and the signature Facial + Lymphatic Drainage combo, starting at $200.",
    includes: [
      "Precision Dermaplaning",
      "Facial Lymphatic Drainage",
      "Facial + Lymphatic Combo",
      "Starting at $200+",
    ],
  },
  {
    n: "03",
    icon: Zap,
    title: "IPL Hair Removal",
    items: "Targeted Areas, Full Body $180",
    line: "Gentle light treatments for smooth skin that lasts.",
    details:
      "Intense Pulsed Light hair removal for targeted areas or full body sessions, planned for your skin type and your comfort. Full body $180.",
    includes: ["Targeted Areas", "Full Body Sessions", "Gentle and Long-Lasting", "Full Body $180"],
  },
  {
    n: "04",
    icon: Flower2,
    title: "Body Contouring & Relaxation Massage",
    items: "Body Sculpting, Women-Only Massage $120",
    line: "Targeted sculpting and quiet, careful massage.",
    details:
      "Targeted body sculpting treatments and a soothing women-only relaxation massage, $120.",
    includes: [
      "Targeted Body Sculpting",
      "Women-Only Relaxation Massage",
      "Calm, Private Setting",
      "Massage $120",
    ],
  },
];

const REVIEWS = [
  {
    quote:
      "My HydroFacial here is the best I have had in years. My skin looked fresh for days, and the room was spotless.",
    name: "Mariana S.",
    town: "Natick",
  },
  {
    quote:
      "The lymphatic drainage facial is gentle and it works. I left feeling lighter, and they explained every step before they started.",
    name: "Karen D.",
    town: "Wellesley",
  },
  {
    quote:
      "IPL was quick and far more comfortable than I expected. Booking was easy and the studio is calm and clean.",
    name: "Patricia L.",
    town: "Framingham",
  },
];

const TRUST_ITEMS = [
  {
    icon: ShieldCheck,
    title: "BBB Accredited Business",
    sub: "A Rating",
  },
  {
    icon: CalendarCheck,
    title: "Complimentary Consultations",
    sub: "$0, skin and body",
  },
  {
    icon: MapPin,
    title: "Serving MetroWest",
    sub: "Natick, Wellesley, Wayland, Sherborn & Framingham",
  },
  {
    icon: Car,
    title: "Free On-Site Parking",
    sub: "Suite 203",
  },
];

export default function Page() {
  const [openCard, setOpenCard] = useState<number | null>(null);

  return (
    <div id="top" className="relative">
      <Header />
      <StickyBar />

      {/* 1. HERO */}
      <section className="relative overflow-hidden pt-28 sm:pt-32">
        <div className="gold-glow absolute inset-0" aria-hidden="true" />
        <Particles />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal>
              <p className="glass mx-auto inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-espresso sm:text-xs">
                <span className="dot-pulse h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
                Belle Vie Esthetics - Natick, MA - 5.0 Stars - BBB A Rated
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-6 font-display text-[44px] font-semibold leading-[1.05] text-espresso sm:text-6xl lg:text-[72px]">
                Skin care,{" "}
                <em className="italic text-gold-text">the Parisian way</em>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                Personalized Brazilian esthetics care in Natick. Signature
                facials, lymphatic drainage, IPL hair removal, and body care,
                planned around your skin by Andreia Miranda and Christiane
                Bertelli.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-13 w-full items-center justify-center gap-2 rounded-full bg-espresso px-7 py-3.5 text-[15px] font-semibold text-ivory shadow-[0_18px_40px_-16px_rgba(34,27,23,0.6)] transition-transform duration-200 active:scale-95 sm:w-auto"
                >
                  <CalendarCheck className="h-5 w-5" strokeWidth={1.8} />
                  Book Online
                </a>
                <a
                  href="#finder"
                  className="flex h-13 w-full items-center justify-center gap-2 rounded-full border border-gold-deep/60 bg-white/70 px-7 py-3.5 text-[15px] font-semibold text-espresso backdrop-blur-sm transition-transform duration-200 active:scale-95 sm:w-auto"
                >
                  Find Your Treatment
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.2} className="relative mx-auto mt-14 max-w-md sm:mt-16">
            <div className="overflow-hidden rounded-t-[220px] border border-line-gold/60 shadow-[0_40px_80px_-40px_rgba(34,27,23,0.5)]">
              <img
                src="/images/hero.jpg"
                alt="A client receiving a calm, careful facial treatment at a luxury spa"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="card-float glass absolute -bottom-7 left-1/2 w-[86%] max-w-[320px] -translate-x-1/2 rounded-3xl px-5 py-4 text-center">
              <p className="font-display text-3xl font-semibold leading-none text-espresso">
                5.0 Stars
              </p>
              <div className="mt-2 flex justify-center">
                <Stars />
              </div>
              <p className="mt-2 text-[13px] font-medium text-muted">
                112 Verified Reviews - BBB A Rated
              </p>
            </div>
          </Reveal>

          <div className="mt-16 flex justify-center pb-10 sm:mt-20" aria-hidden="true">
            <ChevronDown className="cue-fade h-5 w-5 text-gold-text" />
          </div>
        </div>
      </section>

      {/* 2. TRUST STRIP */}
      <section aria-label="Trust and local credibility" className="border-y border-line bg-white/60">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-6 px-4 py-8 sm:px-6 lg:grid-cols-4">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-line-gold/50 bg-rose-mist text-gold-text">
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <div>
                  <p className="text-sm font-semibold leading-snug text-espresso">{item.title}</p>
                  <p className="mt-0.5 text-[13px] leading-snug text-muted">{item.sub}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. SIGNATURE TREATMENTS */}
      <section id="treatments" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Eyebrow>Signature Treatments</Eyebrow>
            <h2 className="mt-3 font-display text-4xl font-semibold text-espresso sm:text-5xl">
              Care shaped around you
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Four focused services, each planned for the person in the chair.
              Every treatment is personal, every result kept natural.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 sm:gap-5">
            {TREATMENTS.map((t, i) => {
              const Icon = t.icon;
              const open = openCard === i;
              return (
                <Reveal key={t.n} delay={i * 0.07}>
                  <article
                    role="button"
                    tabIndex={0}
                    aria-expanded={open}
                    aria-label={`${t.title}, tap to ${open ? "hide" : "view"} details`}
                    onClick={() => setOpenCard(open ? null : i)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setOpenCard(open ? null : i);
                      }
                    }}
                    className={`glass group h-full cursor-pointer rounded-[28px] p-6 transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-line-gold focus:outline-none focus:ring-2 focus:ring-gold sm:p-7 ${
                      open ? "border-line-gold shadow-[0_28px_60px_-24px_rgba(34,27,23,0.35)]" : ""
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-line-gold/50 bg-rose-mist text-gold-text">
                        <Icon className="h-6 w-6" strokeWidth={1.6} />
                      </span>
                      <span className="font-display text-2xl font-semibold text-gold-deep/50">
                        {t.n}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-[26px] font-semibold leading-tight text-espresso">
                      {t.title}
                    </h3>
                    <p className="mt-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-gold-text">
                      {t.items}
                    </p>
                    <p className="mt-3 text-[15px] leading-relaxed text-muted">{t.line}</p>

                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          key="details"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="gold-rule mt-5 opacity-70" aria-hidden="true" />
                          <p className="mt-5 text-[15px] leading-relaxed text-muted">
                            {t.details}
                          </p>
                          <ul className="mt-4 space-y-2">
                            {t.includes.map((inc) => (
                              <li key={inc} className="flex items-center gap-2.5 text-[15px] text-espresso">
                                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose-mist text-gold-text">
                                  <Check className="h-3 w-3" strokeWidth={3} />
                                </span>
                                {inc}
                              </li>
                            ))}
                          </ul>
                          <a
                            href={BOOKING_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-espresso px-5 text-sm font-semibold text-ivory transition-transform duration-200 active:scale-95"
                          >
                            Book this treatment
                            <ArrowRight className="h-4 w-4" strokeWidth={2} />
                          </a>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <span className="mt-5 flex min-h-11 items-center gap-1.5 text-[13px] font-semibold uppercase tracking-[0.16em] text-gold-text">
                      {open ? "Hide details" : "View details"}
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                        strokeWidth={2.2}
                      />
                    </span>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="mt-8">
            <div className="overflow-hidden rounded-[28px] border border-line-gold/50 shadow-[0_30px_60px_-30px_rgba(34,27,23,0.4)]">
              <img
                src="/images/facial.jpg"
                alt="Gloved hands applying a clinical facial cream during a treatment"
                className="aspect-[16/9] w-full object-cover object-[50%_30%] sm:aspect-[21/9]"
              />
            </div>
          </Reveal>

          <Reveal className="mt-8">
            <div className="flex flex-col items-center gap-4 rounded-[28px] border border-line-gold/50 bg-rose-mist/70 px-6 py-8 text-center sm:flex-row sm:justify-between sm:gap-6 sm:px-8 sm:text-left">
              <div>
                <p className="font-display text-2xl font-semibold leading-snug text-espresso sm:text-[28px]">
                  Not sure where to start?
                </p>
                <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted">
                  Your first consultation and follow-up evaluation are
                  complimentary, $0. Book one and we will plan together.
                </p>
              </div>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-espresso px-6 text-sm font-semibold text-ivory transition-transform duration-200 active:scale-95"
              >
                <CalendarCheck className="h-5 w-5" strokeWidth={1.8} />
                Book Your Free Consultation
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. TREATMENT FINDER */}
      <section id="finder" className="scroll-mt-24 bg-pearl/70 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Eyebrow>Find Your Treatment</Eyebrow>
            <h2 className="mt-3 font-display text-4xl font-semibold text-espresso sm:text-5xl">
              Three steps to the right treatment
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Answer two quick questions and we will point you to the service
              that fits.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mx-auto mt-10 max-w-2xl">
            <div className="glass relative overflow-hidden rounded-[32px] p-6 sm:p-9">
              <div
                className="gold-glow-soft pointer-events-none absolute inset-0"
                aria-hidden="true"
              />
              <div className="relative">
                <Wizard />
              </div>
            </div>
          </Reveal>
          <Reveal className="mx-auto mt-6 max-w-2xl text-center">
            <p className="text-sm text-muted">
              Prefer to book directly?{" "}
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-gold-text underline-offset-4 hover:underline"
              >
                Book online
              </a>
            </p>
          </Reveal>
        </div>
      </section>

      {/* 5. REVIEWS */}
      <section id="reviews" className="scroll-mt-24 bg-espresso py-20 text-ivory sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Eyebrow>Client Reviews</Eyebrow>
            <h2 className="mt-3 font-display text-4xl font-semibold text-ivory sm:text-5xl">
              5.0 Stars Rating on Google &amp; BBB (112 Client Reviews)
            </h2>
            <div className="mt-5 flex items-center justify-center gap-3">
              <span className="font-display text-5xl font-semibold text-gold">5.0</span>
              <span className="text-left">
                <Stars className="h-5 w-5" />
                <span className="mt-1 block text-sm text-ivory/70">
                  112 verified client reviews
                </span>
              </span>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-4 sm:gap-5 lg:grid-cols-3">
            {REVIEWS.map((r, i) => (
              <Reveal key={r.name} delay={i * 0.08}>
                <figure className="glass-dark flex h-full flex-col rounded-[28px] p-6 sm:p-7">
                  <Stars />
                  <blockquote className="mt-4 flex-1 font-display text-[21px] font-medium leading-snug text-ivory">
                    &ldquo;{r.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-5 text-sm font-medium text-ivory/70">
                    {r.name}, {r.town}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. RESULTS SHOWCASE */}
      <section id="results" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Eyebrow>Visible Results</Eyebrow>
            <h2 className="mt-3 font-display text-4xl font-semibold text-espresso sm:text-5xl">
              See the difference
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Tap a treatment to preview the difference. Drag the handle to
              compare before and after.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mx-auto mt-10 max-w-3xl">
            <BeforeAfter />
          </Reveal>
        </div>
      </section>

      {/* 7. ABOUT BELLE VIE */}
      <section id="about" className="scroll-mt-24 bg-rose-mist/60 py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative mx-auto w-full max-w-md">
            <div className="overflow-hidden rounded-t-[220px] border border-line-gold/60 shadow-[0_40px_80px_-40px_rgba(34,27,23,0.45)]">
              <img
                src="/images/treatment-room.jpg"
                alt="A bright, clean luxury treatment room with a facial bed and soft daylight"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="glass absolute -bottom-5 right-4 flex h-20 w-20 items-center justify-center rounded-full sm:-right-5">
              <span className="font-display text-2xl font-semibold text-gold-text">BV</span>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <Eyebrow>About Belle Vie</Eyebrow>
              <h2 className="mt-3 font-display text-4xl font-semibold text-espresso sm:text-5xl">
                About Belle Vie
              </h2>
              <p className="mt-2 font-display text-2xl italic text-gold-text">
                Andreia Miranda &amp; Christiane Bertelli
              </p>
              <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
                Belle Vie Esthetics is a small Natick studio built on Brazilian
                esthetics care: personal, careful, and high-touch. Andreia
                Miranda and Christiane Bertelli run the studio together, and
                every treatment is planned for the person in the chair. The
                studio holds a BBB A rating, and the standard is simple: clean
                rooms, honest advice, and work we are proud to sign.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <ul className="mt-7 space-y-3.5">
                {[
                  "BBB Accredited Business, A Rating",
                  "Personalized Brazilian Esthetics Care",
                  "Clean, Private Treatment Rooms",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] font-medium text-ink">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold-text">
                      <Check className="h-4 w-4" strokeWidth={2.4} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-espresso px-6 text-sm font-semibold text-ivory transition-transform duration-200 active:scale-95"
              >
                Book your free consultation
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8. VISIT */}
      <section id="visit" className="scroll-mt-24 bg-espresso py-20 text-ivory sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Eyebrow>Visit Belle Vie Esthetics</Eyebrow>
            <h2 className="mt-3 font-display text-4xl font-semibold text-ivory sm:text-5xl">
              Natick, in the heart of MetroWest
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ivory/70">
              Serving Natick, Wellesley, Wayland, Sherborn, Framingham &amp;
              MetroWest Boston.
            </p>
            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" strokeWidth={1.8} />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                    Address
                  </p>
                  <p className="mt-1 text-[15px] leading-relaxed">
                    182 W Central St, Suite 203, Natick, MA 01760
                  </p>
                  <p className="mt-1 text-[15px] leading-relaxed text-ivory/60">
                    Free On-Site Parking
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-gold" strokeWidth={1.8} />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                    Call &amp; Text
                  </p>
                  <a href="tel:+15083301303" className="mt-1 block text-[15px] font-medium">
                    (508) 330-1303
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <AtSign className="mt-1 h-5 w-5 shrink-0 text-gold" strokeWidth={1.8} />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                    Instagram
                  </p>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-[15px] font-medium"
                  >
                    @bellevienatick
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-gold" strokeWidth={1.8} />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                    Email
                  </p>
                  <p className="mt-1 text-[15px] leading-relaxed text-ivory/60">
                    Email address coming with our new website
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-gold" strokeWidth={1.8} />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                    Hours
                  </p>
                  <ul className="mt-2 space-y-1 text-[15px] leading-relaxed">
                    <li className="flex justify-between gap-4">
                      <span>Monday - Friday</span>
                      <span className="font-medium">9:00 AM - 6:00 PM</span>
                    </li>
                    <li className="flex justify-between gap-4">
                      <span>Evening Appointments</span>
                      <span className="font-medium">Available</span>
                    </li>
                    <li className="flex justify-between gap-4">
                      <span>Saturday</span>
                      <span className="font-medium">8:30 AM - 4:30 PM</span>
                    </li>
                    <li className="flex justify-between gap-4">
                      <span>Sunday</span>
                      <span className="font-medium">Closed</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="glass-dark rounded-[32px] p-7 sm:p-9">
              <p className="font-display text-3xl font-semibold leading-snug text-ivory">
                Your consultation starts with one tap.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-ivory/70">
                Book a time that suits you online, or call and text the studio
                directly. The team replies within one business day.
              </p>
              <div className="mt-7 space-y-3">
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-13 w-full items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-[15px] font-semibold text-espresso transition-transform duration-200 active:scale-95"
                >
                  <CalendarCheck className="h-5 w-5" strokeWidth={1.8} />
                  Book Online
                </a>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href="tel:+15083301303"
                    className="flex h-12 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 text-sm font-semibold text-ivory transition-transform duration-200 active:scale-95"
                  >
                    <Phone className="h-4 w-4" strokeWidth={2} />
                    Call Now
                  </a>
                  <a
                    href="sms:+15083301303"
                    className="flex h-12 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 text-sm font-semibold text-ivory transition-transform duration-200 active:scale-95"
                  >
                    <MessageSquare className="h-4 w-4" strokeWidth={2} />
                    Text Us
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. FOOTER */}
      <footer className="bg-[#150f0f] pb-28 pt-14 text-ivory md:pb-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-taupe-rose font-display text-[15px] font-semibold text-ivory">
                  BV
                </span>
                <span>
                  <p className="font-display text-3xl font-semibold leading-none text-ivory">Belle Vie</p>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
                    Esthetics
                  </p>
                </span>
              </div>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory/60">
                Personalized Brazilian esthetics care in Natick, Massachusetts.
              </p>
            </div>
            <nav
              className="grid grid-cols-2 gap-x-12 gap-y-3 text-sm text-ivory/75"
              aria-label="Footer"
            >
              <a href="#treatments" className="min-h-8 py-1 transition-colors hover:text-gold">
                Treatments
              </a>
              <a href="#finder" className="min-h-8 py-1 transition-colors hover:text-gold">
                Find Yours
              </a>
              <a href="#about" className="min-h-8 py-1 transition-colors hover:text-gold">
                About
              </a>
              <a href="#reviews" className="min-h-8 py-1 transition-colors hover:text-gold">
                Reviews
              </a>
              <a href="#results" className="min-h-8 py-1 transition-colors hover:text-gold">
                Results
              </a>
              <a href="#visit" className="min-h-8 py-1 transition-colors hover:text-gold">
                Visit
              </a>
            </nav>
            <div className="text-sm text-ivory/75">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                Call &amp; Text
              </p>
              <a href="tel:+15083301303" className="mt-2 block min-h-8 py-1 text-base font-medium text-ivory">
                (508) 330-1303
              </a>
              <p className="mt-3 text-ivory/60">182 W Central St, Suite 203, Natick, MA 01760</p>
              <p className="mt-1 text-ivory/60">Mon - Fri 9:00 AM - 6:00 PM, Sat 8:30 AM - 4:30 PM, Sun Closed</p>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block text-ivory/60 transition-colors hover:text-gold"
              >
                Instagram @bellevienatick
              </a>
            </div>
          </div>
          <div className="gold-rule mt-12 opacity-60" aria-hidden="true" />
          <div className="mt-6 flex flex-col gap-2 text-[13px] leading-relaxed text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
            <p>Belle Vie Esthetics &copy; 2026. Natick, Massachusetts. Web Preview built for Belle Vie Esthetics.</p>
            <p>Photography: Pexels (stock imagery).</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
