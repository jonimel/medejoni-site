// easyticket bookings in Supabase (table from supabase/easyticket.sql), through its REST API.
// Uses the same SUPABASE_URL / SUPABASE_SERVICE_KEY as the rest of the site.

export const storeOn = () => Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_KEY);

async function rest(path, { method = 'GET', body, prefer } = {}) {
  const key = process.env.SUPABASE_SERVICE_KEY;
  const res = await fetch(`${process.env.SUPABASE_URL.replace(/\/$/, '')}/rest/v1/${path}`, {
    method,
    headers: {
      apikey: key,
      ...(key.startsWith('eyJ') ? { Authorization: `Bearer ${key}` } : {}),
      'Content-Type': 'application/json',
      ...(prefer ? { Prefer: prefer } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(10_000),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Supabase ${res.status}: ${text.slice(0, 300)}`);
  return text ? JSON.parse(text) : null;
}

export async function saveBooking(row) {
  const [saved] = await rest('easyticket_bookings', { method: 'POST', body: row, prefer: 'return=representation' });
  return saved;
}

/** Reservations whose time is up and are still alive. */
export const dueBookings = (now = new Date()) =>
  rest(`easyticket_bookings?status=eq.held&cancel_at=lte.${encodeURIComponent(now.toISOString())}&order=cancel_at.asc&limit=50`);

export const updateBooking = (id, fields) =>
  rest(`easyticket_bookings?id=eq.${encodeURIComponent(id)}`, { method: 'PATCH', body: fields, prefer: 'return=minimal' });
