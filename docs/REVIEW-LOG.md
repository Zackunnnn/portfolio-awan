# Review Log — Ralph Loop (`docs/REVIEW-LOG.md`)

## Phase 0 — Foundation
- **Date**: 2026-12-08
- **Status**: Passed
- **Notes**: Initialized Git on branch `feature/portfolio-v1`. Scaffolded Next.js 16.5.1 + TypeScript 5 + Tailwind CSS v4 + ESLint. Installed `gsap` and `lucide-react`.

## Phase 1 — Specs & Documentation
- **Date**: 2026-12-08
- **Status**: Passed
- **Notes**: Created `README.md`, `AGENTS.md`, `.gitignore`, `.env.example`, `docs/ROADMAP.md`, `docs/DESIGN.md`, `docs/CONTENT.md`, `docs/REFERENCES.md`, and `docs/REVIEW-LOG.md`.

## Phase 2–6 — Data, Design System, Sections, Motion & Case Studies
- **Date**: 2026-12-08
- **Status**: Passed
- **Notes**:
  - Built bilingual ID/EN data layer (`src/data/*`) with strict Dec 2026 factual integrity (no invented metrics/IPK/fees/accuracy, no Luvira GitHub link, honest mock note on ESQ live voice, monogram placeholder).
  - Configured 60/30/10 dark editorial palette (`#09090B` / `#111115` / `#F59E0B`) and editorial typography (`Instrument Serif`, `Plus Jakarta Sans`, `Geist Mono`).
  - Implemented Hero with lightweight interactive coordinate & focus pillar matrix, Selected Work + Lab & Prototypes, WHO, Experience, Services (Landing Page + WhatsApp booking + Video Editing upsell), Skills, Values, Contact/MEET ME, Footer, Sticky Nav, and `/work/[slug]` pages.

## Phase 7–8 — SEO, Security & Accessibility
- **Date**: 2026-12-08
- **Status**: Passed
- **Notes**: Added `sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, security headers + CSP in `next.config.ts`, `poweredByHeader: false`, skip-to-content link, `prefers-reduced-motion` support, and XSS/honeypot sanitization in `src/lib/sanitize.ts`.

## Phase 9 — Ralph Loop Audit & Unslop 9-Pass
- **Run 1 Findings**:
  - ESLint caught `react-hooks/set-state-in-effect` in `LanguageProvider.tsx` → refactored to `useSyncExternalStore`.
  - `tsc` flagged `.ts` import in `portfolio.test.ts` → excluded `**/*.test.ts` in `tsconfig.json`.
  - Visual screenshot audit (`desktop-home.png`) caught GSAP `fromTo({ opacity: 0 })` leaving above-the-fold Hero invisible during fast/headless render → changed to `gsap.from` transform-only entrance (`opacity: 1` from SSR).
  - Visual audit (`mobile-home.png`) caught Hero badge/card header width & missing `min-w-0` on grid columns → added `flex-wrap`, `truncate`, `min-w-0`, and `overflow-x: clip`.
- **Unslop 9-Pass Check**:
  1. Spacing: Consistent `py-20 md:py-28` cadence, clean hairline dividers.
  2. Color: Strict 60/30/10 dark editorial + amber accent (`#F59E0B`), zero neon/rainbow AI slop.
  3. Icons: Minimal Lucide 1.5px icons only where scanning benefits.
  4. Copy: Verified Dec 2026 facts only, zero hype/buzzwords.
  5. Type: `Instrument Serif` display + `Plus Jakarta Sans` body + `Geist Mono` metadata.
  6. Layout: 12-column editorial magazine grid, work before biography.
  7. Details: Monogram emblem `MA`, tabular coordinates, focus rings.
  8. Visuals: Custom SVG monogram & editorial grid, zero stock AI faces.
  9. Motion: Lightweight GSAP scroll/hero transitions with `prefers-reduced-motion` respected.
- **Final Verification**: `npm run lint` (0 errors, 0 warnings), `npm test` (5/5 passed), `npm run build` (13/13 routes compiled cleanly).

## Phase 9 (Putaran 2 — Audit Bukti Mobile, Lighthouse & Integritas)
- **Date**: 2026-12-08
- **Mobile 390×844 CDP Emulation**:
  - `http://localhost:3000`: `innerWidth: 390`, `scrollWidth: 390`, `bodyScrollWidth: 390` (0px horizontal overflow; screenshot `mobile-390-home.png`).
  - `http://localhost:3000/work/howl`: `innerWidth: 390`, `scrollWidth: 390`, `bodyScrollWidth: 390` (0px horizontal overflow; screenshot `mobile-390-work-howl.png`).
- **Lighthouse Mobile (`http://localhost:3000`)**:
  - Run 1: Performance `91`, Accessibility `96`, Best Practices `100`, SEO `100`.
  - Perbaikan dari temuan Run 1: menaikkan `--text-muted` dari `#71717a` ke `#94949e` (kontras >= 4.5:1) dan menyelaraskan `aria-label` vs teks tombol `ID / EN` di `Navbar.tsx` (`label-content-name-mismatch`).
  - Run 2 (final): Performance `94`, Accessibility `100`, Best Practices `100`, SEO `100`.
- **Audit Grep & Git**:
  - `src/` bebas dari email/WA pribadi, IPK, fee kontrak, klaim akurasi skripsi, link GitHub Luvira, dan secret/API key.
  - `.gitignore` terverifikasi menutup `node_modules`, `.next`, `.env`, `.env.local`, dan mengecualikan `.env.example`.
  - Tombol `Ringkasan CV` mengarah ke `#experience` pada halaman utama dengan catatan `TODO` bahwa berkas CV PDF terpisah belum tersedia.
- **Final Checks**: `npm run lint` (0 errors, 0 warnings), `npm test` (5/5 passed), `npm run build` (13/13 static/partial prerendered items).

## Phase 9 (Putaran 3 — Integrasi Kontak Publik WhatsApp & Email)
- **Date**: 2026-12-08
- **Changes**:
  - Menambahkan kontak publik yang disetujui Awan ke `src/data/profile.ts` (`081398908980` → `https://wa.me/6281398908980`, `jackone17279@gmail.com` → `mailto:jackone17279@gmail.com`) dan menghapus placeholder `TODO` email/WA.
  - Memperbarui `ContactSection.tsx` & `Footer.tsx`: tombol & teks WhatsApp, Email, dan LinkedIn tampil jelas; form submit mengarahkan ke `wa.me/6281398908980?text=...` (ter-encode + tervalidasi/sanitasi + honeypot) dengan opsi sekunder `Kirim via Email` (`mailto:` subject+body terisi).
  - Memperbarui `docs/CONTENT.md` dan `src/lib/__tests__/portfolio.test.ts`.
- **Verification**:
  - Rendered DOM grep: `https://wa.me/6281398908980` (2x) dan `mailto:jackone17279@gmail.com` (2x), 0 placeholder `TODO — menunggu konfirmasi`.
  - Mobile `390×844` Contact section: `innerWidth: 390`, `scrollWidth: 390`, `bodyScrollWidth: 390`.
  - `npm run lint`: 0 errors, 0 warnings; `npm test`: 6/6 passed (`263ms`); `npm run build`: 13/13 prerendered items.

## Phase 9 (Putaran 4 — Bukti Final & Persetujuan Commit)
- **Date**: 2026-12-08
- **Verification**:
  - Seluruh CTA Navbar, Hero, dan Footer terverifikasi di DOM (`/#contact`, `https://wa.me/6281398908980`, `mailto:jackone17279@gmail.com`, `https://www.linkedin.com/in/ammrdzakwan/`).
  - Round-trip encoding/decoding `buildWhatsAppUrl` dan `buildMailtoUrl` terverifikasi (spasi, `&`, `\n`).
  - Test fact-integrity (`src/lib/__tests__/portfolio.test.ts`) diperkuat untuk memindai seluruh string di `src/data/*` sehingga hanya dua kontak publik yang disetujui Awan yang diizinkan.
  - `npm run lint`: 0 errors, 0 warnings; `npm test`: 6/6 passed (`314.12ms`); `npm run build`: 13/13 prerendered items.

## Phase 10 — Local Demo & GitHub Handover
- **Date**: 2026-12-08
- **Status**: Approved by Awan for commit on `feature/portfolio-v1` and push to new public repo `portfolio-awan` (no merge to `main`, no deploy).
- **Date**: 2026-12-08
- **Status**: Ready for Awan's review at `http://localhost:3000` (branch `feature/portfolio-v1`, not merged/pushed).
