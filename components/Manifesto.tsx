const FACTS = [
  { label: "Standing", value: "BBB Accredited Business, A Rating" },
  { label: "Consultations", value: "Complimentary, $0" },
  { label: "Studio", value: "Suite 203, Free On-Site Parking" },
  { label: "Serving", value: "Natick, Wellesley, Wayland and Sherborn" },
];

export default function Manifesto() {
  return (
    <section id="studio" className="bg-travertine">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7 lg:pt-6">
            <h2 className="font-display text-4xl font-medium leading-[1.08] text-ink sm:text-5xl lg:text-[56px]">
              A small studio with a careful standard
            </h2>
            <p className="mt-7 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
              Belle Vie Esthetics is a small Natick studio led by co-founders
              Andreia Miranda and Christiane Bertelli. Every visit starts
              with your skin, not a set menu, and every treatment is planned
              around what your skin needs that day.
            </p>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
              The studio holds a BBB A rating, and the same care runs through
              each appointment: clean rooms, honest advice, and time taken
              properly.
            </p>
            <div className="mt-10 border-t border-hairline">
              {FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="flex flex-col gap-1 border-b border-hairline py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-bronze-deep">
                    {fact.label}
                  </span>
                  <span className="font-display text-xl font-medium text-ink sm:text-right sm:text-[22px]">
                    {fact.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden">
              <img
                src="/images/manifesto.jpg"
                alt="A client resting during a facial treatment"
                className="aspect-[3/4] w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.02]"
                loading="lazy"
              />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              Personalized Brazilian esthetics care, in Natick.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
