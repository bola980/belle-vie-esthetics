"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { BOOKING_URL } from "@/lib/booking";

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh items-end overflow-hidden bg-ink">
      <img
        src="/images/hero.jpg"
        alt="A client receiving a calm facial treatment at a spa"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(27,34,30,0.82) 0%, rgba(27,34,30,0.45) 42%, rgba(27,34,30,0.12) 75%, rgba(27,34,30,0.28) 100%)",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-40 sm:px-8 sm:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        >
          <h1 className="max-w-3xl font-display text-[44px] font-medium leading-[1.04] text-cream sm:text-7xl lg:text-[84px]">
            Refined skin care, the Belle Vie way
          </h1>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-travertine/90 sm:text-base">
            Personalized Brazilian esthetics in Natick. Facials, lymphatic
            drainage, IPL and body care, set to your skin and your schedule.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover-lift inline-flex min-h-14 items-center justify-center bg-cream px-7 text-sm font-semibold tracking-wide text-ink transition-colors duration-200 ease-out hover:bg-bronze hover:text-cream active:scale-[0.97]"
            >
              Book Free Consultation ($0)
            </a>
            <a
              href="#menu"
              className="hover-lift inline-flex min-h-14 items-center justify-center gap-2 border border-cream/70 px-7 text-sm font-semibold tracking-wide text-cream transition-colors duration-200 ease-out hover:border-cream hover:bg-cream/10 active:scale-[0.97]"
            >
              View Treatment Menu
              <ArrowDown size={16} strokeWidth={1.75} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
