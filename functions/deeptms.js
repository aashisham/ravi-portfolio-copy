/**
 * Cloudflare Pages Function — server-rendered meta for /deeptms.
 *
 * Same reason as functions/blog/[slug].js: social crawlers (WhatsApp,
 * Facebook, X, LinkedIn) don't run JavaScript, so without this a shared
 * /deeptms link previews with the site-wide homepage title. Static page, so
 * no lookup needed — just rewrite the shell's <head> tags.
 */

const SITE_NAME = 'Dr. Ravi Raj Timasina — Consultant Psychiatrist';
const TITLE = `BrainsWay Deep TMS in Pokhara, Nepal | ${SITE_NAME}`;
const DESCRIPTION =
  "Nepal's first and only FDA-cleared BrainsWay Deep TMS center at Index Speciality Clinic, Pokhara — non-invasive treatment for depression, OCD and smoking cessation, supervised by Consultant Psychiatrist Dr. Ravi Raj Timasina.";

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);

  const shell = await env.ASSETS.fetch(new URL('/index.html', url.origin));
  if (!shell.ok) return shell;

  const site = (env.VITE_SITE_URL || url.origin).replace(/\/$/, '');
  const pageUrl = `${site}/deeptms`;

  const META = {
    'og:title': TITLE,
    'og:description': DESCRIPTION,
    'og:url': pageUrl,
    'og:type': 'website',
    'og:image:alt': 'BrainsWay Deep TMS at Index Speciality Clinic, Pokhara',
    'twitter:title': TITLE,
    'twitter:description': DESCRIPTION,
    'twitter:image:alt': 'BrainsWay Deep TMS at Index Speciality Clinic, Pokhara',
    description: DESCRIPTION,
  };

  const response = new Response(shell.body, shell);
  response.headers.set('content-type', 'text/html; charset=utf-8');

  return new HTMLRewriter()
    .on('title', { element(el) { el.setInnerContent(TITLE); } })
    .on('link[rel="canonical"]', { element(el) { el.setAttribute('href', pageUrl); } })
    .on('meta', {
      element(el) {
        const key = el.getAttribute('property') || el.getAttribute('name');
        if (key && Object.prototype.hasOwnProperty.call(META, key)) {
          el.setAttribute('content', META[key]);
        }
      },
    })
    .transform(response);
}
