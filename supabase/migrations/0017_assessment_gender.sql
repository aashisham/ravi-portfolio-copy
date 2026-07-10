-- ─────────────────────────────────────────────────────────────
-- Screening intake change:
--   • email is now OPTIONAL (the column was already nullable).
--   • age + gender are collected (required on the form).
--   • gender added here: 'male' | 'female' | 'other'.
--
-- Safe to run more than once.
-- ─────────────────────────────────────────────────────────────

alter table public.assessment_results
  add column if not exists gender text;
