"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

const NAV_ITEMS = [
  { href: "/#work", label: { id: "Karya", en: "Work" } },
  { href: "/#who", label: { id: "Tentang", en: "Who" } },
  { href: "/#experience", label: { id: "Pengalaman", en: "Experience" } },
  { href: "/#services", label: { id: "Layanan", en: "Services" } },
  { href: "/#contact", label: { id: "Kontak", en: "Contact" } },
];

export function Navbar() {
  const { locale, toggleLocale, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-canvas/85 backdrop-blur-md">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8"
        aria-label={locale === "id" ? "Navigasi utama" : "Main navigation"}
      >
        <Link
          href="/"
          className="group flex items-center gap-3 text-ink transition-colors hover:text-accent"
        >
          <span className="flex h-8 w-8 items-center justify-center border border-hairline bg-elevated font-serif text-base italic text-accent transition-colors group-hover:border-accent">
            MA
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-secondary group-hover:text-ink">
            Awan
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-ink-secondary transition-colors hover:text-ink"
            >
              {t(item.label)}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleLocale}
            className="border border-hairline bg-elevated px-2.5 py-1.5 font-mono text-xs uppercase tracking-wider text-ink-secondary transition-colors hover:border-accent hover:text-ink"
            title={
              locale === "id"
                ? "Ganti bahasa ke English"
                : "Switch language to Indonesian"
            }
          >
            <span className={locale === "id" ? "text-accent" : "text-ink-muted"}>
              ID
            </span>
            <span className="mx-1 text-ink-muted">/</span>
            <span className={locale === "en" ? "text-accent" : "text-ink-muted"}>
              EN
            </span>
          </button>

          <Link
            href="/#contact"
            className="hidden bg-accent px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent-ink transition-colors hover:bg-accent-hover sm:inline-flex"
          >
            {locale === "id" ? "Kontak" : "Meet Me"}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center border border-hairline bg-elevated text-ink md:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {mobileOpen ? (
        <div
          id="mobile-nav-menu"
          className="border-t border-hairline bg-elevated px-5 py-5 md:hidden"
        >
          <div className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-base text-ink-secondary transition-colors hover:text-ink"
              >
                {t(item.label)}
              </Link>
            ))}
            <Link
              href="/#experience"
              onClick={() => setMobileOpen(false)}
              className="border-t border-hairline pt-4 font-mono text-xs uppercase tracking-wider text-accent"
            >
              {locale === "id" ? "Ringkasan CV / Pengalaman" : "CV / Experience"}
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
