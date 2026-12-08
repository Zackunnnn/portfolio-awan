"use client";

interface MonogramEmblemProps {
  initials?: string;
  caption?: string;
  className?: string;
}

export function MonogramEmblem({
  initials = "MA",
  caption = "Portrait pending · Monogram",
  className = "",
}: MonogramEmblemProps) {
  return (
    <figure
      className={`relative overflow-hidden border border-hairline bg-elevated p-6 sm:p-8 ${className}`}
      aria-label="Monogram Muhammad Naufal Ammr Dzakwan"
    >
      <div
        className="pointer-events-none absolute inset-0 editorial-grid-bg opacity-60"
        aria-hidden="true"
      />
      <div className="relative flex aspect-[4/5] flex-col justify-between border border-hairline bg-canvas/80 p-5">
        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
          <span>AWN / 2026</span>
          <span className="inline-block h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
        </div>

        <div className="my-auto flex flex-col items-center justify-center py-6">
          <svg
            viewBox="0 0 120 120"
            className="h-28 w-28 text-ink"
            role="img"
            aria-label={`Monogram ${initials}`}
          >
            <rect
              x="6"
              y="6"
              width="108"
              height="108"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.18"
              strokeWidth="1"
            />
            <line
              x1="6"
              y1="6"
              x2="22"
              y2="6"
              stroke="#F59E0B"
              strokeWidth="2"
            />
            <line
              x1="6"
              y1="6"
              x2="6"
              y2="22"
              stroke="#F59E0B"
              strokeWidth="2"
            />
            <text
              x="60"
              y="72"
              textAnchor="middle"
              className="fill-current font-serif text-[46px] italic tracking-tight"
            >
              {initials}
            </text>
          </svg>
        </div>

        <figcaption className="flex items-center justify-between border-t border-hairline pt-3 font-mono text-[11px] text-ink-muted">
          <span>{caption}</span>
          <span>Tapos, Depok</span>
        </figcaption>
      </div>
    </figure>
  );
}
