"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const QUOTES = [
  {
    quote:
      "My HydroFacial here is the one appointment I never move. My skin looks rested for days after.",
    name: "Mariana",
    place: "Natick",
  },
  {
    quote:
      "The lymphatic drainage is gentle and the difference is real. My face feels lighter the same evening.",
    name: "Camila",
    place: "Natick",
  },
  {
    quote:
      "IPL was comfortable from the first session, and the team explained every step before we started.",
    name: "Sofia",
    place: "Natick",
  },
];

export default function ClientNotes() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const scrollTo = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const next = (i + QUOTES.length) % QUOTES.length;
    track.scrollTo({ left: next * track.clientWidth, behavior: "smooth" });
    setIndex(next);
  };

  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const i = Math.round(track.scrollLeft / track.clientWidth);
    if (i !== index) setIndex(i);
  };

  return (
    <section id="notes" className="bg-travertine">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex flex-col gap-4 border-b border-hairline pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-4xl font-medium leading-[1.08] text-ink sm:text-5xl">
              Notes from Natick
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollTo(index - 1)}
              aria-label="Previous note"
              className="inline-flex min-h-11 min-w-11 items-center justify-center border border-hairline text-ink transition-colors duration-200 ease-out hover:border-bronze hover:text-bronze-deep active:scale-[0.96]"
            >
              <ChevronLeft size={18} strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={() => scrollTo(index + 1)}
              aria-label="Next note"
              className="inline-flex min-h-11 min-w-11 items-center justify-center border border-hairline text-ink transition-colors duration-200 ease-out hover:border-bronze hover:text-bronze-deep active:scale-[0.96]"
            >
              <ChevronRight size={18} strokeWidth={1.75} />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          onScroll={onScroll}
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto"
          style={{ touchAction: "pan-y" }}
          aria-label="Client notes carousel"
        >
          {QUOTES.map((q) => (
            <figure key={q.name} className="w-full shrink-0 snap-start py-12 sm:py-16">
              <blockquote className="max-w-3xl font-display text-[28px] font-medium leading-[1.25] text-ink sm:text-4xl">
                &ldquo;{q.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 text-sm font-semibold tracking-wide text-ink">
                {q.name}
                <span className="ml-2 font-normal text-muted">{q.place}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="flex items-center gap-2" aria-label="Carousel position">
          {QUOTES.map((q, i) => (
            <button
              key={q.name}
              type="button"
              onClick={() => scrollTo(i)}
              aria-label={`Go to note ${i + 1}`}
              className={`h-[3px] transition-[width,background-color] duration-200 ease-out ${
                i === index ? "w-10 bg-bronze" : "w-5 bg-hairline hover:bg-bronze/60"
              }`}
            />
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-hairline pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-xl font-medium text-ink sm:text-[22px]">
            BBB Accredited Business, A Rating
          </p>
          <p className="max-w-md text-xs leading-relaxed text-muted">
            Verified Google and GlossGenius reviews sync at launch.
          </p>
        </div>
      </div>
    </section>
  );
}
