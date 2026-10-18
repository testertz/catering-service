/*
# Create quote_requests table (single-tenant, no auth)

1. New Tables
- `quote_requests`
- `id` (uuid, primary key, default gen_random_uuid())
- `name` (text, not null) - client name
- `email` (text, not null) - client email
- `phone` (text, not null) - client phone
- `event_type` (text, not null) - corporate / wedding / birthday / private party / other
- `event_date` (date, not null) - requested event date
- `guests` (integer, not null) - number of guests
- `requests` (text, nullable) - special requests / notes
- `status` (text, default 'new') - internal tracking
- `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `quote_requests`.
- Allow anon + authenticated INSERT (public booking form, no sign-in).
- Allow anon + authenticated SELECT of their own... not applicable: single-tenant.
- SELECT/UPDATE/DELETE intentionally restricted to service role only (no policies granted to anon for those verbs), so the public can only create requests, never read or modify others'.

3. Notes
- No auth in this app, so policies are scoped TO anon, authenticated for insert.
- Status column reserved for back-office follow-up via the service role / dashboard.
*/

CREATE TABLE IF NOT EXISTS public.quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  event_type text NOT NULL,
  event_date date NOT NULL,
  guests integer NOT NULL,
  requests text,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.quote_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_quote_requests" ON public.quote_requests;
CREATE POLICY "anon_insert_quote_requests"
ON public.quote_requests FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(name) BETWEEN 2 AND 120
  AND char_length(email) <= 200
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND char_length(phone) BETWEEN 7 AND 30
  AND char_length(event_type) BETWEEN 2 AND 60
  AND event_date >= '2020-01-01'::date
  AND guests BETWEEN 1 AND 5000
);
