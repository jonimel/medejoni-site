// Machine-readable tour list for the WhatsApp bot (no prices: the bot never quotes them).
// Built from src/data/tours.ts, so every tour on the site shows up here automatically.
import type { APIRoute } from 'astro';
import { tours } from '../data/tours';

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify(
      tours.map((t) => ({
        slug: t.slug,
        title: t.title,
        kind: t.kind,
        destination: t.destination,
        place: t.place,
        short: t.short,
        url: `https://medejoni.com/tours/${t.slug}/`,
      })),
      null,
      1,
    ),
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } },
  );
