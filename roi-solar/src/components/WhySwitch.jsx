const CARDS = [
  {
    icon: "📈",
    title: "Beat Rising Utility Rates",
    body:
      "PG&E residential rates have increased significantly. A solar + battery system locks in your energy cost and reduces what you buy from the grid.",
  },
  {
    icon: "🔋",
    title: "Built for NEM 3.0",
    body:
      "California's new net metering rules changed in 2023. Systems designed today maximize self-consumption and battery storage — not grid export. ROI Solar designs every system around your actual usage.",
  },
  {
    icon: "⚡",
    title: "Power When the Grid Goes Down",
    body:
      "A Tesla Powerwall or Enphase battery keeps your essentials running during outages. Central Valley heat waves and grid stress events make backup power more valuable than ever.",
  },
];

export default function WhySwitch() {
  return (
    <section className="bg-white py-20 sm:py-24" aria-labelledby="why-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl reveal">
          <p className="eyebrow text-[var(--color-cta)]">Why Switch Now</p>
          <h2
            id="why-heading"
            className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl"
          >
            PG&amp;E Rates Went Up Again. Your Neighbors Already Went Solar.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {CARDS.map((c) => (
            <article
              key={c.title}
              className="reveal relative rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-bg)] p-6 shadow-sm"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-6 bottom-6 w-1 rounded-r-full bg-[var(--color-cta)]"
              />
              <div className="text-3xl" aria-hidden="true">{c.icon}</div>
              <h3 className="mt-4 text-xl font-bold">{c.title}</h3>
              <p className="mt-3 text-base text-[var(--color-ink)]/80 leading-relaxed">
                {c.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
