-- ─────────────────────────────────────────────────────────────
-- Ensure the GAD-2 questionnaire exists, regardless of whether the
-- original seed (0002) ever ran on this database.
--
-- 0014 used UPDATE ... WHERE slug = 'gad-2', which is a no-op if the row
-- is missing. This upsert creates it if absent and corrects it if present.
--
-- Safe to run more than once.
-- ─────────────────────────────────────────────────────────────

insert into public.tools (slug, title, description, route, tags, sort_order, published, kind, intro, disclaimer, questions, result_bands)
values (
  'gad-2',
  'GAD-2 Anxiety Screening',
  'A quick 2-question screening to help identify possible symptoms of anxiety.',
  '/selfhelp/gad-2',
  '{anxiety}',
  1,
  true,
  'questionnaire',
  'This quick 2-question screening can help you identify if you might be experiencing symptoms of anxiety.',
  'This is for informational purposes only and is not a medical diagnosis.',
  '[
    {
      "id": "q1",
      "text": "Over the last 2 weeks, how often have you been bothered by feeling nervous, anxious, or on edge?",
      "options": [
        { "id": "o0", "label": "Not at all", "points": 0 },
        { "id": "o1", "label": "Several days", "points": 1 },
        { "id": "o2", "label": "More than half the days", "points": 2 },
        { "id": "o3", "label": "Nearly every day", "points": 3 }
      ]
    },
    {
      "id": "q2",
      "text": "Over the last 2 weeks, how often have you been bothered by not being able to stop or control worrying?",
      "options": [
        { "id": "o0", "label": "Not at all", "points": 0 },
        { "id": "o1", "label": "Several days", "points": 1 },
        { "id": "o2", "label": "More than half the days", "points": 2 },
        { "id": "o3", "label": "Nearly every day", "points": 3 }
      ]
    }
  ]'::jsonb,
  '[
    {
      "min": 0,
      "max": 2,
      "label": "Low risk of anxiety",
      "suggestion": "Your answers suggest you are currently coping well. Keep prioritizing self-care and stress management."
    },
    {
      "min": 3,
      "max": 6,
      "label": "Probable anxiety",
      "suggestion": "Scores of 3 or higher suggest probable anxiety. It might be helpful to speak with a professional for a proper assessment."
    }
  ]'::jsonb
)
on conflict (slug) do update set
  kind         = excluded.kind,
  route        = excluded.route,
  intro        = excluded.intro,
  disclaimer   = excluded.disclaimer,
  questions    = excluded.questions,
  result_bands = excluded.result_bands,
  published    = excluded.published;
