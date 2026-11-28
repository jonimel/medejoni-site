// easyticket booking flow. The Bold payment step (not built yet) calls fulfillPaidBooking()
// only after the payment is confirmed, so no reservation is ever made for an unpaid order.
import { bookChosenOffer, cancelHoldOrder, duffelOn, holdHours, normalizePassenger, passengerProblem, searchHoldableOffers, summarizeOffer } from './duffel.mjs';
import { saveBooking, storeOn } from './store.mjs';
import { reservationPdf } from './pdf.mjs';
import { duffelTestMode as isTest } from './duffel.mjs';

export { suggestPlaces, duffelOn, duffelTestMode, holdHours } from './duffel.mjs';
export { startSweeper } from './sweeper.mjs';

const IATA = /^[A-Z]{3}$/;
// Cancel at least this long before the airline's own payment deadline.
const SAFETY_MS = 60 * 60_000;

/** When we cancel: EASYTICKET_HOLD_HOURS from now, but always before the airline's deadline. */
export function cancelAtFor(paymentRequiredBy, now = Date.now()) {
  let at = now + holdHours() * 3600_000;
  const deadline = paymentRequiredBy ? Date.parse(paymentRequiredBy) - SAFETY_MS : NaN;
  if (!Number.isNaN(deadline)) at = Math.min(at, deadline);
  return new Date(Math.max(at, now + 5 * 60_000)).toISOString();
}

/** Checks a request before payment, so the customer fixes mistakes before paying. Returns a Hebrew error or null. */
export function routeProblem({ origin, destination, date }) {
  if (!IATA.test(origin || '') || !IATA.test(destination || '')) return 'יש לבחור שדה תעופה מהרשימה';
  if (origin === destination) return 'מוצא ויעד זהים';
  const d = Date.parse(`${date}T00:00:00Z`);
  const today = Date.parse(new Date().toISOString().slice(0, 10) + 'T00:00:00Z');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date || '') || Number.isNaN(d)) return 'תאריך טיסה לא תקין';
  if (d < today + 86_400_000) return 'תאריך הטיסה צריך להיות לפחות מחר';
  if (d > today + 330 * 86_400_000) return 'אפשר להזמין עד כ-11 חודשים קדימה';
  return null;
}

export function bookingProblem({ origin, destination, date, passengers }) {
  const route = routeProblem({ origin, destination, date });
  if (route) return route;
  if (!Array.isArray(passengers) || passengers.length < 1 || passengers.length > 4) return 'בין נוסע אחד לארבעה';
  for (const p of passengers) {
    const problem = passengerProblem(p);
    if (problem) return problem;
  }
  return null;
}

/** Step 1, before payment: the flights the customer can pick from, cheapest first. */
export async function searchFlights({ origin, destination, date, adults = 1 }) {
  const problem = routeProblem({ origin, destination, date }) || (adults >= 1 && adults <= 4 ? null : 'בין נוסע אחד לארבעה');
  if (problem) return { ok: false, reason: 'invalid', message: problem };
  const { offers } = await searchHoldableOffers({ origin, destination, date, adults });
  return { ok: true, offers: offers.slice(0, 20).map(summarizeOffer) };
}

/**
 * Step 2, after a successful payment: makes the real reservation and saves it for auto-cancel.
 * Returns { ok: true, bookingReference, airline, cancelAt, offer } or { ok: false, reason, ... }.
 */
export async function fulfillPaidBooking({ offerId, origin, destination, date, passengers: raw, paymentReference }) {
  const passengers = (raw || []).map(normalizePassenger);
  if (!duffelOn()) return { ok: false, reason: 'duffel_off' };
  // Without the table we could not cancel it later, so we don't book at all.
  if (!storeOn()) return { ok: false, reason: 'store_off' };
  const problem = bookingProblem({ origin, destination, date, passengers });
  if (problem) return { ok: false, reason: 'invalid', message: problem };
  if (!offerId) return { ok: false, reason: 'invalid', message: 'לא נבחרה טיסה' };

  const result = await bookChosenOffer({
    offerId,
    origin,
    destination,
    date,
    passengers,
    metadata: { source: 'easyticket', ...(paymentReference ? { payment: String(paymentReference).slice(0, 100) } : {}) },
  });
  if (!result.ok) {
    console.error('easyticket: booking failed after payment:', paymentReference, result.reason, JSON.stringify(result.errors || []));
    return result;
  }

  const cancelAt = cancelAtFor(result.paymentRequiredBy);
  try {
    await saveBooking({
      duffel_order_id: result.orderId,
      booking_reference: result.bookingReference,
      airline: result.airline,
      cancel_at: cancelAt,
      payment_required_by: result.paymentRequiredBy,
      payment_reference: paymentReference || null,
      contact: passengers[0].email,
      details: { origin, destination, date, flights: result.offer.flights, price: result.offer.price, names: passengers.map((p) => `${p.givenName} ${p.familyName}`) },
    });
  } catch (e) {
    // Can't track it, so it must not stay alive on its own: cancel now and report the failure.
    console.error('easyticket: could not save booking, cancelling it now:', result.orderId, e.message);
    await cancelHoldOrder(result.orderId).catch((err) => console.error('easyticket: ALSO failed to cancel', result.orderId, err.message));
    return { ok: false, reason: 'store_failed' };
  }
  console.log('easyticket: booked', result.bookingReference, result.orderId, 'cancel at', cancelAt);
  const pdf = await reservationPdf({
    test: isTest(),
    bookingReference: result.bookingReference,
    airline: result.airline,
    cancelAt,
    passengers,
    flights: result.offer.flights,
  });
  return { ok: true, bookingReference: result.bookingReference, airline: result.airline, orderId: result.orderId, cancelAt, offer: result.offer, pdf };
}
