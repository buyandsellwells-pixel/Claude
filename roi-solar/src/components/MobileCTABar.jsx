export default function MobileCTABar() {
  return (
    <div
      className="md:hidden fixed inset-x-0 bottom-0 z-40 bg-[var(--color-ink-dark)] border-t border-white/10 shadow-2xl"
      role="region"
      aria-label="Quick actions"
    >
      <div className="grid grid-cols-2 gap-2 p-2">
        <a
          href="tel:2096004433"
          className="flex items-center justify-center gap-2 rounded-lg border border-white/20 py-3 text-sm font-semibold text-white"
        >
          <span aria-hidden="true">📞</span>
          Call Us
        </a>
        <a
          href="#contact"
          className="flex items-center justify-center gap-2 rounded-lg bg-[var(--color-cta)] py-3 text-sm font-semibold text-white hover:bg-[var(--color-cta-hover)]"
        >
          Book Free Consultation
        </a>
      </div>
    </div>
  );
}
