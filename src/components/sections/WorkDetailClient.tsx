"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Info } from "lucide-react";
import type { ProjectItem } from "@/types/portfolio";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";

export function WorkDetailClient({ project }: { project: ProjectItem }) {
  const { locale, t } = useLanguage();

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar />

      <main className="mx-auto max-w-4xl px-5 py-14 sm:px-8 md:py-20">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink-secondary transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {locale === "id" ? "Kembali ke Karya" : "Back to Selected Work"}
          </span>
        </Link>

        <header className="mt-8 border-b border-hairline pb-8">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-wider">
            <span className="text-accent">{project.index}</span>
            <span className="text-ink-muted">/</span>
            <span className="text-ink-secondary">{t(project.category)}</span>
            <span className="border border-hairline bg-elevated px-2.5 py-1 text-[11px] text-ink-secondary">
              {t(project.statusBadge)}
            </span>
          </div>

          <h1 className="mt-4 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-2 font-mono text-xs text-ink-muted">
            {t(project.role)} · {project.period}
          </p>
          <p className="mt-5 text-base leading-relaxed text-ink-secondary sm:text-lg">
            {t(project.summary)}
          </p>
        </header>

        <section
          aria-label={locale === "id" ? "Status Jujur" : "Honest Status"}
          className="mt-8 flex items-start gap-3 border border-accent/40 bg-elevated p-5"
        >
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-accent"
            aria-hidden="true"
          />
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-accent">
              {locale === "id"
                ? "Status Terverifikasi (Des 2026)"
                : "Verified Status (Dec 2026)"}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-ink">
              {t(project.honestStatus)}
            </p>
          </div>
        </section>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <section className="border border-hairline bg-elevated p-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
              {locale === "id" ? "Masalah" : "Problem"}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {t(project.problem)}
            </p>
          </section>

          <section className="border border-hairline bg-elevated p-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
              {locale === "id" ? "Pendekatan & Peran" : "Approach & Role"}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {t(project.approach)}
            </p>
          </section>
        </div>

        <section className="mt-8 border border-hairline bg-elevated p-6">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
            {locale === "id" ? "Bukti & Catatan" : "Evidence & Notes"}
          </h2>
          <ul className="mt-4 space-y-2.5">
            {project.evidence.map((ev, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-ink-secondary"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span>{t(ev)}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 border-t border-hairline pt-5">
            <p className="mb-3 font-mono text-xs uppercase tracking-wider text-ink-muted">
              Tech Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="border border-hairline bg-canvas px-3 py-1 font-mono text-xs text-ink-secondary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {project.links.length > 0 ? (
            <div className="mt-6 flex flex-wrap gap-3 border-t border-hairline pt-5">
              {project.links.map((ext) => (
                <a
                  key={ext.href}
                  href={ext.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-accent px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-accent-ink transition-colors hover:bg-accent-hover"
                >
                  <span>{t(ext.label)}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          ) : null}
        </section>
      </main>

      <Footer />
    </div>
  );
}
