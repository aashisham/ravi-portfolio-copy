-- ─────────────────────────────────────────────────────────────
-- Image alt text + captions for the single-image content types:
--   • services.hero_image  → image_alt, image_caption
--   • programs.image       → image_alt, image_caption
--   • articles.image       → image_alt, image_caption
--
-- (event_photos already has alt_text + caption — see 0001/0006.)
--
-- Safe to run more than once.
-- ─────────────────────────────────────────────────────────────

alter table public.services
  add column if not exists image_alt     text,
  add column if not exists image_caption text;

alter table public.programs
  add column if not exists image_alt     text,
  add column if not exists image_caption text;

alter table public.articles
  add column if not exists image_alt     text,
  add column if not exists image_caption text;
