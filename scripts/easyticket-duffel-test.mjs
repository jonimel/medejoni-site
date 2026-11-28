// End-to-end check against Duffel TEST mode: search -> hold -> cancel. Nothing is paid, nothing is real money.
//   DUFFEL_ACCESS_TOKEN=duffel_test_... node scripts/easyticket-duffel-test.mjs [FROM] [TO] [YYYY-MM-DD]
// Duffel's test airline "Duffel Airways" answers every test search, so any real airports work.
import { writeFileSync } from 'node:fs';
import { reservationPdf } from '../src/lib/easyticket/pdf.mjs';
import { cancelHoldOrder, createHoldOrder, duffel, duffelTestMode, searchHoldableOffers, summarizeOffer } from '../src/lib/easyticket/duffel.mjs';

if (!duffelTestMode()) {
  console.error('Refusing to run: DUFFEL_ACCESS_TOKEN must be a test token (duffel_test_...).');
  process.exit(1);
}
const inDays = (n) => new Date(Date.now() + n * 86_400_000).toISOString().slice(0, 10);
const [origin = 'LIM', destination = 'BOG', date = inDays(30)] = process.argv.slice(2);

console.log(`1) Searching ${origin} -> ${destination} on ${date} ...`);
const { offers } = await searchHoldableOffers({ origin, destination, date });
console.log(`   ${offers.length} offers can be held without paying.`);
if (!offers.length) process.exit(1);
console.log('   Cheapest:', JSON.stringify(summarizeOffer(offers[0])));

console.log('2) Creating hold order ...');
const hold = await createHoldOrder(offers[0].id, [
  { fullName: 'Israel Israeli', bornOn: '1995-05-05', gender: 'm', email: 'test-traveller@example.com', phone: '+972501234567' },
], { source: 'easyticket-test' });
console.log(`   Booking reference (PNR): ${hold.bookingReference}, order ${hold.orderId}, airline must be paid by ${hold.paymentRequiredBy}`);

const order = await duffel(`/air/orders/${hold.orderId}`);
console.log(`   Duffel says: type=${order.type}, awaiting_payment=${order.payment_status?.awaiting_payment}`);

const pdfFile = `reservation-${hold.bookingReference}.pdf`;
writeFileSync(pdfFile, await reservationPdf({
  test: true, bookingReference: hold.bookingReference, airline: hold.airline,
  cancelAt: new Date(Date.now() + 24 * 3600_000).toISOString(),
  passengers: [{ givenName: 'Israel', familyName: 'Israeli', gender: 'm' }], flights: hold.offer.flights,
}));
console.log(`   Customer PDF saved: ${pdfFile}`);

console.log('3) Cancelling ...');
await cancelHoldOrder(hold.orderId);
const after = await duffel(`/air/orders/${hold.orderId}`);
console.log(`   cancelled_at=${after.cancelled_at}`);
console.log(after.cancelled_at ? 'OK: search, hold and cancel all work.' : 'PROBLEM: order is not cancelled.');
process.exit(after.cancelled_at ? 0 : 1);
