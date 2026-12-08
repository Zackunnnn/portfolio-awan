"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowDownRight, ArrowUpRight, FileText } from "lucide-react";
import { profileData } from "@/data";
import { useLanguage } from "@/components/providers/LanguageProvider";

const FOCUS_PILLARS = [
  {
    id: "ai",
    code: "01",
    label: { id: "AI Engineering", en: "AI Engineering" },
    detail: {
      id: "VoxCPM2 + LoRA · FastAPI · Bayesian Optimization + CLAHE",
      en: "VoxCPM2 + LoRA · FastAPI · Bayesian Optimization + CLAHE",
    },
  },
  {
    id: "web",
    code: "02",
    label: { id: "Web Systems", en: "Web Systems" },
    detail: {
      id: "Next.js · TypeScript · Dashboard UMKM · Landing Page",
      en: "Next.js · TypeScript · MSME Dashboards · Landing Pages",
    },
  },
  {
    id: "media",
    code: "03",
    label: { id: "Media & Amanah", en: "Media & Craft" },
    detail: {
      id: "Video Editing · @azzamartfamily · Izin Wali A/B/C",
      en: "Video Editing · @azzamartfamily · Guardian Consent A/B/C",
    },
  },
];

export function HeroSection() {
  const { locale, t } = useLanguage();
  const heroRef = useRef<HTMLElement>(null);
  const [activePillar, setActivePillar] = useState(0);
  const [coords, setCoords] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-stagger]", {
        y: 14,
        duration: 0.5,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setCoords({ x: Math.round(x), y: Math.round(y) });
  };

  return (
    <section
      ref={heroRef}
      className="relative border-b border-hairline editorial-grid-bg"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 md:py-24 lg:grid-cols-12 lg:items-center">
        <div className="min-w-0 lg:col-span-7">
          <div
            data-hero-stagger
            className="mb-6 inline-flex max-w-full flex-wrap items-center gap-x-2.5 gap-y-1 border border-hairline bg-elevated px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-secondary"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            <span>{t(profileData.semester)}</span>
            <span className="text-ink-muted">·</span>
            <span>{profileData.location}</span>
          </div>

          <h1
            data-hero-stagger
            className="font-serif text-4xl leading-[1.08] tracking-tight text-ink sm:text-6xl lg:text-[4.25rem]"
          >
            {t(profileData.headline)}
          </h1>

          <p
            data-hero-stagger
            className="mt-6 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg"
          >
            {t(profileData.subheadline)}
          </p>

          <div
            data-hero-stagger
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <Link
              href="#work"
              className="inline-flex items-center gap-2 bg-accent px-5 py-3 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
            >
              <span>{locale === "id" ? "Lihat Karya Pilihan" : "Explore Selected Work"}</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="#experience"
              className="inline-flex items-center gap-2 border border-hairline bg-elevated px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-ink-muted"
            >
              <FileText className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>{locale === "id" ? "Ringkasan CV" : "Résumé / CV"}</span>
            </Link>

            <a
              href={profileData.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-3 font-mono text-xs uppercase tracking-wider text-ink-secondary transition-colors hover:text-accent"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Signature Interactive Moment: Lightweight Editorial Coordinate & Pillar Matrix */}
        <div data-hero-stagger className="min-w-0 lg:col-span-5">
          <div
            onPointerMove={handlePointerMove}
            className="relative overflow-hidden border border-hairline bg-elevated p-6 transition-colors hover:border-ink-muted/40"
          >
            {/* Crosshair lines */}
            <div
              className="pointer-events-none absolute inset-y-0 w-px bg-accent/20 transition-all duration-150"
              style={{ left: `${coords.x}%` }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-x-0 h-px bg-accent/20 transition-all duration-150"
              style={{ top: `${coords.y}%` }}
              aria-hidden="true"
            />

            <div className="relative flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
              <span className="truncate">{profileData.fullName}</span>
              <span className="shrink-0 tabular-nums text-accent">
                X:{String(coords.x).padStart(2, "0")} Y:{String(coords.y).padStart(2, "0")}
              </span>
            </div>

            <div className="relative mt-5 space-y-2.5">
              {FOCUS_PILLARS.map((pillar, idx) => {
                const isActive = activePillar === idx;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActivePillar(idx)}
                    onMouseEnter={() => setActivePillar(idx)}
                    className={`w-full border px-4 py-3.5 text-left transition-colors ${
                      isActive
                        ? "border-accent/60 bg-canvas"
                        : "border-hairline bg-surface/40 hover:border-ink-muted/40"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-accent">
                        {pillar.code}
                      </span>
                      <span className="text-sm font-semibold text-ink">
                        {t(pillar.label)}
                      </span>
                    </div>
                    <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-ink-secondary">
                      {t(pillar.detail)}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="relative mt-5 flex items-center justify-between border-t border-hairline pt-4 font-mono text-[11px] text-ink-muted">
              <span>{locale === "id" ? "Status Terverifikasi" : "Verified Snapshot"}</span>
              <span className="text-ink-secondary">Des 2026</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
