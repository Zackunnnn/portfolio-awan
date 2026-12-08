"use client";

import { skillsData } from "@/data";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function SkillsSection() {
  const { locale, t } = useLanguage();

  return (
    <section id="skills" className="border-b border-hairline py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="05"
          eyebrow={locale === "id" ? "Keahlian Teknis" : "Technical Stack"}
          title={
            locale === "id"
              ? "Alat yang dipakai sehari-hari untuk membangun & mengirim karya."
              : "Tools applied across web systems, AI prototyping, and media."
          }
        />

        <div className="grid gap-6 md:grid-cols-3">
          {skillsData.map((group, idx) => (
            <Reveal key={group.id} delay={idx * 0.06}>
              <div className="h-full border border-hairline bg-elevated p-6">
                <h3 className="border-b border-hairline pb-4 font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  {t(group.label)}
                </h3>
                <ul className="mt-5 space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center justify-between text-sm text-ink-secondary"
                    >
                      <span>{item}</span>
                      <span
                        className="h-1 w-1 rounded-full bg-ink-muted"
                        aria-hidden="true"
                      />
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
