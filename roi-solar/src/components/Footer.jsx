import logo from "../assets/logo.png";
/*
  [PLACEHOLDER] On the dark-navy footer, a white/light-on-transparent
  version of the logo reads best. If you have one, save it as
  src/assets/logo-light.png and swap the import below.
*/

const LINKS = [
  { href: "#how-it-works", label: "How It Works" },
  { href: "#our-work", label: "Our Work" },
  { href: "#about", label: "About" },
  { href: "#reviews", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[var(--color-ink-dark)] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5 text-2xl font-extrabold tracking-tight">
              <img
                src={logo}
                alt=""
                aria-hidden="true"
                className="h-10 w-10 object-contain invert brightness-0 opacity-90"
              />
              R.O.I. Solar<span className="text-[var(--color-cta)]"> Inc.</span>
            </div>
            <p className="mt-3 text-white/70 max-w-sm">
              Family-Owned Solar Installation — Central Valley, CA.
            </p>
            {/* Social placeholder links */}
            <div className="mt-5 flex gap-3">
              {[
                { label: "Facebook", href: "#" },
                { label: "Instagram", href: "#" },
                { label: "Google", href: "#" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 hover:border-[var(--color-cta)] hover:text-[var(--color-cta)] text-sm font-bold"
                >
                  {s.label.charAt(0)}
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <p className="eyebrow text-white/60">Quick Links</p>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-white/85 hover:text-[var(--color-cta)]"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow text-white/60">Contact</p>
            <address className="not-italic mt-4 space-y-2 text-white/85">
              <div>
                <a
                  href="tel:2096004433"
                  className="font-semibold hover:text-[var(--color-cta)]"
                >
                  📞 (209) 600-4433
                </a>
              </div>
              <div>🌐 roisolarpower.com</div>
              <div>📍 Lodi, CA 95242</div>
              <div className="text-sm text-white/60">
                CSLB# 1082455 · C10/C46
              </div>
            </address>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-sm text-white/60">
          <p>© 2026 ROI Solar Inc. All rights reserved.</p>
          <a href="#" className="hover:text-[var(--color-cta)]">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
}
