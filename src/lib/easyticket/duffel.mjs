// easyticket <-> Duffel (https://duffel.com/docs/api/v2).
// Real temporary reservations only: every booking is a Duffel "hold" order (pay later) with a real airline
// booking reference (PNR). We never pay for it, and it is cancelled before payment is due (see sweeper.mjs).
//
// Environment variables:
//   DUFFEL_ACCESS_TOKEN   required. Test mode tokens start with duffel_test_ (Duffel dashboard → Developers → Access tokens).
//   EASYTICKET_HOLD_HOURS optional, how long a reservation stays alive before we cancel it. Default 24.

const API = 'https://api.duffel.com';

export const duffelOn = () => Boolean(process.env.DUFFEL_ACCESS_TOKEN);
export const duffelTestMode = () => (process.env.DUFFEL_ACCESS_TOKEN || '').startsWith('duffel_test_');
export const holdHours = () => {
  const h = Number(process.env.EASYTICKET_HOLD_HOURS);
  return h > 0 && h <= 72 ? h : 24;
};

export class DuffelError extends Error {
  constructor(status, errors) {
    super(`Duffel ${status}: ${(errors || []).map((e) => `${e.code || e.type}: ${e.message}`).join('; ') || 'no details'}`);
    this.status = status;
    this.errors = errors || [];
  }
}

/** One call to the Duffel API. Bodies go in and come out wrapped in { data }. */
export async function duffel(path, { method = 'GET', body, timeout = 30_000 } = {}) {
  if (!duffelOn()) throw new Error('DUFFEL_ACCESS_TOKEN is not set');
  const res = await fetch(API + path, {
    method,
    headers: {
      Authorization: `Bearer ${process.env.DUFFEL_ACCESS_TOKEN}`,
      'Duffel-Version': 'v2',
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: body ? JSON.stringify({ data: body }) : undefined,
    signal: AbortSignal.timeout(timeout),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new DuffelError(res.status, json.errors);
  return json.data;
}

/** Airport / city suggestions for the "from" and "to" fields. */
export async function suggestPlaces(query) {
  const q = String(query || '').trim().slice(0, 50);
  if (q.length < 2) return [];
  const data = await duffel(`/places/suggestions?query=${encodeURIComponent(q)}`, { timeout: 8000 });
  return (data || [])
    .filter((p) => p.iata_code)
    .slice(0, 8)
    .map((p) => ({ type: p.type, code: p.iata_code, name: p.name, city: p.city_name || p.city?.name || null, country: p.iata_country_code || null }));
}

/** An offer we can use: it can be held without paying now, and it needs no passport details. */
export const isHoldable = (offer) =>
  offer?.payment_requirements?.requires_instant_payment === false && !offer.passenger_identity_documents_required;

/** Holdable offers for a one-way trip, cheapest first. Passenger ids come from the offer request. */
export async function searchHoldableOffers({ origin, destination, date, adults = 1, maxConnections = 1 }) {
  const data = await duffel('/air/offer_requests?return_offers=true&supplier_timeout=20000', {
    method: 'POST',
    timeout: 45_000,
    body: {
      slices: [{ origin, destination, departure_date: date }],
      passengers: Array.from({ length: adults }, () => ({ type: 'adult' })),
      cabin_class: 'economy',
      max_connections: maxConnections,
    },
  });
  const offers = (data.offers || []).filter(isHoldable).sort((a, b) => Number(a.total_amount) - Number(b.total_amount));
  return { offerRequestId: data.id, offers };
}

/** The flight details we show the customer and keep with the booking. */
export function summarizeOffer(offer) {
  const segments = offer.slices.flatMap((s) => s.segments);
  return {
    offerId: offer.id,
    airline: offer.owner?.name,
    price: `${offer.total_amount} ${offer.total_currency}`,
    flights: segments.map((s) => ({
      flight: `${s.marketing_carrier?.iata_code || ''}${s.marketing_carrier_flight_number || ''}`,
      airline: s.marketing_carrier?.name || offer.owner?.name || null,
      from: s.origin?.iata_code,
      fromCity: s.origin?.city_name || s.origin?.name || null,
      fromCountry: s.origin?.iata_country_code || null,
      fromTerminal: s.origin_terminal || null,
      to: s.destination?.iata_code,
      toCity: s.destination?.city_name || s.destination?.name || null,
      toCountry: s.destination?.iata_country_code || null,
      toTerminal: s.destination_terminal || null,
      departs: s.departing_at, // local time at the airport, no zone
      arrives: s.arriving_at,
      duration: s.duration || null, // ISO 8601, e.g. PT3H5M
      aircraft: s.aircraft?.name || null,
      cabin: s.passengers?.[0]?.cabin_class_marketing_name || 'Economy',
    })),
    paymentRequiredBy: offer.payment_requirements?.payment_required_by || null,
  };
}

/** The site asks for one "full name" field: last word is the family name, the rest the given names. */
export function splitFullName(fullName) {
  const words = String(fullName || '').trim().replace(/\s+/g, ' ').split(' ').filter(Boolean);
  if (words.length < 2) return { givenName: words[0] || '', familyName: '' };
  return { givenName: words.slice(0, -1).join(' '), familyName: words.at(-1) };
}

/** Accepts { fullName } or { givenName, familyName } and returns the second form. */
export const normalizePassenger = (p) => (p && p.fullName && !p.givenName ? { ...p, ...splitFullName(p.fullName) } : p);

/** Customer details -> a Duffel passenger. Names exactly as in the passport (Latin letters). */
export function toDuffelPassenger(p, id) {
  const gender = p.gender === 'f' ? 'f' : 'm';
  return {
    id,
    title: gender === 'f' ? 'ms' : 'mr',
    gender,
    given_name: p.givenName.trim(),
    family_name: p.familyName.trim(),
    born_on: p.bornOn, // YYYY-MM-DD
    email: p.email.trim(),
    phone_number: p.phone.replace(/[\s()-]/g, ''), // +972...
  };
}

/** Checks the customer details before we spend a Duffel call on them. Returns a Hebrew error or null. */
export function passengerProblem(p) {
  if (!p) return 'חסרים פרטי נוסע';
  p = normalizePassenger(p);
  if (!/^[A-Za-z][A-Za-z' -]{0,49}$/.test(p.givenName || '') || !/^[A-Za-z][A-Za-z' -]{0,49}$/.test(p.familyName || ''))
    return 'שם מלא באנגלית (שם פרטי ושם משפחה), בדיוק כמו בדרכון';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(p.bornOn || '') || Number.isNaN(Date.parse(p.bornOn)) || new Date(p.bornOn) > new Date())
    return 'תאריך לידה לא תקין';
  if (!['m', 'f'].includes(p.gender)) return 'יש לבחור מגדר כפי שמופיע בדרכון';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email || '')) return 'כתובת אימייל לא תקינה';
  if (!/^\+[1-9]\d{7,14}$/.test(String(p.phone || '').replace(/[\s()-]/g, ''))) return 'טלפון בפורמט בינלאומי, למשל +972501234567';
  return null;
}

/** Creates the real hold order for one offer. Re-reads the offer first: offers expire and prices move. */
export async function createHoldOrder(offerId, passengers, metadata = {}) {
  const offer = await duffel(`/air/offers/${encodeURIComponent(offerId)}`);
  if (!isHoldable(offer)) throw new Error('offer can no longer be held');
  const order = await duffel('/air/orders', {
    method: 'POST',
    timeout: 60_000,
    body: {
      type: 'hold',
      selected_offers: [offer.id],
      passengers: offer.passengers.map((op, i) => toDuffelPassenger(normalizePassenger(passengers[i]), op.id)),
      metadata, // up to 50 string pairs, shows in the Duffel dashboard
    },
  });
  return {
    orderId: order.id,
    bookingReference: order.booking_reference,
    airline: order.owner?.name,
    paymentRequiredBy: order.payment_status?.payment_required_by || null,
    offer: summarizeOffer(offer),
  };
}

/** Same flight = same flight numbers at the same times (offer ids change on every search). */
const flightKey = (offer) => offer.slices.flatMap((sl) => sl.segments).map((sg) => `${sg.marketing_carrier?.iata_code}${sg.marketing_carrier_flight_number}@${sg.departing_at}`).join('|');

/**
 * Books the flight the customer picked. Call this only after the customer's payment succeeded.
 * Offers expire after about 30 minutes, so if the picked offer is gone we search again and book the
 * same flight from the fresh results. We never switch the customer to a different flight on our own.
 */
export async function bookChosenOffer({ offerId, origin, destination, date, passengers, metadata }) {
  const errors = [];
  let wanted = null;
  try {
    wanted = await duffel(`/air/offers/${encodeURIComponent(offerId)}`);
    return { ok: true, ...(await createHoldOrder(offerId, passengers, metadata)) };
  } catch (e) {
    errors.push(e.message);
    console.error('easyticket: picked offer failed, searching again:', offerId, e.message);
    if (e instanceof DuffelError && e.errors.some((x) => String(x.source?.field || x.source?.pointer || '').includes('passengers')))
      return { ok: false, reason: 'passenger_details', errors }; // another search won't fix bad details
  }
  const { offers } = await searchHoldableOffers({ origin, destination, date, adults: passengers.length });
  const key = wanted && flightKey(wanted);
  const same = key && offers.find((o) => flightKey(o) === key);
  if (!same) return { ok: false, reason: 'flight_unavailable', errors };
  try {
    return { ok: true, ...(await createHoldOrder(same.id, passengers, metadata)) };
  } catch (e) {
    errors.push(e.message);
    return { ok: false, reason: 'hold_failed', errors };
  }
}

/** Cancels a hold order (free while unpaid). Returns true when it is cancelled or was already gone. */
export async function cancelHoldOrder(orderId) {
  try {
    const c = await duffel('/air/order_cancellations', { method: 'POST', body: { order_id: orderId } });
    await duffel(`/air/order_cancellations/${c.id}/actions/confirm`, { method: 'POST' });
    return true;
  } catch (e) {
    // Already cancelled or expired by the airline: nothing left to do.
    if (e instanceof DuffelError && e.errors.some((x) => /already_cancelled|order_not_cancellable|expired/.test(x.code || ''))) {
      const order = await duffel(`/air/orders/${encodeURIComponent(orderId)}`).catch(() => null);
      if (!order || order.cancelled_at) return true;
    }
    throw e;
  }
}
