-- ─────────────────────────────────────────────────────────────
-- Consent + security hardening:
--   • assessment_results.consent_given  (explicit consent on screening)
--   • contact_submissions: remove anonymous INSERT — submissions now go
--     through the `submit-contact` Edge Function (Turnstile + service role),
--     which closes the public write endpoint to spam bots.
--   • Optional data-retention helper for assessment_results.
--
-- Safe to run more than once.
-- ─────────────────────────────────────────────────────────────

-- Consent flag on screenings (health-sensitive data).
alter table public.assessment_results
  add column if not exists consent_given boolean not null default false;

-- ─── Tighten contact_submissions: no more anon/auth direct INSERT ───
-- (the Edge Function uses the service role, which bypasses RLS).
drop policy if exists "contact insert anon" on public.contact_submissions;
drop policy if exists "contact insert auth" on public.contact_submissions;

-- Admin read/update policies remain (defined in 0001). Re-assert in case
-- this migration is applied to a partially-set-up database.
drop policy if exists "contact admin read"   on public.contact_submissions;
drop policy if exists "contact admin update" on public.contact_submissions;
create policy "contact admin read" on public.contact_submissions
  for select to authenticated using (true);
create policy "contact admin update" on public.contact_submissions
  for update to authenticated using (true) with check (true);
create policy "contact admin delete" on public.contact_submissions
  for delete to authenticated using (true);

-- ─── Optional: data retention for screenings ──────────────────
-- Deletes assessment results older than 18 months. Run manually, or
-- schedule with pg_cron (Database → Extensions → enable pg_cron):
--
--   select cron.schedule(
--     'purge-old-assessments', '0 3 * * 0',
--     $$ select public.purge_old_assessments(18) $$
--   );
create or replace function public.purge_old_assessments(months int default 18)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  deleted int;
begin
  delete from public.assessment_results
  where created_at < now() - make_interval(months => months);
  get diagnostics deleted = row_count;
  return deleted;
end;
$$;
