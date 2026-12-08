"use client";

import { experienceData } from "@/data";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function ExperienceSection() {
  const { locale, t } = useLanguage();

  return (
    <section id="experience" className="border-b border-hairline py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="03"
          eyebrow={locale === "id" ? "Pengalaman & Studi" : "Experience & Study"}
          title={
            locale === "id"
              ? "Jejak peran yang berjalan hingga Desember 2026."
              : "Active roles and academic milestones through December 2026."
          }
          subtitle={
            locale === "id"
              ? "Ringkasan CV di halaman ini (berkas CV PDF terpisah: TODO setelah konfirmasi Awan)."
              : "On-page CV summary (standalone downloadable PDF CV: TODO pending confirmation)."
          }
        />

        <div className="space-y-6">
          {experienceData.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.05}>
              <article className="grid gap-4 border border-hairline bg-elevated p-6 sm:p-8 md:grid-cols-12">
                <div className="md:col-span-4">
                  <p className="font-mono text-xs uppercase tracking-wider text-accent">
                    {item.period}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl text-ink">
                    {item.organization}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-ink-muted">
                    {t(item.role)}
                  </p>
                </div>

                <div className="md:col-span-8">
                  <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
                    {t(item.summary)}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-hairline pt-4">
                    {item.highlights.map((hl, hIdx) => (
                      <li
                        key={hIdx}
                        className="flex items-start gap-2.5 text-xs text-ink-secondary sm:text-sm"
                      >
                        <span className="mt-1.5 h-1 w-1 shrink-0 bg-accent" />
                        <span>{t(hl)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
