-- ─────────────────────────────────────────────────────────────
-- Migrate the existing GAD-2 screening into the questionnaire model so
-- it renders through the new generic runner at /selfhelp/gad-2.
--
-- Safe to run more than once.
-- ─────────────────────────────────────────────────────────────

update public.tools
set
  kind = 'questionnaire',
  route = '/selfhelp/gad-2',
  intro = 'This quick 2-question screening can help you identify if you might be experiencing symptoms of anxiety.',
  disclaimer = 'This is for informational purposes only and is not a medical diagnosis.',
  questions = '[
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
  result_bands = '[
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
where slug = 'gad-2';
