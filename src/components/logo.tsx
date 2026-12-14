/** OTC mark: a ring (the "O") with an agent orbiting it. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden>
        {/* Same geometry as src/app/icon.svg (the browser tab icon). */}
        <rect width="32" height="32" rx="8" className="fill-brand-600" />
        <circle cx="14" cy="18" r="6.5" fill="none" stroke="#ffffff" strokeWidth="3" />
        <circle cx="24" cy="8" r="3" fill="#ffffff" />
      </svg>
      <span className="text-[1.375rem] font-bold tracking-[-0.04em] text-ink">
        OTC
      </span>
    </span>
  );
}
