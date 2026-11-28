// node --test src/lib/easyticket/   (no network: Duffel and Supabase are faked)
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';

process.env.DUFFEL_ACCESS_TOKEN = 'duffel_test_fake';
process.env.SUPABASE_URL = 'https://fake.supabase.co';
process.env.SUPABASE_SERVICE_KEY = 'sb_secret_fake';

const { isHoldable, splitFullName, passengerProblem, bookChosenOffer, toDuffelPassenger } = await import('./duffel.mjs');
const { fulfillPaidBooking, cancelAtFor, routeProblem, searchFlights } = await import('./index.mjs');
const { cancelDueBookings } = await import('./sweeper.mjs');

const inDays = (n) => new Date(Date.now() + n * 86_400_000).toISOString().slice(0, 10);
const seg = (n, at) => ({ marketing_carrier: { iata_code: 'ZZ' }, marketing_carrier_flight_number: n, origin: { iata_code: 'LIM' }, destination: { iata_code: 'BOG' }, departing_at: at, arriving_at: at });
const offer = (id, amount, { instant = false, docs = false, flight = '100', at = '2027-01-10T08:00:00' } = {}) => ({
  id, total_amount: amount, total_currency: 'USD', owner: { name: 'Duffel Airways' },
  payment_requirements: { requires_instant_payment: instant, payment_required_by: '2027-01-01T12:00:00Z' },
  passenger_identity_documents_required: docs,
  passengers: [{ id: 'pas_1' }],
  slices: [{ segments: [seg(flight, at)] }],
});
const passenger = { fullName: 'Israel Israeli', bornOn: '1995-05-05', gender: 'm', email: 'traveller@example.com', phone: '+972 50-123-4567' };

let calls, routes;
beforeEach(() => {
  calls = [];
  routes = {};
  globalThis.fetch = async (url, opts = {}) => {
    const path = url.replace(/^https:\/\/[^/]+/, '');
    const body = opts.body ? JSON.parse(opts.body) : undefined;
    calls.push({ method: opts.method || 'GET', path, body });
    const key = Object.keys(routes).find((k) => `${opts.method || "GET"} ${path.split("?")[0]}` === k);
    const [status, data] = key ? routes[key](body) : [404, { errors: [{ code: 'not_found', message: 'x' }] }];
    return new Response(JSON.stringify(data), { status });
  };
});

test('only offers that can be held without paying and without passport details', () => {
  assert.equal(isHoldable(offer('a', '10')), true);
  assert.equal(isHoldable(offer('a', '10', { instant: true })), false);
  assert.equal(isHoldable(offer('a', '10', { docs: true })), false);
});

test('full name splits into given and family names', () => {
  assert.deepEqual(splitFullName('  Israel  Moshe Israeli '), { givenName: 'Israel Moshe', familyName: 'Israeli' });
  assert.equal(passengerProblem({ ...passenger, fullName: 'Israel' }) !== null, true);
  assert.equal(passengerProblem({ ...passenger, fullName: 'ישראל ישראלי' }) !== null, true);
  assert.equal(passengerProblem(passenger), null);
  const p = toDuffelPassenger({ ...splitFullName('Dana Levi'), bornOn: '1990-01-01', gender: 'f', email: 'd@example.com', phone: '+972 50 000 0000' }, 'pas_1');
  assert.deepEqual([p.title, p.gender, p.phone_number], ['ms', 'f', '+972500000000']);
});

test('route checks', () => {
  assert.equal(routeProblem({ origin: 'LIM', destination: 'BOG', date: inDays(10) }), null);
  assert.ok(routeProblem({ origin: 'LIM', destination: 'LIM', date: inDays(10) }));
  assert.ok(routeProblem({ origin: 'lim', destination: 'BOG', date: inDays(10) }));
  assert.ok(routeProblem({ origin: 'LIM', destination: 'BOG', date: inDays(0) }));
});

test('search returns holdable offers, cheapest first', async () => {
  routes['POST /air/offer_requests'] = () => [201, { data: { id: 'orq_1', offers: [offer('b', '200'), offer('c', '50', { instant: true }), offer('a', '100')] } }];
  const out = await searchFlights({ origin: 'LIM', destination: 'BOG', date: inDays(10) });
  assert.deepEqual(out.offers.map((o) => o.offerId), ['a', 'b']);
  assert.equal(calls[0].body.data.passengers.length, 1);
});

test('cancel time: configured hours, but before the airline deadline', () => {
  const now = Date.parse('2027-01-01T00:00:00Z');
  assert.equal(cancelAtFor(null, now), '2027-01-02T00:00:00.000Z'); // default 24h
  assert.equal(cancelAtFor('2027-01-01T10:00:00Z', now), '2027-01-01T09:00:00.000Z'); // 1h before deadline
  process.env.EASYTICKET_HOLD_HOURS = '48';
  assert.equal(cancelAtFor(null, now), '2027-01-03T00:00:00.000Z');
  delete process.env.EASYTICKET_HOLD_HOURS;
});

test('paid booking: holds the picked offer and saves it', async () => {
  routes['GET /air/offers/a'] = () => [200, { data: offer('a', '100') }];
  routes['POST /air/orders'] = (b) => {
    assert.equal(b.data.type, 'hold');
    assert.equal(b.data.passengers[0].family_name, 'Israeli');
    return [201, { data: { id: 'ord_1', booking_reference: 'ABC123', owner: { name: 'Duffel Airways' }, payment_status: { payment_required_by: '2099-01-01T00:00:00Z' } } }];
  };
  routes['POST /rest/v1/easyticket_bookings'] = (b) => [201, [{ id: 'row1', ...b }]];
  const out = await fulfillPaidBooking({ offerId: 'a', origin: 'LIM', destination: 'BOG', date: inDays(10), passengers: [passenger], paymentReference: 'ET-1' });
  assert.equal(out.ok, true);
  assert.equal(out.bookingReference, 'ABC123');
  const saved = calls.find((c) => c.path.startsWith('/rest/v1/')).body;
  assert.equal(saved.duffel_order_id, 'ord_1');
  assert.equal(saved.payment_reference, 'ET-1');
  assert.equal(Buffer.from(out.pdf.slice(0, 5)).toString(), '%PDF-');
});

test('picked offer expired: books the same flight from a new search, never a different one', async () => {
  routes['GET /air/offers/a'] = () => [200, { data: offer('a', '100', { flight: '100' }) }];
  routes['POST /air/orders'] = (b) => b.data.selected_offers[0] === 'a'
    ? [422, { errors: [{ code: 'offer_no_longer_available', message: 'expired' }] }]
    : [201, { data: { id: 'ord_2', booking_reference: 'XYZ789', payment_status: {} } }];
  routes['GET /air/offers/a2'] = () => [200, { data: offer('a2', '110', { flight: '100' }) }];
  routes['POST /air/offer_requests'] = () => [201, { data: { offers: [offer('cheaper', '20', { flight: '999' }), offer('a2', '110', { flight: '100' })] } }];
  const out = await bookChosenOffer({ offerId: 'a', origin: 'LIM', destination: 'BOG', date: inDays(10), passengers: [passenger] });
  assert.equal(out.ok, true);
  assert.equal(out.bookingReference, 'XYZ789');
  assert.ok(!calls.some((c) => c.body?.data?.selected_offers?.[0] === 'cheaper'));
});

test('if saving fails, the reservation is cancelled right away', async () => {
  routes['GET /air/offers/a'] = () => [200, { data: offer('a', '100') }];
  routes['POST /air/orders'] = () => [201, { data: { id: 'ord_3', booking_reference: 'QQQ111', payment_status: {} } }];
  routes['POST /rest/v1/easyticket_bookings'] = () => [500, { message: 'down' }];
  routes['POST /air/order_cancellations/oca_1/actions/confirm'] = () => [200, { data: {} }];
  routes['POST /air/order_cancellations'] = () => [201, { data: { id: 'oca_1' } }];
  const out = await fulfillPaidBooking({ offerId: 'a', origin: 'LIM', destination: 'BOG', date: inDays(10), passengers: [passenger] });
  assert.equal(out.ok, false);
  assert.ok(calls.some((c) => c.path === '/air/order_cancellations/oca_1/actions/confirm'));
});

test('sweeper cancels due reservations and counts failures', async () => {
  const updates = [];
  const res = await cancelDueBookings({
    due: async () => [{ id: 1, duffel_order_id: 'ord_ok' }, { id: 2, duffel_order_id: 'ord_bad', cancel_attempts: 4 }],
    cancel: async (id) => { if (id === 'ord_bad') throw new Error('nope'); },
    update: async (id, f) => updates.push([id, f]),
  });
  assert.deepEqual(res, { cancelled: 1, failed: 1 });
  assert.equal(updates[0][1].status, 'cancelled');
  assert.equal(updates[1][1].status, 'cancel_failed'); // 5th failed try
});

test('reservation PDF is built', async () => {
  const { reservationPdf } = await import('./pdf.mjs');
  const { PDFDocument } = await import('pdf-lib');
  const bytes = await reservationPdf({ bookingReference: 'ABC123', airline: 'Duffel Airways', cancelAt: '2027-01-01T00:00:00Z',
    passengers: [{ givenName: 'Dana', familyName: 'Levi', gender: 'f' }],
    flights: [{ flight: 'ZZ1', from: 'BOG', to: 'LIM', departs: '2027-01-10T05:00:00', arrives: '2027-01-10T08:05:00', duration: 'PT3H5M' }] });
  assert.equal((await PDFDocument.load(bytes)).getPageCount(), 1);
});
