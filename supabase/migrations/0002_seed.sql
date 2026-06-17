-- ─────────────────────────────────────────────────────────────
-- Seed data — migrates the previously-hardcoded content into the DB.
-- Idempotent: re-running upserts on slug, so it's safe to apply twice.
--
-- Images are intentionally left null — re-upload via the admin panel
-- (they were bundled Vite assets with no stable public URL). Article
-- bodies are left null too; the 3 legacy articles still render from
-- the existing /public/article-cache/*.json fallback, and new articles
-- are authored in the admin rich-text editor.
-- ─────────────────────────────────────────────────────────────

-- ─── SERVICES ──────────────────────────────────────────────────
insert into public.services (slug, title, summary, body, icon, sort_order, published) values
  ('anxiety-disorders', 'Anxiety Disorders',
   'Generalized Anxiety, Panic Attacks, Social Anxiety, and Phobias.',
   '<p>We use Cognitive Behavioral Therapy (CBT) combined with medication management to help you regain control and calm.</p>',
   'Brain', 1, true),
  ('mood-disorders', 'Mood Disorders',
   'Depression, Bipolar Disorder, and Dysthymia.',
   '<p>A comprehensive approach involving mood stabilization, psychotherapy, and lifestyle adjustments to restore chemical balance.</p>',
   'CloudRain', 2, true),
  ('trauma-ptsd', 'Trauma & PTSD',
   'Post-Traumatic Stress Disorder and Acute Stress Reactions.',
   '<p>Trauma-informed care focusing on safety, processing, and reintegration using evidence-based techniques.</p>',
   'Shield', 3, true),
  ('psychosomatic-disorders', 'Psychosomatic Disorders',
   'Physical symptoms caused or aggravated by mental factors.',
   '<p>Bridging the mind-body connection to treat unexplained physical pain, headaches, and gut issues linked to stress.</p>',
   'HeartPulse', 4, true),
  ('de-addiction', 'De-addiction',
   'Alcohol, Nicotine, and other substance dependencies.',
   '<p>Detoxification support, counseling for relapse prevention, and family therapy to build a supportive recovery environment.</p>',
   'Activity', 5, true),
  ('child-adolescent-psychiatry', 'Child & Adolescent Psychiatry',
   'ADHD, Autism Spectrum inputs, and behavioral issues.',
   '<p>Specialized assessment and gentle interventions to support the developmental needs of children and teenagers.</p>',
   'Smile', 6, true)
on conflict (slug) do update set
  title = excluded.title, summary = excluded.summary, body = excluded.body,
  icon = excluded.icon, sort_order = excluded.sort_order, published = excluded.published;

-- ─── PROGRAMS (About sub-pages) ────────────────────────────────
insert into public.programs (slug, title, summary, body, sort_order, published) values
  ('school-programs', 'School Programs',
   'Educating students on stress and emotional regulation.',
   '<p>Interactive sessions for students and teachers on stress, emotional regulation, and building resilience in the classroom.</p>',
   1, true),
  ('corporate-workshops', 'Corporate Workshops',
   'Managing workplace stress and burnout.',
   '<p>Workshops for organizations on managing workplace stress, preventing burnout, and fostering psychologically safe teams.</p>',
   2, true),
  ('public-talks', 'Public Talks',
   'Destigmatizing mental illness in Nepal.',
   '<p>Community talks and media engagements aimed at destigmatizing mental illness and raising awareness across Nepal.</p>',
   3, true)
on conflict (slug) do update set
  title = excluded.title, summary = excluded.summary, body = excluded.body,
  sort_order = excluded.sort_order, published = excluded.published;

-- ─── ARTICLES & RESEARCH ───────────────────────────────────────
insert into public.articles (slug, title, description, source, date, type, original_url, tags, published) values
  ('anxiety-disorders-among-people-with-epilepsy', 'Anxiety disorders among people with epilepsy',
   'A clinical study assessing the prevalence of anxiety disorders among epilepsy out-patients.',
   '33rd International Epilepsy Conference', '2019', 'research',
   'https://www.researchgate.net/publication/340377938_Anxiety_disorders_among_people_with_epilepsy_in_various_out-patients_at_Tribhuvan_University_Teaching_Hospital',
   '{anxiety}', true),
  ('quality-of-media-reporting-of-suicide-in-nepal', 'Quality of Media Reporting of Suicide in Nepal',
   'Assessing the quality of media reporting of suicide in Nepal.',
   'Psychiatry Journal 2022', '2022', 'research',
   'https://www.researchgate.net/publication/361812896_Quality_of_Media_Reporting_of_Suicide_in_Nepal',
   '{suicide,media}', true),
  ('behind-the-inattention', 'Behind the Inattention',
   'Exploring the complexities of ADHD and inattention issues in the modern world.',
   'My Republica', '2017', 'article',
   'https://myrepublica.nagariknetwork.com/news/behind-the-inattention',
   '{adhd,child}', true),
  ('mental-health-awareness-in-communities', 'Mental Health Awareness in Communities',
   'Efforts to destigmatize mental illness through community outreach.',
   'Community Outreach', '2023', 'article',
   'https://myrepublica.nagariknetwork.com/news/behind-the-inattention',
   '{awareness}', true),
  ('mental-health-awareness-in-communities-and-all-test', 'Mental Health Awareness in Communities and all test',
   'Efforts to destigmatize mental illness through community outreach.',
   'Community Outreach', '2023', 'article',
   'https://kathmandupost.com/money/2026/04/27/let-the-ice-wall-melt-no-safe-way-up-everest-yet',
   '{awareness}', true)
on conflict (slug) do update set
  title = excluded.title, description = excluded.description, source = excluded.source,
  date = excluded.date, type = excluded.type, original_url = excluded.original_url,
  tags = excluded.tags, published = excluded.published;

-- ─── TOOLS ─────────────────────────────────────────────────────
insert into public.tools (slug, title, description, route, tags, sort_order, published) values
  ('gad-2', 'GAD-2 Anxiety Screening',
   'A quick 2-question screening to help identify possible symptoms of anxiety.',
   '/selfhelp', '{anxiety}', 1, true)
on conflict (slug) do update set
  title = excluded.title, description = excluded.description, route = excluded.route,
  tags = excluded.tags, sort_order = excluded.sort_order, published = excluded.published;

-- ─── RELATIONS (by slug) ───────────────────────────────────────
-- Anxiety service → related anxiety research article + GAD-2 tool.
insert into public.service_articles (service_id, article_id)
select s.id, a.id from public.services s, public.articles a
where s.slug = 'anxiety-disorders'
  and a.slug = 'anxiety-disorders-among-people-with-epilepsy'
on conflict do nothing;

insert into public.service_tools (service_id, tool_id)
select s.id, t.id from public.services s, public.tools t
where s.slug = 'anxiety-disorders' and t.slug = 'gad-2'
on conflict do nothing;

insert into public.service_articles (service_id, article_id)
select s.id, a.id from public.services s, public.articles a
where s.slug = 'child-adolescent-psychiatry'
  and a.slug = 'behind-the-inattention'
on conflict do nothing;
