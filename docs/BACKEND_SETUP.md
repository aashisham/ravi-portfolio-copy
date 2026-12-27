# Backend Setup (Supabase)

This site now has a Supabase backend (database + auth + storage + email) and a
custom admin panel at **`/admin`**. The application code is already wired up —
these are the one-time setup steps you (the owner) need to do in the Supabase
and Cloudflare dashboards.

---

## 1. Create the Supabase project

1. Go to <https://supabase.com> → **New project** (free tier is fine).
2. Once it's ready, open **Project Settings → API** and copy:
   - **Project URL** → `VITE_SUPABASE_URL`
   - **anon / public key** → `VITE_SUPABASE_ANON_KEY`

## 2. Configure environment variables

**Local (`.env`)** — copy `.env.example` to `.env` and fill in:

```
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

**Cloudflare Pages** — Project → Settings → Environment variables → add the
same two `VITE_SUPABASE_*` values (Production **and** Preview), then redeploy.

## 3. Create the database schema

In Supabase → **SQL Editor**, run the migration files in order:

1. `supabase/migrations/0001_init_schema.sql` (tables, RLS, storage bucket)
2. `supabase/migrations/0002_seed.sql` (migrates the previously-hardcoded
   content: services, programs, articles, the GAD-2 tool)
3. `supabase/migrations/0003_media.sql` (videos table, featured-photo flag,
   and a re-apply of the Storage upload policies — see troubleshooting below)
4. `supabase/migrations/0004_cms_crm.sql` (testimonials, mood prompt,
   event↔program / article↔tool / article↔service maps, and CRM fields on
   submissions & assessments; also seeds the homepage testimonials + moods)
5. `supabase/migrations/0005_consent_security.sql` (assessment consent column,
   removes anonymous INSERT on contact_submissions — submissions now go
   through the submit-contact function — and adds a data-retention helper)
6. Then every later file in `supabase/migrations/` in number order, through
   `0020_admin_allowlist.sql` (admin allowlist — see step 4).

> Prefer the CLI? `supabase link` then `supabase db push`.

## 4. Lock down auth & invite editors

1. **Authentication → Providers → Email**: keep Email enabled.
2. **Authentication → Sign In / Providers** (or **Settings**): **disable public
   sign-ups** — only invited users should have accounts.
3. **Authentication → Users → Add user / Invite**: add your 3–4 admins.
4. **Put them on the admin allowlist.** Signing in alone grants nothing — only
   accounts in `public.admin_users` can read submissions/results or edit
   content (enforced by RLS via `public.is_admin()`). In the SQL editor:

   ```sql
   insert into public.admin_users (user_id)
   select id from auth.users
   where email in ('editor1@example.com', 'editor2@example.com')
   on conflict do nothing;
   ```

   To remove someone: `delete from public.admin_users where user_id = '...';`

Editors log in at `/admin/login`. A signed-in account that isn't on the list
sees a "No admin access" screen.

## 5. Deploy the Edge Functions

Two functions: assessment result emails, and contact-form handling
(Turnstile + insert + clinic notification).

```bash
supabase functions deploy send-assessment-result
supabase functions deploy submit-contact

supabase secrets set \
  RESEND_API_KEY=re_xxx \
  CLINIC_EMAIL=you@clinic.com \
  FROM_EMAIL=onboarding@resend.dev \
  TURNSTILE_SECRET_KEY=your_turnstile_secret   # optional
```

- Get `RESEND_API_KEY` from <https://resend.com> (free: 3,000 emails/mo).
- `FROM_EMAIL` must be a verified Resend sender/domain. Until you verify a
  domain, you can use Resend's `onboarding@resend.dev` sandbox sender.
- `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are injected automatically.
- **`submit-contact` is required** once migration 0005 is applied — the contact
  form no longer inserts directly (anonymous INSERT was removed for spam
  protection). Without the function deployed, the form will report an error.

### Spam protection (Cloudflare Turnstile) — optional but recommended

1. Cloudflare dashboard → **Turnstile → Add site**. Copy the **Site key** and
   **Secret key**.
2. Site key → `VITE_TURNSTILE_SITE_KEY` (in `.env` + Cloudflare Pages env).
3. Secret key → `supabase secrets set TURNSTILE_SECRET_KEY=...`.

When set, both the contact/Deep TMS forms (`submit-contact`) and the screening
tools (`send-assessment-result`) require a valid token.

If you leave these blank, the widget is hidden and the function skips
verification — handy for local dev, but enable it before launch.

### SEO

Set `VITE_SITE_URL` to your real domain (no trailing slash), and update the
domain in `public/robots.txt` and `public/sitemap.xml`.

## 6. Verify

- Visit `/contact`, submit the form → row appears in **`/admin` → Submissions**.
- Complete the screening at `/selfhelp` with a real email → row appears in
  **`/admin` → Assessments**, and two emails are sent.
- Log in at `/admin/login`, create/edit an article and a service (attach
  related articles/tools), upload an image (auto-converted to WebP).
- In an incognito window, confirm draft (unpublished) items are **not** visible
  on the public site — this validates Row Level Security.

---

## Troubleshooting

### Image upload fails: "new row violates row-level security policy"

This means the Storage **upload policy** for the `images` bucket isn't in
place (the policy block in `0001` can be skipped depending on how the SQL was
applied). Fix by running `supabase/migrations/0003_media.sql`, which drops and
recreates the policies idempotently.

Verify the four policies now exist:

```sql
select policyname, cmd, roles
from pg_policies
where schemaname = 'storage' and tablename = 'objects'
  and policyname like 'images%';
```

You should see `images public read` (select), `images auth insert` (insert),
`images auth update` (update), `images auth delete` (delete).

> If the `create policy ... on storage.objects` statements ever error with
> **"must be owner of table objects"**, create them from the dashboard instead:
> **Storage → Policies → New policy** on the `images` bucket — one each for
> SELECT (target `anon, authenticated`) and INSERT/UPDATE/DELETE (target
> `authenticated`).

Also confirm you're **signed in to `/admin`** when uploading — uploads require
an authenticated session by design.

## Media: photos & videos

- **Event photo library** — create events under **Admin → Events**; open one
  and upload photos. The public **Gallery** page (`/gallery`, also linked in
  the nav) shows every event that has photos.
- **Feature photos on the homepage** — in an event's photo manager, click the
  ☆ star on any photo to feature it. Featured photos appear in the homepage
  "Social Events" strip. If none are featured, that section is hidden.
- **Videos** — add YouTube links under **Admin → Videos** (paste a full URL or
  the bare id). Published videos render in the homepage "Videos" section;
  that section is hidden when there are none.

## Homepage content (CMS)

- **Testimonials** — **Admin → Testimonials**. Published ones rotate in the
  homepage testimonials carousel; the section hides when there are none.
- **Mood prompt** — **Admin → Mood Prompt** controls the "How are you feeling
  today?" emoji options and their response messages. The overlay only shows
  when at least one option is published.

## Content relationships (mapping)

- **Article → services & tools** — when editing an article (**Admin →
  Articles**), pick *Related services* and *Related tools*. They render as
  "Related Services" (with a Book a Consultation CTA) and "Helpful Tools" at
  the bottom of the article page.
- **Program → events** — when editing a program (**Admin → Programs**), map
  one or more events. Those events' photo galleries appear in an "Event
  Highlights" section on the program page (`/about/:slug`).
- **Service → articles & tools** — already on the service editor; renders on
  the service detail page.

## Lead management (CRM)

Both **Submissions** and **Assessments** now have a lightweight workflow:

- **Status**: New → Need follow-up → Followed up → Closed (filter tabs on
  Submissions; inline dropdown on Assessments).
- **Remarks / internal notes** and a **follow-up date** (submissions) so you
  can track outreach. Assessments can be exported to CSV including status and
  remarks.

## Consent & data retention (assessments)

The screening now requires an explicit **consent checkbox** before submission,
stored as `assessment_results.consent_given`. Migration 0005 also adds a
retention helper `purge_old_assessments(months)` (default 18). Run it manually,
or schedule it with pg_cron (Database → Extensions → enable `pg_cron`):

```sql
select cron.schedule(
  'purge-old-assessments', '0 3 * * 0',
  $$ select public.purge_old_assessments(18) $$
);
```

## Deferred (left for later, per plan)

- **Cloudflare R2** offload for event photos (free 10 GB, no egress) once the
  Supabase 1 GB storage limit gets close.
- **Keep-alive cron**: a tiny Cloudflare Worker pinging Supabase daily so the
  free project never pauses after 7 idle days. (Live traffic usually prevents
  this anyway.)
```
