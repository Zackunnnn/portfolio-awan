"use client";

import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { projectsData, prototypesData } from "@/data";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function SelectedWorkSection() {
  const { locale, t } = useLanguage();

  return (
    <section id="work" className="border-b border-hairline py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="01"
          eyebrow={locale === "id" ? "Karya Pilihan" : "Selected Work"}
          title={
            locale === "id"
              ? "Proyek nyata, prototipe AI, dan riset dengan status jujur."
              : "Production builds, AI prototypes, and research with honest status."
          }
          subtitle={
            locale === "id"
              ? "Setiap proyek mencantumkan kondisi terverifikasi per Desember 2026—membedakan sistem live, staging, mock, dan bab metodologi."
              : "Each entry states its verified status as of December 2026—clearly separating live production, staging, mocked pipelines, and ongoing research."
          }
        />

        <div className="divide-y divide-hairline border-y border-hairline">
          {projectsData.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.04}>
              <article className="group grid gap-6 py-8 transition-colors md:grid-cols-12 md:items-start md:py-10">
                <div className="flex min-w-0 items-center justify-between md:col-span-3 md:flex-col md:items-start md:gap-2">
                  <span className="font-mono text-xs text-accent">
                    {project.index}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                    {t(project.category)}
                  </span>
                  <span className="hidden border border-hairline bg-elevated px-2.5 py-1 font-mono text-[11px] text-ink-secondary md:inline-block">
                    {t(project.statusBadge)}
                  </span>
                </div>

                <div className="min-w-0 md:col-span-6">
                  <h3 className="font-serif text-2xl text-ink transition-colors group-hover:text-accent sm:text-3xl">
                    <Link href={`/work/${project.slug}`} className="focus:outline-none">
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-1 font-mono text-xs text-ink-muted">
                    {t(project.role)}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                    {t(project.summary)}
                  </p>
                  <p className="mt-3 border-l-2 border-accent/60 pl-3 text-xs leading-relaxed text-ink-secondary">
                    {t(project.honestStatus)}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-hairline bg-elevated px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex min-w-0 flex-wrap items-center gap-3 md:col-span-3 md:flex-col md:items-end">
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center gap-1.5 border border-hairline bg-elevated px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    <span>{locale === "id" ? "Studi Kasus" : "Case Study"}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>

                  {project.links.map((ext) => (
                    <a
                      key={ext.href}
                      href={ext.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-ink-secondary transition-colors hover:text-accent"
                    >
                      <span>{t(ext.label)}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Lab & Prototypes */}
        <Reveal delay={0.1}>
          <div className="mt-14">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
                {locale === "id" ? "Lab & Prototipe Lainnya" : "Lab & Prototypes"}
              </h3>
              <span className="font-mono text-xs text-ink-muted">04</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {prototypesData.map((proto) => (
                <div
                  key={proto.id}
                  className="flex flex-col justify-between border border-hairline bg-elevated p-5"
                >
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                      {t(proto.category)}
                    </p>
                    <h4 className="mt-2 text-base font-semibold text-ink">
                      {proto.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                      {t(proto.summary)}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {proto.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-hairline px-2 py-0.5 font-mono text-[10px] text-ink-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
