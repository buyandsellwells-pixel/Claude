/*
  [PLACEHOLDER] Each project card below uses a descriptive label as a
  styled placeholder. Swap the <PhotoPlaceholder> contents with a real
  <img src="..." /> when project photography is ready.
*/

const PROJECTS = [
  {
    label: "Lodi rooftop — 24-panel system + Powerwall",
    city: "Lodi, CA",
    size: "9.6 kW · 1× Powerwall",
    savings: "Estimated savings: $2,100/year",
  },
  {
    label: "Stockton installation — tile roof",
    city: "Stockton, CA",
    size: "11.2 kW",
    savings: "Estimated savings: $2,480/year",
  },
  {
    label: "Tracy — ground mount",
    city: "Tracy, CA",
    size: "14.4 kW",
    savings: "Estimated savings: $3,010/year",
  },
  {
    label: "Manteca — 32 panels + 2 Powerwalls",
    city: "Manteca, CA",
    size: "12.8 kW · 2× Powerwall",
    savings: "Estimated savings: $2,820/year",
  },
  {
    label: "Lodi — new construction integration",
    city: "Lodi, CA",
    size: "10.0 kW",
    savings: "Estimated savings: $2,250/year",
  },
  {
    label: "Modesto — carport solar",
    city: "Modesto, CA",
    size: "8.4 kW",
    savings: "Estimated savings: $1,890/year",
  },
];

function PhotoPlaceholder({ children }) {
  return (
    <div
      className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[var(--color-border-soft)]"
      style={{
        backgroundImage:
          "repeating-linear-gradient(45deg, #EDE8E0 0 12px, #F1ECE3 12px 24px)",
      }}
      aria-label={`Photo placeholder: ${children}`}
    >
      <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
        <span className="italic text-sm text-[var(--color-ink)]/60">
          [PHOTO: {children}]
        </span>
      </div>
    </div>
  );
}

export default function ProjectGallery() {
  return (
    <section
      id="our-work"
      className="bg-white py-20 sm:py-24"
      aria-labelledby="work-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl reveal">
          <p className="eyebrow text-[var(--color-cta)]">Our Work</p>
          <h2
            id="work-heading"
            className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl"
          >
            Real Installs. Real Central Valley Homes.
          </h2>
          <p className="mt-4 text-lg text-[var(--color-ink)]/80">
            Every project in our gallery was completed by our in-house team.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p) => (
            <article
              key={p.label}
              className="reveal group overflow-hidden rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-bg)] shadow-sm"
            >
              <PhotoPlaceholder>{p.label}</PhotoPlaceholder>
              <div className="p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full bg-[var(--color-ink)] px-3 py-1 text-xs font-semibold text-white">
                    {p.city}
                  </span>
                  <span className="inline-flex items-center rounded-full border border-[var(--color-border-soft)] bg-white px-3 py-1 text-xs font-semibold text-[var(--color-ink)]">
                    {p.size}
                  </span>
                </div>
                <p className="mt-3 text-sm font-semibold text-[var(--color-accent-green)]">
                  {p.savings}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <a
            href="#our-work"
            className="text-sm font-semibold text-[var(--color-ink)] underline decoration-[var(--color-cta)] decoration-2 underline-offset-4 hover:text-[var(--color-cta)]"
          >
            See more projects →
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-[var(--color-cta)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--color-cta-hover)]"
          >
            Get a Free Quote for Your Home
          </a>
        </div>
      </div>
    </section>
  );
}
