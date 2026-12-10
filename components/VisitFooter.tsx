import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";

function InstagramIcon({
  size = 18,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
import {
  ADDRESS,
  BOOKING_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
} from "@/lib/booking";

const HOURS = [
  { days: "Monday - Friday", time: "9:00 AM - 6:00 PM", note: "Evening appointments available" },
  { days: "Saturday", time: "8:30 AM - 4:30 PM", note: null },
  { days: "Sunday", time: "Closed", note: null },
];

export default function VisitFooter() {
  return (
    <footer id="visit" className="bg-ink text-travertine">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="font-display text-4xl font-medium leading-[1.08] text-cream sm:text-5xl">
              Visit the Natick studio
            </h2>
            <div className="mt-8 space-y-5 text-[15px] leading-relaxed">
              <p className="flex gap-3">
                <MapPin size={18} strokeWidth={1.5} className="mt-1 shrink-0 text-bronze" />
                <span>
                  {ADDRESS}
                  <span className="block text-sm text-travertine/65">
                    Free On-Site Parking
                  </span>
                </span>
              </p>
              <p>
                <a
                  href={PHONE_HREF}
                  className="flex items-center gap-3 transition-colors duration-200 ease-out hover:text-bronze"
                >
                  <Phone size={18} strokeWidth={1.5} className="shrink-0 text-bronze" />
                  {PHONE_DISPLAY}
                </a>
              </p>
              <p>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition-colors duration-200 ease-out hover:text-bronze"
                >
                  <InstagramIcon size={18} className="shrink-0 text-bronze" />
                  {INSTAGRAM_HANDLE}
                </a>
              </p>
              <p className="flex items-center gap-3 text-sm text-travertine/75">
                <Clock size={18} strokeWidth={1.5} className="shrink-0 text-bronze" />
                Email address coming with our new website
              </p>
            </div>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover-lift mt-9 inline-flex min-h-14 items-center justify-center gap-2 bg-bronze px-7 text-sm font-semibold tracking-wide text-ink transition-colors duration-200 ease-out hover:bg-cream active:scale-[0.97]"
            >
              Book Online
              <ArrowUpRight size={16} strokeWidth={1.75} />
            </a>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-bronze">
              Hours
            </p>
            <div className="mt-6 border-t border-travertine/15">
              {HOURS.map((row) => (
                <div
                  key={row.days}
                  className="flex items-baseline justify-between gap-6 border-b border-travertine/15 py-5"
                >
                  <div>
                    <p className="text-[15px] font-medium text-cream">{row.days}</p>
                    {row.note && (
                      <p className="mt-1 text-xs text-travertine/60">{row.note}</p>
                    )}
                  </div>
                  <p className="whitespace-nowrap font-display text-lg font-medium text-cream sm:text-xl">{row.time}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 max-w-md text-sm leading-relaxed text-travertine/65">
              Booking runs through GlossGenius today. The page is built so a
              second specialist booking link can be added at launch.
            </p>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-travertine/15 pt-7 text-xs leading-relaxed text-travertine/70 sm:flex-row sm:items-start sm:justify-between">
          <p className="max-w-xl">
            Editorial placeholder photography is shown until replaced with real
            studio photos at launch. Photography: Pexels (Gustavo Fring, Arina
            Krasnikova, Max Vakhtbovych).
          </p>
          <p className="shrink-0">© 2026 Belle Vie Esthetics, Natick, MA</p>
        </div>
      </div>
    </footer>
  );
}
