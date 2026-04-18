const REVIEWS = [
  {
    quote:
      "ROI Solar was hands-down the best contractor experience I've had. Their crew was on time, cleaned up after themselves, and the system has been performing better than projected. 16 months in and I haven't paid a PG&E bill over $14.",
    name: "M. Torres",
    city: "Lodi, CA",
  },
  {
    quote:
      "I got quotes from four companies. ROI Solar was the only one that sent their own people to do the install. That matters when someone is on your roof.",
    name: "D. Harrington",
    city: "Stockton, CA",
  },
  {
    quote:
      "Sean's team designed a system specifically for NEM 3.0 from the start. Other companies were still selling us the old way. ROI Solar knew exactly what we needed.",
    name: "A. Reyes",
    city: "Tracy, CA",
  },
];

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="bg-[var(--color-bg)] py-20 sm:py-24"
      aria-labelledby="reviews-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl reveal">
          <p className="eyebrow text-[var(--color-cta)]">Reviews</p>
          <h2
            id="reviews-heading"
            className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl"
          >
            What Central Valley Homeowners Are Saying
          </h2>
          <div className="mt-4 flex items-center gap-3">
            <span aria-hidden="true" className="text-[var(--color-cta)] text-lg">★★★★★</span>
            <span className="text-base font-semibold text-[var(--color-ink)]">
              4.9 out of 5 · 200+ Reviews
            </span>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {REVIEWS.map((r) => (
            <figure
              key={r.name}
              className="reveal rounded-xl border border-[var(--color-border-soft)] bg-white p-6 shadow-sm"
            >
              <span aria-hidden="true" className="text-[var(--color-cta)] text-base">
                ★★★★★
              </span>
              <blockquote className="mt-3 text-[var(--color-ink)]/90 leading-relaxed">
                &ldquo;{r.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-[var(--color-ink)]">
                — {r.name},{" "}
                <span className="font-medium text-[var(--color-ink)]/70">
                  {r.city}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          {/* [PLACEHOLDER] Swap with real Google Reviews badge asset */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border-soft)] bg-white px-4 py-2 shadow-sm">
            <span aria-hidden="true" className="font-bold text-sm">G</span>
            <span className="text-sm font-semibold">
              Google Reviews · 4.9 ★
            </span>
          </div>
          <a
            href="#reviews"
            className="text-sm font-semibold text-[var(--color-ink)] underline decoration-[var(--color-cta)] decoration-2 underline-offset-4 hover:text-[var(--color-cta)]"
          >
            Read all reviews on Google →
          </a>
        </div>
      </div>
    </section>
  );
}
