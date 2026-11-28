// Cancels every reservation whose time is up. server.mjs runs it every few minutes.
// The row in Supabase is the source of truth: the server can restart at any time and nothing is lost.
import { cancelHoldOrder, duffelOn } from './duffel.mjs';
import { dueBookings, storeOn, updateBooking } from './store.mjs';

const MAX_ATTEMPTS = 5;
let running = false;

export async function cancelDueBookings({ cancel = cancelHoldOrder, due = dueBookings, update = updateBooking } = {}) {
  if (running) return { skipped: true };
  running = true;
  const result = { cancelled: 0, failed: 0 };
  try {
    for (const b of await due()) {
      try {
        await cancel(b.duffel_order_id);
        await update(b.id, { status: 'cancelled', cancelled_at: new Date().toISOString(), last_error: null });
        result.cancelled++;
        console.log('easyticket: cancelled', b.booking_reference, b.duffel_order_id);
      } catch (e) {
        const attempts = (b.cancel_attempts || 0) + 1;
        await update(b.id, { cancel_attempts: attempts, last_error: e.message.slice(0, 500), ...(attempts >= MAX_ATTEMPTS ? { status: 'cancel_failed' } : {}) }).catch(() => {});
        result.failed++;
        console.error(`easyticket: cancel failed (${attempts}/${MAX_ATTEMPTS})`, b.booking_reference, e.message);
      }
    }
  } finally {
    running = false;
  }
  return result;
}

export function startSweeper(everyMs = 5 * 60_000) {
  if (!duffelOn() || !storeOn()) {
    console.log('easyticket auto-cancel: OFF (needs DUFFEL_ACCESS_TOKEN and SUPABASE_URL / SUPABASE_SERVICE_KEY)');
    return null;
  }
  console.log(`easyticket auto-cancel: ON (checks every ${everyMs / 60_000} min)`);
  const tick = () => cancelDueBookings().catch((e) => console.error('easyticket sweeper:', e.message));
  setTimeout(tick, 10_000).unref();
  return setInterval(tick, everyMs).unref();
}
