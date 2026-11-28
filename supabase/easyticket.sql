-- easyticket: one row per real temporary reservation (Duffel hold order).
-- Run once in Supabase → SQL Editor. The server writes here with SUPABASE_SERVICE_KEY only (no public access).
create table if not exists public.easyticket_bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  status text not null default 'held' check (status in ('held', 'cancelled', 'cancel_failed')),
  duffel_order_id text not null unique,
  booking_reference text not null,
  airline text,
  cancel_at timestamptz not null,          -- when we cancel it (EASYTICKET_HOLD_HOURS after booking)
  payment_required_by timestamptz,         -- the airline's own deadline; we always cancel before it
  cancelled_at timestamptz,
  cancel_attempts int not null default 0,
  last_error text,
  payment_reference text,                  -- the Bold payment this reservation was made for
  contact text not null,                   -- customer's address for the confirmation
  details jsonb not null default '{}'::jsonb -- route, flights, passenger names
);
create index if not exists easyticket_bookings_due on public.easyticket_bookings (cancel_at) where status = 'held';
alter table public.easyticket_bookings enable row level security; -- no policies: only the service key can read/write
