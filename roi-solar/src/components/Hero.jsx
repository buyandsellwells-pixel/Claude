import heroImg from "../assets/hero.jpg";
/*
  [PLACEHOLDER] Hero background image.
  A 1×1 JPEG stand-in is shipped at src/assets/hero.jpg so the build works.
  REPLACE that file (same filename) with the real technician + Powerwall photo.
  Recommended: 2400×1400 JPG, under ~400 KB.
*/

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Background image */}
      <img
        src={heroImg}
        alt="ROI Solar technician in branded uniform explaining a Tesla Powerwall installation to a homeowner at a California home with rooftop solar."
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
        fetchPriority="high"
      />
      {/* Dark overlay (rgba 0,0,0,0.55) */}
      <div className="absolute inset-0 bg-black/55" aria-hidden="true" />

      <div className="relative mx-auto flex min-h-[92vh] max-w-7xl flex-col justify-center px-4 py-24 sm:px-6 lg:px-8">
        <p className="eyebrow text-[var(--color-cta)]">
          Serving the Central Valley Since 2008
        </p>

        <h1
          id="hero-heading"
          className="mt-4 max-w-4xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
          style={{ color: "#ffffff" }}
        >
          Stop Paying PG&amp;E&rsquo;s Rate Hikes.
          <br className="hidden sm:block" />{" "}
          <span className="text-[var(--color-cta)]">Go Solar + Storage.</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/90 sm:text-xl">
          ROI Solar installs every system with our own in-house crews — no
          subcontractors, no shortcuts. Designed for NEM 3.0. Built to last
          25+ years.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-[var(--color-cta)] px-7 py-4 text-base font-semibold text-white shadow-lg hover:bg-[var(--color-cta-hover)] transition-colors"
          >
            Book a Free Consultation
          </a>
          <a
            href="#solar-storage"
            className="inline-flex items-center justify-center rounded-full border-2 border-white/80 px-7 py-4 text-base font-semibold text-white hover:bg-white hover:text-[var(--color-ink)] transition-colors"
          >
            See How Much You Could Save
          </a>
        </div>

        <div className="mt-8 flex items-center gap-3">
          <span aria-hidden="true" className="text-[var(--color-cta)] text-lg tracking-tight">
            ★★★★★
          </span>
          <span className="text-sm font-medium text-white/90 sm:text-base">
            4.9 Stars · 200+ Central Valley Homeowners
          </span>
        </div>
      </div>
    </section>
  );
}
