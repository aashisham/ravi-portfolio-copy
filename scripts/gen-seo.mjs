/**
 * Generates public/robots.txt and public/sitemap.xml from VITE_SITE_URL.
 *
 * Static files in public/ are served verbatim and can't read env vars, so we
 * stamp the canonical domain into them at build time. Single source of truth:
 * VITE_SITE_URL (Cloudflare Pages env in prod, .env locally).
 *
 * Runs automatically before `npm run build`; or run on demand: `npm run gen-seo`.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// Resolve the site URL: process env first (CI / Cloudflare), then .env file.
function resolveSiteUrl() {
  if (process.env.VITE_SITE_URL) return process.env.VITE_SITE_URL;
  const envPath = resolve(ROOT, '.env');
  if (existsSync(envPath)) {
    const line = readFileSync(envPath, 'utf-8')
      .split('\n')
      .find((l) => l.trim().startsWith('VITE_SITE_URL='));
    if (line) return line.split('=').slice(1).join('=').trim().replace(/^["']|["']$/g, '');
  }
  return 'https://drraviraj.com.np';
}

const SITE_URL = resolveSiteUrl().replace(/\/$/, ''); // no trailing slash

// Static public routes (dynamic /articles, /services, /about sub-pages could be
// appended here later by reading published rows from Supabase).
const ROUTES = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/about', changefreq: 'monthly', priority: '0.8' },
  { path: '/services', changefreq: 'monthly', priority: '0.9' },
  { path: '/deeptms', changefreq: 'monthly', priority: '0.9' },
  { path: '/research', changefreq: 'weekly', priority: '0.7' },
  { path: '/gallery', changefreq: 'weekly', priority: '0.6' },
  { path: '/selfhelp', changefreq: 'monthly', priority: '0.7' },
  { path: '/contact', changefreq: 'yearly', priority: '0.8' },
];

const robots = `User-agent: *
Allow: /
Disallow: /admin

Sitemap: ${SITE_URL}/sitemap.xml
`;

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map(
  (r) =>
    `  <url><loc>${SITE_URL}${r.path}</loc><changefreq>${r.changefreq}</changefreq><priority>${r.priority}</priority></url>`
).join('\n')}
</urlset>
`;

writeFileSync(resolve(ROOT, 'public/robots.txt'), robots);
writeFileSync(resolve(ROOT, 'public/sitemap.xml'), sitemap);
console.log(`[gen-seo] Wrote robots.txt + sitemap.xml for ${SITE_URL}`);
