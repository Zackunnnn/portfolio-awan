# Design System & Aesthetic Spec (`docs/DESIGN.md`)

## 1. Visual Direction
Editorial magazine layout on a dark, high-craft canvas. Inspired by Roman Jean-Elie (minimalist Next.js + GSAP transitions, dedicated project pages, WHO/MEET ME rhythm), Brittany Chiang (clear one-page hierarchy, work before biography, 1-click resume/contact, sticky nav), and Dennis Snellenberg / yutaabe.com (one signature interactive moment without heavy 3D bloat).

## 2. 60 / 30 / 10 Color Palette
- **60% Dark Base**:
  - `--bg-canvas`: `#09090B` (deep obsidian charcoal)
  - `--bg-elevated`: `#111115` (editorial card / section alternation)
- **30% Surface, Borders & Typography**:
  - `--surface-subtle`: `#18181D`
  - `--border-hairline`: `rgba(244, 244, 245, 0.10)`
  - `--text-primary`: `#F4F4F5` (warm alabaster white, high contrast >= 15:1)
  - `--text-secondary`: `#A1A1AA` (muted zinc, >= 6.5:1 on `#09090B`)
  - `--text-muted`: `#71717A` (metadata, index numbers)
- **10% Accent (CTA & Active Highlights ONLY)**:
  - `--accent-primary`: `#D97706` / `#F59E0B` (warm editorial amber-gold — evokes craft, clarity, and warmth without neon AI-slop purple/cyan)
  - `--accent-ink`: `#09090B` (text on solid accent buttons)

## 3. Typography
- **Display / Editorial Serif**: `Instrument Serif` or `Cormorant Garamond` (via `next/font/google`) for editorial headlines and section numerals, paired with **Plus Jakarta Sans** / **Geist** for crisp UI & body copy, and **Geist Mono** for technical metadata, dates, and status badges.
- Strict type scale: `clamp()` fluid display titles, `1rem`–`1.0625rem` body (`line-height: 1.65`), `0.75rem` mono uppercase tracking for section indices (`01 / WORK`).

## 4. Signature Interactive Moment (Hero)
- **Interactive Editorial Index / Cursor-Reactive Monogram & Telemetry Field**: A lightweight, GPU-friendly interactive canvas/card in the Hero where moving the pointer (or tapping on mobile) shifts an architectural coordinate grid and reveals live verified focus areas (AI Engineering · Web Systems · Media Craft) with zero heavy WebGL/3D overhead, fully disabled under `prefers-reduced-motion`.

## 5. Unslop 9-Pass Audit Checklist
1. **Spacing**: Consistent 4px/8px rhythm (`py-20 md:py-28` section cadence, generous negative space).
2. **Color**: Strict 60/30/10 discipline; zero rainbow gradients or neon glow blobs.
3. **Icons**: Restraint — Lucide 1.5px stroke icons only where they aid scanning.
4. **Copy**: Specific, grounded, zero hype ("revolutionize", "passionate rockstar", etc.). Honest Dec 2026 status.
5. **Type**: Clear editorial hierarchy (Display + Sans + Mono), no orphan headings.
6. **Layout**: Editorial magazine asymmetry (12-col grid, sticky index labels, clean hairline dividers).
7. **Details**: Custom focus rings, tabular numbers, tactile button states, monogram emblem.
8. **Visuals**: No stock-photo AI faces; custom SVG/CSS editorial diagrams & monogram.
9. **Motion**: GSAP entrance & scroll reveals with `power3.out`, short durations (`0.45s–0.7s`), `prefers-reduced-motion` respected.
