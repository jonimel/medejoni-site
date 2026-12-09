// The reservation PDF the customer receives after booking.
// It shows only true facts: a real airline booking reference (PNR), the flights, the names,
// Status: RESERVED, and the real time the reservation is cancelled. It has no ticket number
// and never says "paid" or "e-ticket", because a hold reservation has neither.
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';

const MONTHS = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];
const DAYS = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];

// Duffel gives airport-local times without a zone ("2027-01-10T08:35:00"): read the parts as written.
const parts = (s) => {
  const [d, t = '00:00'] = String(s).split('T');
  const [y, m, day] = d.split('-').map(Number);
  return { y, m, day, time: t.slice(0, 5), dow: DAYS[new Date(Date.UTC(y, m - 1, day)).getUTCDay()] };
};
const longDate = (s) => { const p = parts(s); return `${String(p.day).padStart(2, '0')} ${MONTHS[p.m - 1]} ${p.y}`; };
const duration = (iso) => {
  const m = /^P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?/.exec(iso || '');
  if (!m) return 'Not Available';
  const h = Number(m[1] || 0) * 24 + Number(m[2] || 0);
  return `${h ? `${h}hr(s) ` : ''}${Number(m[3] || 0)}min(s)`.trim();
};
/** "Israel Moshe Israeli" -> "ISRAELI/ISRAEL MOSHE MR." (gender m/f). */
export const pnrName = (givenName, familyName, gender) => `${familyName}/${givenName} ${gender === 'f' ? 'MS.' : 'MR.'}`.toUpperCase();

/** UTC instant -> "29 NOV 2026 14:00 UTC". */
const utcStamp = (iso) => {
  const d = new Date(iso);
  return `${String(d.getUTCDate()).padStart(2, '0')} ${MONTHS[d.getUTCMonth()].slice(0, 3)} ${d.getUTCFullYear()} ${d.toISOString().slice(11, 16)} UTC`;
};

/**
 * booking: { bookingReference, airline, cancelAt (ISO), test (bool),
 *            passengers: [{ givenName, familyName, gender }], flights: summarizeOffer(...).flights }
 * Returns the PDF as a Uint8Array.
 */
export async function reservationPdf(booking) {
  const doc = await PDFDocument.create();
  doc.setTitle(`Reservation ${booking.bookingReference}`);
  doc.setProducer('easyticket');
  const page = doc.addPage([595, 842]); // A4
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const ink = rgb(0.1, 0.1, 0.12);
  const grey = rgb(0.42, 0.42, 0.46);
  const line = rgb(0.82, 0.82, 0.85);
  const accent = rgb(0.12, 0.35, 0.62);
  const L = 40, R = 555;
  let y = 800;
  const text = (s, x, yy, { size = 9, f = font, color = ink } = {}) => page.drawText(String(s ?? ''), { x, y: yy, size, font: f, color });
  const rule = (yy) => page.drawLine({ start: { x: L, y: yy }, end: { x: R, y: yy }, thickness: 0.7, color: line });

  const first = booking.flights[0];
  const last = booking.flights.at(-1);

  if (booking.test) {
    page.drawRectangle({ x: L, y: y - 6, width: R - L, height: 20, color: rgb(1, 0.93, 0.8) });
    text('TEST MODE - NOT A REAL RESERVATION', L + 8, y, { size: 10, f: bold, color: rgb(0.7, 0.35, 0) });
    y -= 30;
  }

  // Header: date and trip, like an agency itinerary.
  text(longDate(first.departs), L, y, { size: 11, f: bold, color: grey });
  text(`TRIP TO ${String(last.toCity || last.to).toUpperCase()}`, L + 150, y, { size: 16, f: bold });
  y -= 30;
  text('PREPARED FOR', L, y, { size: 8, f: bold, color: grey });
  y -= 14;
  for (const p of booking.passengers) { text(pnrName(p.givenName, p.familyName, p.gender), L, y, { size: 11, f: bold }); y -= 14; }
  y -= 6;
  text('RESERVATION CODE:', L, y, { size: 10, f: bold, color: grey });
  text(booking.bookingReference, L + 112, y, { size: 12, f: bold, color: accent });
  y -= 14;
  text('AIRLINE RESERVATION CODE:', L, y, { size: 10, f: bold, color: grey });
  text(booking.bookingReference, L + 160, y, { size: 12, f: bold, color: accent });
  y -= 22;
  rule(y);
  y -= 22;

  for (const s of booking.flights) {
    const dep = parts(s.departs), arr = parts(s.arrives);
    text(`DEPARTURE: ${dep.dow} ${String(dep.day).padStart(2, '0')} ${MONTHS[dep.m - 1]}`, L, y, { size: 11, f: bold });
    text('Please verify flight prior to departure', 360, y, { size: 8, color: grey });
    y -= 26;
    const top = y;
    // Left column: airline and flight.
    text(String(s.airline || booking.airline || '').toUpperCase(), L, y, { size: 11, f: bold });
    text(s.flight, L, y - 14, { size: 11, f: bold, color: accent });
    text('Duration:', L, y - 34, { size: 8, color: grey }); text(duration(s.duration), L, y - 45);
    text('Cabin:', L, y - 63, { size: 8, color: grey }); text(s.cabin || 'Economy', L, y - 74);
    text('Status:', L, y - 92, { size: 8, color: grey }); text('RESERVED', L, y - 103, { f: bold, color: accent });
    // Middle: from / to.
    const col = (x, code, city, country, label, time, terminal) => {
      text(code, x, top, { size: 16, f: bold });
      text(`${String(city || '').toUpperCase()}${country ? `, ${country}` : ''}`, x, top - 14, { size: 8, color: grey });
      text(label, x, top - 40, { size: 8, color: grey });
      text(time, x, top - 54, { size: 14, f: bold });
      text('Terminal:', x, top - 74, { size: 8, color: grey });
      text(terminal || 'Not Available', x, top - 85);
    };
    col(170, s.from, s.fromCity, s.fromCountry, 'Departing At:', dep.time, s.fromTerminal);
    col(290, s.to, s.toCity, s.toCountry, 'Arriving At:', `${arr.time}${arr.day !== dep.day ? ` (${String(arr.day).padStart(2, '0')} ${MONTHS[arr.m - 1].slice(0, 3)})` : ''}`, s.toTerminal);
    // Right: aircraft.
    text('Aircraft:', 430, top, { size: 8, color: grey }); text(String(s.aircraft || 'Not Available').toUpperCase(), 430, top - 11);
    text('Distance (in miles):', 430, top - 34, { size: 8, color: grey }); text('Not Available', 430, top - 45);
    y = top - 122;
    rule(y + 8);
    y -= 10;
  }

  // Passengers.
  text('Passenger Name:', L, y, { size: 8, f: bold, color: grey });
  text('Seats:', 290, y, { size: 8, f: bold, color: grey });
  y -= 14;
  for (const p of booking.passengers) {
    text(pnrName(p.givenName, p.familyName, p.gender), L, y, { size: 10, f: bold });
    text('Check-In Required', 290, y);
    y -= 14;
  }
  y -= 10;
  rule(y);
  y -= 20;

  // Validity and notes: all true statements.
  text('VALID UNTIL:', L, y, { size: 10, f: bold });
  text(utcStamp(booking.cancelAt), L + 80, y, { size: 10, f: bold, color: accent });
  y -= 14;
  text('This is a flight reservation (booking on hold), not a paid ticket. It is cancelled automatically at the time above.', L, y, { size: 8, color: grey });
  y -= 22;
  const notes = [
    'NOTES',
    `YOU CAN VERIFY THIS RESERVATION ON THE ${String(booking.airline || 'AIRLINE').toUpperCase()} WEBSITE WITH THE RESERVATION CODE AND LAST NAME`,
    'PLEASE VERIFY THE TRAVEL DETAILS ABOVE',
    '*YOUR PASSPORT MUST BE VALID AT LEAST 6 MONTHS BEFORE DEPARTURE',
    'VISA AND/OR VACCINATION MAY BE REQUIRED',
  ];
  notes.forEach((n, i) => { text(n, L, y, { size: 8, f: i === 0 ? bold : font }); y -= 12; });

  return doc.save();
}
