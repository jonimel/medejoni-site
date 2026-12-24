# Status (updated 2026-12-19)

## Current state
- Site is live at https://medejoni.com, auto-deploying from `main` on Railway.
- Hebrew main site + /en/ + /es/ translations. Tours: Medellín day trips, Santa Marta/Tayrona, Amazon (request-only).
- Forms email leads via Resend; referral tracking via Supabase; BOLD deposit links for fixed-price tours.

## Done recently (last commits on main)
- #84 Cartagena sunset cruise (cartagena-sunset-cruise, ES paseo-atardecer-cartagena), HE/EN/ES: catamaran from La Bodeguita pier gate 4, 16:10–19:00, daily, 219k pp (no kids price), BOLD deposit, min 1, counter max 20, open bar + snack, port tax 18k paid on site, cancel 24h before, badge "מומלץ לזוגות", boat name not shown, 5 photos from Jonathan. LIVE (#84, Jonathan OK 2026-12-18).
- #85 Islas del Rosario eco-hotel day trip (islas-del-rosario-eco-hotel-day-trip, ES pasadia-islas-del-rosario-ecohotel), HE/EN/ES, Cartagena, group, min 1, 449k pp (Jonathan: 479k, then 489k, then lowered to 449k after cheaper supplier cost), request-only, 48h ahead, badge "לאוהבי החופים", no kids price, port tax 37k not included, hotel/supplier not named, 7 photos from Jonathan. LIVE.
- Río Claro tour (rio-claro-2-nights-antioquia, ES rio-claro-antioquia-2-noches), HE/EN/ES, in "עד 3 שעות ממדג'ין": 3 days / 2 nights, private, min 2, 1,499k–2,499k pp range (lowered by Jonathan after merge) (season + group size, request-only, no Bold), hotel + transport + English guide included; rafting, zipline, full board extra; badge "מומלץ לזוגות"; 5 photos + video from Jonathan. Cancellation "בתיאום מראש". LIVE (#81 + price fix).
- #64 Caldas overnight river camping tour (caldas-river-overnight-camping), HE/EN/ES, 449/399/379k, request-only (`requestOnly` field, no Bold), bus ticket included. No illustration (Jonathan dropped it).
- #60 Privacy page: mentions the WhatsApp AI assistant and Meta/Anthropic as providers.
- #59 Santa Marta Tayrona tours: new prices (Cabo 239k, Super 249k, Cinto 229k, Cristal 219k), Bahía Concha removed.
- #56/#57 Tours FAQ pickup answer and destinations subtitle made Colombia-wide (Hebrew + Spanish).

## Open (pull requests not merged)
- New guide tayrona-park-guide (closures, land vs boat, beaches, which boat tour). Jonathan approved 24.12, merged.
- Mobile UX + design fixes (2026-12-19, branch claude/project-thread-d7dfwx; includes PR #58 Super Tayrona photos): 24h cancellation for ALL tours (site.cancelHours 24, `cancel` overrides removed); request-only/range trips say "הצעת מחיר"; recommended order (topOrder in tours.ts, IsraeLoco mid-list); badges yellow by default (red only "★ מומלץ"); compact cards on /tours/ phones; filters kept in URL; phone menu destinations + WhatsApp; WhatsApp float after first screen; promo only after half-page scroll; hero portrait photos on phones; 5-size type scale; blue only for links; 15 new photos from Jonathan. Waiting for Jonathan OK to merge.
- Jardín moved under the Antioquia destination, renamed "עד 3 שעות ממדג'ין" (EN "Up to 3 hours from Medellín", ES "A menos de 3 horas de Medellín"); /destinations/jardin/ page removed, 301 to /destinations/antioquia/ (server.mjs). URL slug `antioquia` kept for SEO. Waiting for Jonathan OK to merge.
- Price raise (Dec 17, Jonathan's numbers): Guatapé group 159, Nacional 229, Pablo 5+ 149, C13 139/129/119, Pablo+C13 5+ 169, Colombian 5+ 179, Paseo 5+ 169, Green West/IsraeLoco 179/159/149, Miradores 179/159/139, Minca fixed so group total never drops (jeep 389/269/209/169, cacao 239/169/129/109), all remaining prices rounded to nearest X9,000 (Cartagena, Coffee Region ranges, Amazon 2,499k–3,499k). Waiting for Jonathan OK to merge.
- SEO fixes + new guide "Comuna 13 complete guide" (comuna-13-medellin-guide): priceValidUntil on tour offers, datePublished/dateModified + "עודכן" line on guides (new `published`/`updated` fields in guides.ts, keep `updated` current), 7 shorter tour titles with Latin names, Santa Marta description without Bahía Concha, spelling variants (מדיין). Draft PR, waiting for Jonathan.
- Coffee Region: 3 private tours from Salento (Termales Santa Rosa, coffee farm + waterfall, Cocora + Salento; Filandia removed by Jonathan) + Salento destination page, HE/EN/ES. Photos in. Price ranges per person (request-only, no Bold): Termales 390k–490k, coffee farm 290k–390k, Cocora 350k–490k. Waiting for Jonathan OK to merge.
- #61 Tour list for the WhatsApp bot (/tours.json).
- #58 Super Tayrona: new photos, unique main image.
- #50, #49 easyticket (one-page site, Duffel integration). Separate project, check before touching.
- #33 FAQ: how to pay (card +5% fee, Bit, bank transfer). Old, needs a decision.

## Next step
- Jonathan to decide on the open PRs above (merge, update or close).

## Known issues
- README is outdated: says Vercel/Netlify hosting and WhatsApp-only booking. Real host is Railway, payments via BOLD.
- `netlify.toml` is a leftover from the old Netlify site.
- (fixed 2026-12-11) `.gitignore` now also covers `.env.*`.
- Amazon tour cancellation policy still TBD ("בתיאום מראש").
- Threads have no Railway access; Jonathan must click any Railway setting himself.

## Recent decisions (and why)
- 2026-12-19: Cancellation policy is 24 hours for every tour, including multi-day/request-only (Jonathan). Request-only wording = "הצעת מחיר". Christmas-lights photos not used (seasonal).
- 2026-12-17: Category "עד 3 שעות ממדג'ין" renamed "מסביב למדג'ין" (EN "Around Medellín", ES "Alrededor de Medellín"), slug `antioquia` kept (Jonathan).
- 2026-12-17: Río Claro tour: price range raised by 100k from Jonathan's 1.9M–2.9M (his words "תעלה ב100 אלף"); price goes down as the group grows (shown in notes + FAQ).
- 2026-12-17: Jardín is no longer its own destination; it sits in the "עד 3 שעות ממדג'ין" category (Jonathan). Guatapé stays separate.
- 2026-12-17: Price raise; 5+ people now one price on most Medellín private tours. Every price rounded to the NEAREST X9,000 (Jonathan), paragliding 230k stays.
- 2026-12-17: SEO audit (report in project): tech base strong (PageSpeed 99/SEO 100); main lever = longer guides + new guides (plan: Comuna 13, Tayrona, after-army, Salento, Santa Marta...). One new guide per week.
- 2026-12-24: guides tayrona-park-guide (#66) and colombia-after-army (#67) published after Jonathan's OK. Remaining guide PRs #68–78 wait for his weekly OK.
- 2026-12-14: Camping tour: prices rounded down to end in 9,000; request-only; includes tent, mattress, day-1 lunch, English guide; goes on in rain; bus ~1h with guide, meeting point by customer location; horses on request; no link to Paseo al Rio (Jonathan).
- 2026-12-13: Coffee Region tours: private SUV max 4 (new `maxPeople` field), pickup Salento only, flexible times; Cocora includes guided walk + meal, horses extra; coffee farm no lunch, 30 min walk to waterfall; Termales entrance included.
- 2026-12-11: Added CLAUDE.md + this file to cut token use in future sessions.
- 2026-12-06: Bahía Concha removed from Santa Marta tours; new supplier prices.
- 2026-12-05: Copy made Colombia-wide, not only Medellín (the business covers all of Colombia).
- 2026-12-04: Duplicate Railway services deleted; only `medejoni-site` serves medejoni.com.
- 2026-11-16: Ask Jonathan everything before building (he prefers settling details first).

## Ideas / later
- (add side ideas here instead of doing them mid-task)
