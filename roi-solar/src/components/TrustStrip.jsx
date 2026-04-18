const BADGES = [
  { icon: "⚡", label: "16 Years in Business" },
  { icon: "🏠", label: "Family-Owned & Operated" },
  { icon: "🔧", label: "In-House Crews Only — No Subcontractors" },
  { icon: "📋", label: "CSLB# 1082455 · C10/C46 Licensed" },
  { icon: "🛡️", label: "25-Year Production Warranty" },
  { icon: "💳", label: "$0 Down Financing Available" },
];

export default function TrustStrip() {
  return (
    <section
      aria-label="Trust indicators"
      className="border-y border-[var(--color-border-soft)] bg-[var(--color-bg)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="-mx-4 flex gap-3 overflow-x-auto no-scrollbar px-4 md:mx-0 md:flex-wrap md:justify-center md:gap-4 md:overflow-visible md:px-0">
          {BADGES.map((b) => (
            <div
              key={b.label}
              className="flex items-center gap-2 whitespace-nowrap rounded-full border border-[var(--color-border-soft)] bg-white px-4 py-2 shadow-sm"
            >
              <span aria-hidden="true" className="text-[var(--color-ink)] text-base">
                {b.icon}
              </span>
              <span className="eyebrow text-[var(--color-ink)]">{b.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
