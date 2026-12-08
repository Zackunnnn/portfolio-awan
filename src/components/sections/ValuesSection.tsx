"use client";

import { valuesData } from "@/data";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function ValuesSection() {
  const { locale, t } = useLanguage();

  return (
    <section
      id="values"
      className="border-b border-hairline bg-elevated/40 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="06"
          eyebrow={locale === "id" ? "Nilai & Prinsip" : "Values & Principles"}
          title={
            locale === "id"
              ? "Kebermanfaatan, amanah, dan amal jariyah."
              : "Utility, stewardship, and enduring positive impact."
          }
        />

        <div className="grid gap-6 md:grid-cols-3">
          {valuesData.map((val, idx) => (
            <Reveal key={val.id} delay={idx * 0.06}>
              <article className="flex h-full flex-col justify-between border border-hairline bg-canvas p-6 sm:p-8">
                <div>
                  <span className="font-mono text-xs text-accent">
                    {val.index}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl text-ink">
                    {t(val.title)}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {t(val.description)}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
