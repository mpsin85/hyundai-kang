/*
# Create consultation_requests table (single-tenant, no auth)

1. New Tables
- `consultation_requests`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) - 방문자 성함
  - `phone` (text, not null) - 연락처
  - `car_model` (text, not null) - 관심 차종
  - `message` (text, nullable) - 문의 내용
  - `status` (text, not null, default 'new') - 처리 상태 (new / done)
  - `created_at` (timestamp) - 신청 일시

2. Security
- Enable RLS on `consultation_requests`.
- Grant INSERT to `anon`, `authenticated` (anyone can submit a request).
- Grant SELECT to `authenticated` only (requests are private to the dealer).

3. Security note
- Anyone (anon) can insert a request. Reading requests requires sign-in.
- The admin view (상담신청 확인 화면) signs in with email/password to read requests.
*/

CREATE TABLE IF NOT EXISTS consultation_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  car_model text NOT NULL,
  message text,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE consultation_requests ENABLE ROW LEVEL SECURITY;

-- Anyone can submit a consultation request
DROP POLICY IF EXISTS " Anyone can submit a consultation request" ON consultation_requests;
CREATE POLICY "Anyone can submit a consultation request"
ON consultation_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- Only signed-in users (the dealer) can read requests
DROP POLICY IF EXISTS "Dealer can view requests" ON consultation_requests;
CREATE POLICY "Dealer can view requests"
ON consultation_requests FOR SELECT
TO authenticated
USING (true);

-- Only signed-in users can update status
DROP POLICY IF EXISTS "Dealer can update request status" ON consultation_requests;
CREATE POLICY "Dealer can update request status"
ON consultation_requests FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

GRANT INSERT ON consultation_requests TO anon, authenticated;
GRANT SELECT, UPDATE ON consultation_requests TO authenticated;
