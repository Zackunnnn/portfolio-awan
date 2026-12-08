"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { servicesData } from "@/data";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function ServicesSection() {
  const { locale, t } = useLanguage();

  return (
    <section
      id="services"
      className="border-b border-hairline bg-elevated/40 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="04"
          eyebrow={locale === "id" ? "Layanan Freelance" : "Freelance Services"}
          title={
            locale === "id"
              ? "Landing page + WhatsApp booking untuk edukasi Muslim & lembaga."
              : "Landing pages + WhatsApp booking for Muslim educators & institutions."
          }
          subtitle={
            locale === "id"
              ? "Dirancang khusus untuk tutor privat, madrasah, dan kelas anak Muslim di luar negeri—dengan opsi tambahan video editing."
              : "Tailored for private tutors, madrasahs, and Muslim kids' classes abroad—with optional video editing add-on."
          }
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {servicesData.map((service, idx) => (
            <Reveal key={service.id} delay={idx * 0.08}>
              <article
                className={`flex h-full flex-col justify-between border p-6 sm:p-8 ${
                  service.isUpsell
                    ? "border-hairline bg-canvas"
                    : "border-accent/40 bg-elevated"
                }`}
              >
                <div>
                  <span
                    className={`inline-block border px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider ${
                      service.isUpsell
                        ? "border-hairline text-ink-secondary"
                        : "border-accent/50 bg-accent/10 text-accent"
                    }`}
                  >
                    {t(service.badge)}
                  </span>

                  <h3 className="mt-5 font-serif text-2xl text-ink sm:text-3xl">
                    {t(service.title)}
                  </h3>
                  <p className="mt-2 font-mono text-xs text-ink-muted">
                    {t(service.audience)}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                    {t(service.description)}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-hairline pt-6">
                    {service.deliverables.map((item, dIdx) => (
                      <li
                        key={dIdx}
                        className="flex items-start gap-3 text-sm text-ink-secondary"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <span>{t(item)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-hairline pt-6">
                  <Link
                    href="#contact"
                    className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                      service.isUpsell
                        ? "border border-hairline bg-elevated text-ink hover:border-accent hover:text-accent"
                        : "bg-accent text-accent-ink hover:bg-accent-hover"
                    }`}
                  >
                    <span>
                      {locale === "id" ? "Diskusikan Kebutuhan" : "Discuss Scope"}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
