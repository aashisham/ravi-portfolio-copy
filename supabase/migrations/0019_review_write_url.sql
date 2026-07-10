-- ─────────────────────────────────────────────────────────────
-- Add the direct "write a review" link to the Google summary setting.
--   • url         → profile / read-all-reviews (already set)
--   • review_url  → opens Google's leave-a-review dialog directly
--
-- Safe to run more than once.
-- ─────────────────────────────────────────────────────────────

update public.site_settings
set value = value || jsonb_build_object('review_url', 'https://g.page/r/CSzyOWCv6jZqEAE/review')
where key = 'google_reviews';
