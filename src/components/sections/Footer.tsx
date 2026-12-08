"use client";

import Link from "next/link";
import { profileData } from "@/data";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function Footer() {
  const { locale } = useLanguage();

  return (
    <footer className="bg-canvas py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 text-xs text-ink-muted sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="font-mono text-ink-secondary">
            © 2026 {profileData.fullName} ({profileData.shortName})
          </p>
          <p className="mt-1">
            {locale === "id"
              ? "Dibangun dengan Next.js, TypeScript, Tailwind CSS & GSAP · Tapos, Depok."
              : "Built with Next.js, TypeScript, Tailwind CSS & GSAP · Tapos, Depok."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 font-mono uppercase tracking-wider">
          <a
            href={profileData.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent"
          >
            WhatsApp
          </a>
          <a
            href={profileData.emailUrl}
            className="transition-colors hover:text-accent"
          >
            Email
          </a>
          <a
            href={profileData.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent"
          >
            LinkedIn
          </a>
          <Link href="#top" className="transition-colors hover:text-ink">
            {locale === "id" ? "Ke Atas ↑" : "Back to Top ↑"}
          </Link>
        </div>
      </div>
    </footer>
  );
}
