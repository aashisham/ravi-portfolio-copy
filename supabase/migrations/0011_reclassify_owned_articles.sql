-- ─────────────────────────────────────────────────────────────
-- Phase 2: unify the content model.
--   The site no longer renders external content internally. Articles
--   now mean one of:
--     • blog     — owned content, rendered on-site at /blog/:slug
--     • article  — external news/press (link out to original_url)
--     • research — external paper (link out to original_url)
--
--   Any legacy 'article' row that is clearly OWNED content — it has a
--   body but no external URL — is reclassified as a blog so it keeps a
--   home on the site instead of becoming a dead external reference.
--
--   Review before running if you have external news rows that were saved
--   without an original_url; those would be caught by this and should
--   instead have their URL filled in.
--
-- Safe to run more than once.
-- ─────────────────────────────────────────────────────────────

update public.articles
set type = 'blog'
where type = 'article'
  and coalesce(original_url, '') = ''
  and coalesce(body, '') <> '';
