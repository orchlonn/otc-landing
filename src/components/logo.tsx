import { useId } from "react";

/** OTC mark: a ring (the "O") with an agent orbiting it. */
export function Logo({ className = "" }: { className?: string }) {
  const id = useId();
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden>
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#5b8cff" />
            <stop offset="1" stopColor="#33d6c0" />
          </linearGradient>
        </defs>
        {/* Same geometry as src/app/icon.svg (the browser tab icon). */}
        <rect width="32" height="32" rx="8" fill={`url(#${id})`} />
        <circle cx="14" cy="18" r="6.5" fill="none" stroke="#071022" strokeWidth="3" />
        <circle cx="24" cy="8" r="3" fill="#071022" />
      </svg>
      <span className="text-[1.375rem] font-bold tracking-[-0.04em] text-white">
        OTC
      </span>
    </span>
  );
}
