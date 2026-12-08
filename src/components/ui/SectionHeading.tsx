interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  subtitle,
}: SectionHeadingProps) {
  return (
    <header className="mb-12 grid gap-4 border-b border-hairline pb-8 md:grid-cols-12 md:items-end">
      <div className="min-w-0 md:col-span-4">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
          <span className="text-accent">{index}</span>
          <span className="mx-2 text-ink-muted/50">/</span>
          <span>{eyebrow}</span>
        </p>
      </div>
      <div className="min-w-0 md:col-span-8">
        <h2 className="font-serif text-3xl tracking-tight text-ink sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        {subtitle ? (
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
            {subtitle}
          </p>
        ) : null}
      </div>
    </header>
  );
}
