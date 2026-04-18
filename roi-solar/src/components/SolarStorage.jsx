const BENEFITS = [
  {
    icon: "🔄",
    title: "Self-Consume More",
    body: "Use the solar you produce instead of selling it back at a low rate.",
  },
  {
    icon: "⏰",
    title: "Beat Peak Pricing",
    body: "Discharge your battery during PG&E's highest-rate hours (4–9 PM).",
  },
  {
    icon: "🔌",
    title: "Backup When You Need It",
    body: "Central Valley heat events. Grid outages. Your essentials stay on.",
  },
];

export default function SolarStorage() {
  return (
    <section
      id="solar-storage"
      className="bg-white py-20 sm:py-24"
      aria-labelledby="storage-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl reveal">
          <p className="eyebrow text-[var(--color-accent-green)]">
            Solar + Storage · California
          </p>
          <h2
            id="storage-heading"
            className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl"
          >
            Solar Alone Isn&rsquo;t Enough Anymore. Here&rsquo;s Why Battery
            Storage Changed Everything.
          </h2>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16 items-start">
          <div className="reveal space-y-5 text-base sm:text-lg text-[var(--color-ink)]/85 leading-relaxed">
            <p>
              California&rsquo;s NEM 3.0 policy reduced what the utility pays
              you for electricity you send back to the grid. That changed the
              math on solar.
            </p>
            <p>
              The answer isn&rsquo;t to stop going solar. The answer is to
              store more of what you produce — and use it when PG&amp;E&rsquo;s
              rates are highest.
            </p>
            <p>
              A battery-backed solar system lets you charge during the day,
              power your home during peak evening hours, and keep the lights
              on when the grid goes down.
            </p>
            <p>
              ROI Solar designs every new system with NEM 3.0 in mind.
              We&rsquo;ll show you exactly what a solar + storage system looks
              like for your home and your usage.
            </p>

            <div className="pt-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-[var(--color-cta)] px-6 py-3 text-base font-semibold text-white hover:bg-[var(--color-cta-hover)]"
              >
                See If Solar + Storage Is Right for Your Home
              </a>
            </div>
          </div>

          <ul className="grid gap-4">
            {BENEFITS.map((b) => (
              <li
                key={b.title}
                className="reveal flex items-start gap-4 rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-bg)] p-5 shadow-sm"
              >
                <div
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-ink)] text-white text-lg"
                >
                  {b.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold">{b.title}</h3>
                  <p className="mt-1 text-[var(--color-ink)]/80">{b.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
