-- ─────────────────────────────────────────────────────────────
-- Questionnaire-based screening tools.
--   A tool is now one of:
--     • 'link'          — just links to a route (existing behaviour)
--     • 'questionnaire' — a scored screening rendered by a generic runner
--
--   Questionnaire config is stored as self-contained JSONB (edited and read
--   as a whole — no per-question querying is ever needed):
--     • questions     [{ id, text, options: [{ id, label, points }] }]
--                     Options are PER QUESTION (each question carries its scale).
--     • result_bands  [{ min, max, label, suggestion }]
--                     label = the exact result case; suggestion = brief advice.
--
--   Scoring (client-side): total = Σ selected option points; the matching
--   band (min ≤ total ≤ max) gives the result. The Edge Function that
--   records/email results is already generic and needs no change.
--
-- Safe to run more than once.
-- ─────────────────────────────────────────────────────────────

alter table public.tools
  add column if not exists kind         text  not null default 'link',
  add column if not exists intro        text,
  add column if not exists disclaimer   text,
  add column if not exists questions    jsonb not null default '[]'::jsonb,
  add column if not exists result_bands jsonb not null default '[]'::jsonb;

alter table public.tools
  drop constraint if exists tools_kind_check;
alter table public.tools
  add constraint tools_kind_check check (kind in ('link', 'questionnaire'));
