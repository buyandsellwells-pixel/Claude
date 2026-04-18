export default function FounderStory() {
  return (
    <section
      id="about"
      className="bg-[var(--color-ink-dark)] py-20 sm:py-24 text-white"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-5 lg:gap-16 items-start">
          {/* Founder portrait placeholder */}
          <div className="lg:col-span-2 reveal">
            <div
              className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/10"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(45deg, #14273A 0 14px, #17304A 14px 28px)",
              }}
              aria-label="Placeholder for founder portrait"
            >
              <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                <span className="italic text-sm text-white/60">
                  [PHOTO: Sean Matthews — founder portrait]
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 reveal">
            <p className="eyebrow text-[var(--color-cta)]">About ROI Solar</p>
            <h2
              id="about-heading"
              className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl text-white"
            >
              16 Years. One Family. Every Install Done Right.
            </h2>

            <div className="mt-6 space-y-4 text-white/80 text-base sm:text-lg leading-relaxed">
              <p>
                ROI Solar was built on one idea: a solar company that stands
                behind its work the same way a family stands behind its name.
              </p>
              <p>
                Sean Matthews founded ROI Solar in 2008 with a simple belief —
                that Central Valley homeowners deserved an installer they could
                actually trust. Not a lead-gen company that sells your
                information to the highest bidder. Not a contractor who hands
                off your roof to an unknown crew. A real company, with real
                employees, who show up and do the job right.
              </p>
              <p>
                Every system ROI Solar installs is designed, permitted, and
                installed by our own licensed team. We don&rsquo;t subcontract.
                We don&rsquo;t cut corners. And we&rsquo;ve been doing it this
                way for 16 years.
              </p>
              <p>
                That&rsquo;s the ROI in ROI Solar — Return on Investment for
                you, and on our reputation for us.
              </p>
            </div>

            <dl className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 border-y border-white/15 py-6">
              {[
                ["16", "Years in Business"],
                ["500+", "Installations Completed"],
                ["209", "Area Roots"],
              ].map(([stat, label]) => (
                <div key={label}>
                  <dt className="text-3xl font-extrabold text-[var(--color-cta)]">
                    {stat}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold uppercase tracking-wider text-white/70">
                    {label}
                  </dd>
                </div>
              ))}
            </dl>

            <a
              href="#contact"
              className="mt-8 inline-flex items-center justify-center rounded-full bg-[var(--color-cta)] px-6 py-3 text-base font-semibold text-white hover:bg-[var(--color-cta-hover)]"
            >
              Meet the Team — Book a Consultation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
