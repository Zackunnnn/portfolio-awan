<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project Rules — Awan Portfolio (`portfolio-awan`)

1. **Branch & Git Safety**: Work exclusively on local branch `feature/portfolio-v1`. Never merge, push, or deploy without explicit approval from Awan.
2. **Factual Integrity (Verified Dec 2026)**:
   - Never fabricate metrics, GPA (IPK), contract fees, or thesis accuracy/results.
   - Never expose Awan's private email or WhatsApp number (use LinkedIn + clear TODO placeholders).
   - Never link Luvira's GitHub repository.
   - State honestly that ESQ TalentDNA live voice is currently mock/prototype.
   - Use an elegant monogram placeholder for Awan's portrait; never use another person's photo.
3. **Architecture & Design**:
   - Modular structure per feature/section (`src/components/sections/`, `src/components/ui/`, `src/data/`, `src/lib/`).
   - Strict 60/30/10 dark editorial palette (60% dark base, 30% surface/text, 10% accent only for CTAs/highlights).
   - Bilingual ID/EN toggle across all sections and `/work/[slug]` detail pages.
   - Respect `prefers-reduced-motion` in CSS and GSAP animations.
4. **Security**:
   - Zero secrets/API keys in frontend code; `.env.example` only.
   - Security headers + CSP configured in `next.config.ts`.
   - Contact form sanitized against XSS and protected with honeypot/rate-guard; no `/admin` routes.
5. **Quality Loop**:
   - Run `npm run lint`, `npm test`, and `npm run build` after changes, capture desktop + mobile screenshots, audit via Unslop 9-pass, and log results in `docs/REVIEW-LOG.md`.

