"use client";

import { profileData } from "@/data";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MonogramEmblem } from "@/components/ui/MonogramEmblem";
import { Reveal } from "@/components/ui/Reveal";

export function WhoSection() {
  const { locale, t } = useLanguage();

  return (
    <section
      id="who"
      className="border-b border-hairline bg-elevated/40 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow={locale === "id" ? "Siapa Saya / WHO" : "About / WHO"}
          title={t(profileData.whoTitle)}
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-5">
            <MonogramEmblem
              initials={profileData.monogram}
              caption={
                locale === "id"
                  ? "Foto menyusul · Monogram"
                  : "Photo pending · Monogram"
              }
            />
          </Reveal>

          <Reveal delay={0.08} className="space-y-6 lg:col-span-7">
            {profileData.whoBio.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-ink-secondary sm:text-lg"
              >
                {t(paragraph)}
              </p>
            ))}

            <div className="border-t border-hairline pt-6">
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
                {locale === "id" ? "Kredensial Terverifikasi" : "Verified Background"}
              </p>
              <ul className="space-y-3">
                {profileData.credentials.map((cred, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 border border-hairline bg-canvas px-4 py-3 text-sm text-ink"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{t(cred)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
