import { useEffect, useState } from "react";
import logo from "../assets/logo.png";
/*
  [PLACEHOLDER] Brand logo.
  A 1×1 transparent PNG stand-in ships at src/assets/logo.png.
  Replace that file (same filename) with the real R.O.I. Solar Inc. logo
  — transparent PNG, roughly 400×400, clean/black version preferred for the
  light navbar.
*/

const NAV_LINKS = [
  { href: "#how-it-works", label: "How It Works" },
  { href: "#our-work", label: "Our Work" },
  { href: "#about", label: "About" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

const PHONE_DISPLAY = "(209) 600-4433";
const PHONE_HREF = "tel:2096004433";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-shadow ${
        scrolled ? "shadow-md" : "shadow-sm"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-2.5" aria-label="ROI Solar home">
          <img
            src={logo}
            alt=""
            aria-hidden="true"
            className="h-9 w-9 sm:h-10 sm:w-10 object-contain"
          />
          <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--color-ink)]">
            R.O.I. Solar<span className="text-[var(--color-cta)]"> Inc.</span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-[var(--color-ink)]/80 hover:text-[var(--color-ink)] transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PHONE_HREF}
            className="lg:hidden text-sm font-semibold text-[var(--color-ink)] px-2"
            aria-label="Call ROI Solar"
          >
            📞 {PHONE_DISPLAY}
          </a>
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center rounded-full bg-[var(--color-cta)] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[var(--color-cta-hover)] transition-colors"
          >
            Book Free Consultation
          </a>
          <button
            type="button"
            aria-label="Open navigation"
            aria-expanded={open}
            onClick={() => setOpen(true)}
            className="lg:hidden ml-1 inline-flex h-10 w-10 items-center justify-center rounded-md border border-[var(--color-border-soft)]"
          >
            <span className="sr-only">Open menu</span>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition ${open ? "visible" : "invisible"}`}
        aria-hidden={!open}
      >
        <div
          className={`absolute inset-0 bg-black/50 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
          onClick={close}
        />
        <aside
          className={`absolute right-0 top-0 h-full w-full max-w-sm bg-white shadow-xl transition-transform ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--color-border-soft)]">
            <span className="flex items-center gap-2 text-xl font-extrabold tracking-tight">
              <img src={logo} alt="" aria-hidden="true" className="h-8 w-8 object-contain" />
              R.O.I. Solar<span className="text-[var(--color-cta)]"> Inc.</span>
            </span>
            <button
              type="button"
              aria-label="Close navigation"
              onClick={close}
              className="h-10 w-10 inline-flex items-center justify-center rounded-md border border-[var(--color-border-soft)]"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>
          <nav className="flex flex-col px-5 py-6 gap-1">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={close}
                className="py-3 text-lg font-semibold text-[var(--color-ink)] border-b border-[var(--color-border-soft)]"
              >
                {l.label}
              </a>
            ))}
            <a
              href={PHONE_HREF}
              onClick={close}
              className="py-3 text-lg font-semibold text-[var(--color-ink)] border-b border-[var(--color-border-soft)]"
            >
              📞 {PHONE_DISPLAY}
            </a>
            <a
              href="#contact"
              onClick={close}
              className="mt-6 inline-flex justify-center rounded-full bg-[var(--color-cta)] px-6 py-3 text-base font-semibold text-white hover:bg-[var(--color-cta-hover)]"
            >
              Book Free Consultation
            </a>
          </nav>
        </aside>
      </div>
    </header>
  );
}
