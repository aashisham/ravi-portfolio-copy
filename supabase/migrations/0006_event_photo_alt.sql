-- ─────────────────────────────────────────────────────────────
-- Event photo alt text:
--   • event_photos.alt_text — accessibility/SEO alt attribute,
--     managed from the admin Events editor.
--
-- Safe to run more than once.
-- ─────────────────────────────────────────────────────────────

alter table public.event_photos
  add column if not exists alt_text text;
