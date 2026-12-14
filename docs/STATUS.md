# Status (updated 2026-12-14)

## Current state
- Site is live at https://medejoni.com, auto-deploying from `main` on Railway.
- Hebrew main site + /en/ + /es/ translations. Tours: Medellín day trips, Santa Marta/Tayrona, Amazon (request-only).
- Forms email leads via Resend; referral tracking via Supabase; BOLD deposit links for fixed-price tours.

## Done recently (last commits on main)
- #60 Privacy page: mentions the WhatsApp AI assistant and Meta/Anthropic as providers.
- #59 Santa Marta Tayrona tours: new prices (Cabo 239k, Super 249k, Cinto 229k, Cristal 219k), Bahía Concha removed.
- #56/#57 Tours FAQ pickup answer and destinations subtitle made Colombia-wide (Hebrew + Spanish).

## Open (pull requests not merged)
- Caldas overnight river camping tour (slug caldas-river-overnight-camping), HE/EN/ES, prices 449/399/379k (3/4/5+), request-only (new `requestOnly` field: no Bold), no group limit (counter up to 20), video. Waiting for Jonathan OK; illustration (Canva, labeled "להמחשה") pending his approval + full-size file.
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
- 2026-12-14: Camping tour: prices rounded down to end in 9,000; request-only; includes tent, mattress, day-1 lunch, English guide; goes on in rain; bus ~1h with guide, meeting point by customer location; horses on request; no link to Paseo al Rio (Jonathan).
- 2026-12-13: Coffee Region tours: private SUV max 4 (new `maxPeople` field), pickup Salento only, flexible times; Cocora includes guided walk + meal, horses extra; coffee farm no lunch, 30 min walk to waterfall; Termales entrance included.
- 2026-12-11: Added CLAUDE.md + this file to cut token use in future sessions.
- 2026-12-06: Bahía Concha removed from Santa Marta tours; new supplier prices.
- 2026-12-05: Copy made Colombia-wide, not only Medellín (the business covers all of Colombia).
- 2026-12-04: Duplicate Railway services deleted; only `medejoni-site` serves medejoni.com.
- 2026-11-16: Ask Jonathan everything before building (he prefers settling details first).

## Ideas / later
- (add side ideas here instead of doing them mid-task)
