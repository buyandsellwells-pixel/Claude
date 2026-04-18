/*
  [PLACEHOLDER] GoHighLevel (GHL) form embed.
  Form ID: tQMZjf7ZyfNyU4maORxC

  HOW TO EMBED:
  1. In GoHighLevel, open this form and click "Embed" to copy the iframe/script snippet.
  2. Replace the contents of `GHL_EMBED_HTML` below with that snippet.
  3. The snippet is rendered via dangerouslySetInnerHTML so scripts/iframes render as-is.

  Until the real snippet is pasted, a styled placeholder box is shown so
  Sean can see exactly where the form goes.
*/
const GHL_EMBED_HTML = `
  <div class="ghl-form-embed">
    <!-- GHL FORM EMBED POINT -->
    <!-- Form ID: tQMZjf7ZyfNyU4maORxC -->
    <!-- Embed the iframe or JS snippet for this form here -->
    <!-- Placeholder: render a styled box that says [GHL FORM: tQMZjf7ZyfNyU4maORxC — paste embed code here] -->
    <div style="
      border: 2px dashed #E2DDD6;
      background: #FFFFFF;
      border-radius: 12px;
      padding: 48px 24px;
      text-align: center;
      color: #1B2A3B;
      font-family: Inter, system-ui, sans-serif;
    ">
      <div style="font-weight:700; font-size:16px; letter-spacing:0.12em; text-transform:uppercase; color:#E8820C;">
        GHL Form Embed
      </div>
      <div style="margin-top:12px; font-size:18px; font-weight:600;">
        [GHL FORM: tQMZjf7ZyfNyU4maORxC — paste embed code here]
      </div>
      <div style="margin-top:10px; font-size:14px; color:#1B2A3Bcc;">
        Replace this placeholder in <code>src/components/ConsultationForm.jsx</code>
        with the iframe or JS snippet copied from GoHighLevel.
      </div>
    </div>
  </div>
`;

const TRUST_POINTS = [
  "No obligation, no pressure",
  "Local team — not a national call center",
  "Response within 1 business day",
  "Your info is never sold to other companies",
];

export default function ConsultationForm() {
  return (
    <section
      id="contact"
      className="bg-[var(--color-bg)] py-20 sm:py-24"
      aria-labelledby="form-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl reveal">
          <p className="eyebrow text-[var(--color-cta)]">Free Consultation</p>
          <h2
            id="form-heading"
            className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl"
          >
            Get a Free Solar Consultation. No Pressure. No Sales Tricks.
          </h2>
          <p className="mt-4 text-lg text-[var(--color-ink)]/80">
            Tell us about your home and we&rsquo;ll reach out to schedule a
            free, no-obligation consultation with our team.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-5 lg:gap-12 items-start">
          <div className="reveal lg:col-span-3">
            <div
              className="rounded-2xl bg-white border border-[var(--color-border-soft)] shadow-sm p-6 sm:p-8"
              dangerouslySetInnerHTML={{ __html: GHL_EMBED_HTML }}
            />
          </div>

          <aside className="reveal lg:col-span-2">
            <div className="rounded-2xl border border-[var(--color-border-soft)] bg-white p-6 shadow-sm">
              <h3 className="text-xl font-bold">Why homeowners choose us</h3>
              <ul className="mt-5 space-y-3">
                {TRUST_POINTS.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-accent-green)] text-white text-xs font-bold"
                    >
                      ✓
                    </span>
                    <span className="text-[var(--color-ink)]/90">{p}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-t border-[var(--color-border-soft)] pt-5">
                <p className="eyebrow text-[var(--color-ink)]/60">Prefer to call?</p>
                <a
                  href="tel:2096004433"
                  className="mt-2 inline-block text-2xl font-extrabold text-[var(--color-ink)] hover:text-[var(--color-cta)]"
                >
                  📞 (209) 600-4433
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
