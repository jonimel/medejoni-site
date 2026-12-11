# Medejoni site

Booking site for trips and transfers across Colombia (Medellín based), run by Jonathan.
Audience: Israelis. Hebrew is the main site; English at /en/, Spanish at /es/ (Spanish URLs, e.g. /es/sobre-mi/).
Live: https://medejoni.com. Owner is non-technical (Windows): explain in simple Hebrew, click-by-click.

## Stack
- Astro 7 static site (`src/`) + small Node server `server.mjs` (serves `dist/`, handles form POSTs).
- Hosting: Railway service `medejoni-site`, auto-deploys from GitHub `main` (`railway.json`).
- Emails: Resend. Referral tracking: Supabase (`supabase/referrals.sql`). Payments: BOLD deposit links (`src/lib/deposit.mjs`).
- Env var names only (values live in Railway, never in files): RESEND_API_KEY, LEAD_EMAIL, MAIL_FROM,
  SUPABASE_URL, SUPABASE_SERVICE_KEY, BOLD_API_KEY, NOINDEX (preview copies only, never on live), PORT.
- `netlify.toml` and the Netlify/Vercel part of README are legacy; Railway is the real host.

## Run / build / check
- Node >= 22. `npm install`, `npm run build` (output `dist/`, plus `.server/prices.json` for server price checks).
- `npm run dev` / `npm start`: Jonathan runs these himself. Do not start servers unless asked.
- No test suite. Check a change with `npm run build` and read only errors (`npm run build 2>&1 | grep -iE "error|warn" | tail -20`).
- New images: put .jpg in `public/images/`, run `python3 scripts/optimize-images.py`, add alt text in `src/data/photos.ts`.

## Where things are
- `src/data/site.ts` WhatsApp number, socials, promo popup settings.
- `src/data/tours.ts` (+ `tours.en.ts`, `tours.es.ts`) tours: prices (tiers), FAQ, photos, badges.
- `src/data/destinations.ts`, `guides.ts`, `services*.ts`, `photos.ts`, `seo.ts`, `slugs.es.ts`.
- `src/articles/*.md` guide articles. `src/pages/` routes (`en/`, `es/` for translations). `src/i18n.ts` language helpers.
- `src/components/`, `src/layouts/Base.astro`, `src/styles/global.css` (Colombian palette, yellow dominant).
- `astro.config.mjs` sitemap, hidden pages, post-build image step. Don't read `public/images/`, `dist/`, `node_modules/`, `package-lock.json`.

## Conventions
- Work on a `claude/...` branch and open a PR; merging to `main` = live within minutes.
- A change to a tour must be mirrored in `tours.en.ts` and `tours.es.ts` when the tour is translated.
- Image file names: English, lowercase, hyphens, describe the photo (SEO).
- Commit messages: short, what changed and why.

## Fixed business rules
- Prices in COP. Per-person prices end in 9,000 (exception: paragliding 230k).
- Group TOTAL must never drop when a person is added. Private tours: max 8 in the counter, bigger groups via WhatsApp.
- Cards show "החל מ" with the lowest price. Pablo + Comuna 13 combo must stay pricier than Pablo alone.
- Only real customer reviews. Never invent testimonials.
- Guides speak English; Jonathan arranges everything but does not join tours. Don't name suppliers.
- Leads go to email (LEAD_EMAIL), not auto-open WhatsApp.
- Ask Jonathan ALL questions before building anything new; show a preview before merge.

## Do not touch without asking
- Secrets and `.env*` files (never open, never write values). Railway settings (Jonathan clicks himself).
- Payment/deposit logic in `server.mjs` and `src/lib/deposit.mjs`. `supabase/` schema. The WhatsApp number.
- Accessibility statement and legal pages (terms, privacy) unless the task is about them.

## Token-saving rules
- One task per session. Side ideas go to `docs/STATUS.md` ("Ideas / later"), not done now.
- Logs and long output: use tail or grep for errors, never read in full.
- No subagents and no full-project scan without approval.
- No dev servers or background processes unless asked. Jonathan runs them himself.
- Run only the checks relevant to the change, not everything.
- Short reports: up to 10 lines unless asked otherwise.
- If something is unclear, ask one focused question instead of guessing or searching widely.

## Session start / end
- Start: read only this file and `docs/STATUS.md`, then work only in the files named for the task.
- End: update `docs/STATUS.md` (done, open, next step, decisions + why), prepare a short commit message, stop.
