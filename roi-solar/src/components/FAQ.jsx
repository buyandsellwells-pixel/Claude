import { useState } from "react";

const QUESTIONS = [
  {
    q: "How much does a solar system cost in 2026?",
    a: "Most residential systems in the Central Valley range from $18,000–$38,000 before incentives. The 30% federal tax credit (ITC) significantly reduces net cost. ROI Solar offers $0 down financing for qualified homeowners. We give you exact pricing after a free site assessment — no guesswork.",
  },
  {
    q: "Is solar still worth it under NEM 3.0?",
    a: "Yes — especially with battery storage. NEM 3.0 reduced grid export compensation, but solar + storage systems are designed to maximize self-consumption. Your ROI comes from reducing what you buy from PG&E, not from selling back.",
  },
  {
    q: "How long does installation take?",
    a: "ROI Solar averages 2–4 weeks from signed contract to final inspection, depending on permit timelines. Our record is 2.5 weeks end-to-end. Because we use our own crews, we don't have scheduling gaps from subcontractors.",
  },
  {
    q: "What warranty comes with an ROI Solar system?",
    a: "We offer a 25-year production warranty on panels, 10-year workmanship warranty on installation, and manufacturer warranties on inverters and batteries. If something goes wrong, you call us — not a third party.",
  },
  {
    q: "Do you install batteries?",
    a: "Yes. We install Tesla Powerwall and Enphase IQ Battery systems. We'll recommend the right solution based on your usage, budget, and backup goals.",
  },
  {
    q: "What areas do you serve?",
    a: "ROI Solar serves the Central Valley including Lodi, Stockton, Tracy, Manteca, Modesto, Turlock, and surrounding areas. All installs are performed by our Lodi-based team.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section
      id="faq"
      className="bg-white py-20 sm:py-24"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="reveal">
          <p className="eyebrow text-[var(--color-cta)]">FAQ</p>
          <h2
            id="faq-heading"
            className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl"
          >
            Common Questions From Central Valley Homeowners
          </h2>
        </div>

        <dl className="mt-12 divide-y divide-[var(--color-border-soft)] border-y border-[var(--color-border-soft)]">
          {QUESTIONS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className="reveal">
                <dt>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-start justify-between gap-6 py-5 text-left"
                  >
                    <span className="text-base sm:text-lg font-semibold text-[var(--color-ink)]">
                      {item.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`shrink-0 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--color-border-soft)] text-[var(--color-cta)] transition-transform ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                    </span>
                  </button>
                </dt>
                <dd
                  className={`grid overflow-hidden transition-all duration-300 ${
                    isOpen ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="min-h-0">
                    <p className="text-[var(--color-ink)]/80 leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
