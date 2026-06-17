# Dr. Ravi Raj Timasina - Portfolio Website

A modern, responsive website for Dr. Ravi Raj Timasina, built with React, TypeScript and Tailwind CSS, backed by **Supabase** (database, auth, storage, edge functions) with a custom **admin panel** at `/admin`.

> **Backend setup:** full step-by-step instructions (Supabase project, migrations, edge functions, secrets, Turnstile, email) live in **[docs/BACKEND_SETUP.md](docs/BACKEND_SETUP.md)**. Read that before deploying.

## 🚀 Getting Started

Follow these steps to set up and run the project locally.

### Prerequisites

- [Node.js](https://nodejs.org/) (Version 16 or higher recommended)
- [npm](https://www.npmjs.com/) (Should be installed with Node.js)

### 💻 Installation

1.  **Clone the repository** (if you haven't already):
    ```bash
    git clone https://github.com/aashisham/ravi-portfolio.git
    cd ravi-portfolio
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Configure environment** — copy `.env.example` to `.env` and fill in the
    values (Supabase URL/key are required for backend features):
    ```bash
    cp .env.example .env
    ```

### 🔑 Environment Variables

| Variable | Required | Purpose |
|---|---|---|
| `VITE_SUPABASE_URL` | yes | Supabase project URL (Project Settings → API) |
| `VITE_SUPABASE_ANON_KEY` | yes | Supabase anon/public key |
| `VITE_SITE_URL` | for SEO | Canonical site URL, no trailing slash (used by SEO meta + sitemap) |
| `VITE_TURNSTILE_SITE_KEY` | optional | Cloudflare Turnstile site key (contact-form spam protection) |
| `VITE_GOOGLE_SCRIPT_URL` | legacy | Old Google-Sheets contact provider (no longer the default) |

Server-side secrets for the edge functions (`RESEND_API_KEY`, `CLINIC_EMAIL`,
`FROM_EMAIL`, `TURNSTILE_SECRET_KEY`) are set via `supabase secrets set` — see
[docs/BACKEND_SETUP.md](docs/BACKEND_SETUP.md).

### ▶️ Available Scripts

```bash
npm run dev        # start the dev server (http://localhost:5173)
npm run build      # generate SEO files, type-check, and build to dist/
npm run gen-seo    # regenerate public/robots.txt + sitemap.xml from VITE_SITE_URL
npm run preview    # preview the production build locally
npm run lint       # run ESLint
```

> `gen-seo` runs automatically as part of `npm run build`. Run it manually only
> if you change `VITE_SITE_URL` and want to refresh the static SEO files without
> a full build.

### 📁 Project Structure

- `src/components` — reusable UI (Buttons, Cards, Header, Footer, `Seo`, `Turnstile`).
- `src/pages` — public pages (Home, About, Services + detail, Research, Gallery, Article, Contact, WellnessCheck).
- `src/admin` — the admin panel (`/admin`): auth, layout, and CRUD pages.
- `src/services/content` — typed data-access for each entity (articles, services, programs, tools, events, videos, testimonials, assessments…).
- `src/lib` — Supabase client, image upload (WebP), HTML sanitizer.
- `src/types` — shared content types.
- `supabase/migrations` — SQL schema, RLS policies, and seed data (run in order).
- `supabase/functions` — edge functions (`submit-contact`, `send-assessment-result`).
- `scripts` — build utilities (`gen-seo.mjs`).
- `public` — static assets, `robots.txt`, `sitemap.xml`, legacy `article-cache/`.

### 🗄️ Backend & Admin Panel

Content, media, leads and assessments are stored in Supabase and managed from
the **admin panel at `/admin`** (email/password login; public sign-ups are
disabled, editors are invited). It covers:

- **Content** — articles/research, services, programs (About sub-pages), tools.
- **Media** — events with photo galleries, featured homepage photos, YouTube videos.
- **Homepage CMS** — testimonials and the mood-prompt options.
- **Relationships** — map tools/services to articles, and events to programs.
- **Leads (CRM)** — contact submissions and assessment results with a status
  workflow (New → Need follow-up → Followed up → Closed), remarks and CSV export.

Public pages read only **published** rows (enforced by Row Level Security). See
[docs/BACKEND_SETUP.md](docs/BACKEND_SETUP.md) for the one-time setup.

### 📬 Contact Form & Assessments

- The **contact form** submits through the `submit-contact` edge function, which
  verifies Cloudflare Turnstile, stores the row, and emails the clinic.
- The **GAD-2 screening** (`/selfhelp`) requires consent, then the
  `send-assessment-result` edge function stores it and emails both the user and
  the clinic.

The form layer still uses a modular provider (`src/services/formService.ts`);
the active provider is `supabaseProvider`.

### 🚀 Deployment (Cloudflare Pages)

- Build command `npm run build`, output directory `dist`.
- Add the `VITE_*` environment variables in Pages settings.
- `public/_redirects` provides the SPA fallback so deep links resolve.

### 🛠️ Built With

- [React](https://react.dev/) + [Vite](https://vitejs.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) · [Lucide React](https://lucide.dev/) (icons)
- [Supabase](https://supabase.com/) (Postgres, Auth, Storage, Edge Functions)
- [TipTap](https://tiptap.dev/) (admin rich-text) · [DOMPurify](https://github.com/cure53/DOMPurify) (sanitize)
- [react-helmet-async](https://github.com/staylor/react-helmet-async) (SEO) · [Resend](https://resend.com/) (email) · [Cloudflare Turnstile](https://www.cloudflare.com/products/turnstile/) (spam protection)

---
© 2026 Dr. Ravi Raj Timasina. All rights reserved.
