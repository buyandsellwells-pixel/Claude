const STEPS = [
  {
    n: 1,
    title: "Free Consultation",
    body: "We learn your home, your bills, and your goals. No pressure, no hard sell.",
  },
  {
    n: 2,
    title: "Custom System Design",
    body: "Our engineers design a system around your roof, your usage, and California's NEM 3.0 rules.",
  },
  {
    n: 3,
    title: "In-House Installation",
    body: "Our own licensed crews handle every part of the install. No subcontractors. One accountable team.",
  },
  {
    n: 4,
    title: "Monitor & Save",
    body: "Your system goes live with real-time monitoring. Most homeowners see savings from day one.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-[var(--color-bg)] py-20 sm:py-24"
      aria-labelledby="how-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl reveal">
          <p className="eyebrow text-[var(--color-cta)]">How It Works</p>
          <h2
            id="how-heading"
            className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl"
          >
            From First Call to First Bill Savings — Here&rsquo;s What to Expect
          </h2>
        </div>

        <div className="mt-14 relative">
          {/* Connector line on desktop */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-0 right-0 top-7 h-px bg-[var(--color-border-soft)]"
          />

          <ol className="grid gap-10 md:grid-cols-4 md:gap-6">
            {STEPS.map((s) => (
              <li key={s.n} className="relative reveal">
                <div className="flex md:block items-start gap-4">
                  <div
                    className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[var(--color-cta)] text-white text-lg font-extrabold shadow-md"
                    aria-hidden="true"
                  >
                    {s.n}
                  </div>
                  <div className="md:mt-5">
                    <h3 className="text-lg font-bold">{s.title}</h3>
                    <p className="mt-2 text-[var(--color-ink)]/80 leading-relaxed">
                      {s.body}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
