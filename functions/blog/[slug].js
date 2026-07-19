/**
 * Cloudflare Pages Function — server-rendered Open Graph meta for blog posts.
 *
 * WHY: social crawlers (Facebook, X, LinkedIn, WhatsApp) do not execute
 * JavaScript. With the SPA fallback (`/* -> /index.html`) they only ever see
 * the static shell's site-wide tags, so every shared blog link previewed with
 * the generic title and no cover image. react-helmet-async can't help — it
 * runs client-side, long after the crawler has left.
 *
 * WHAT: this intercepts /blog/:slug at the edge, looks the post up through the
 * Supabase REST API, and rewrites the <head> tags in the shell before serving.
 * Real visitors still get the same SPA (React takes over on load); crawlers get
 * correct per-post metadata. Stays live as posts are published — no rebuild.
 *
 * Requires these env vars on the Pages project (same values the app uses):
 *   VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY, VITE_SITE_URL
 */

const SITE_NAME = 'Dr. Ravi Raj Timasina — Consultant Psychiatrist';

async function fetchPost(env, slug) {
  const base = env.VITE_SUPABASE_URL;
  const key = env.VITE_SUPABASE_ANON_KEY;
  if (!base || !key || !slug) return null;

  const q = new URL(`${base.replace(/\/$/, '')}/rest/v1/articles`);
  q.searchParams.set('slug', `eq.${slug}`);
  q.searchParams.set('type', 'eq.blog');
  q.searchParams.set('published', 'eq.true');
  q.searchParams.set('select', 'title,description,image,image_alt,author,published_at');
  q.searchParams.set('limit', '1');

  try {
    const res = await fetch(q.toString(), {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
    });
    if (!res.ok) return null;
    const rows = await res.json();
    return Array.isArray(rows) && rows[0] ? rows[0] : null;
  } catch {
    return null; // fall back to the shell's default meta
  }
}

/** Crawlers need absolute image URLs. */
function absoluteUrl(src, site) {
  if (!src) return `${site}/favicon.png`;
  if (/^https?:\/\//i.test(src)) return src;
  return `${site}${src.startsWith('/') ? '' : '/'}${src}`;
}

export async function onRequest(context) {
  const { request, env, params } = context;
  const url = new URL(request.url);
  const slug = String(params.slug || '');

  // Start from the built SPA shell.
  const shell = await env.ASSETS.fetch(new URL('/index.html', url.origin));
  if (!shell.ok) return shell;

  const post = await fetchPost(env, slug);
  // Unknown/unpublished slug → serve the shell untouched (SPA shows 404).
  if (!post) return new Response(shell.body, shell);

  const site = (env.VITE_SITE_URL || url.origin).replace(/\/$/, '');
  const pageUrl = `${site}/blog/${slug}`;
  const title = `${post.title} | ${SITE_NAME}`;
  const description =
    post.description || `A blog post by ${post.author || 'Dr. Ravi Raj Timasina'}.`;
  const image = absoluteUrl(post.image, site);
  const imageAlt = post.image_alt || post.title;

  const META = {
    'og:title': title,
    'og:description': description,
    'og:url': pageUrl,
    'og:type': 'article',
    'og:image': image,
    'og:image:alt': imageAlt,
    'twitter:card': 'summary_large_image',
    'twitter:title': title,
    'twitter:description': description,
    'twitter:image': image,
    'twitter:image:alt': imageAlt,
    description,
  };

  const response = new Response(shell.body, shell);
  response.headers.set('content-type', 'text/html; charset=utf-8');

  return new HTMLRewriter()
    .on('title', {
      element(el) {
        el.setInnerContent(title);
      },
    })
    .on('link[rel="canonical"]', {
      element(el) {
        el.setAttribute('href', pageUrl);
      },
    })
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
