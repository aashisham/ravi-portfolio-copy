/**
 * fetch-articles.mjs
 * 
 * Build-time script that fetches article content from external URLs
 * and caches it as JSON in public/article-cache/.
 * 
 * Usage:  npm run fetch-articles
 *         npm run fetch-articles -- --force   (refetch all)
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { parse } from 'node-html-parser';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const CACHE_DIR = resolve(ROOT, 'public', 'article-cache');

mkdirSync(CACHE_DIR, { recursive: true });

function toSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

/**
 * Parse article entries from articles.ts
 * Only matches uncommented lines with real URLs
 */
function parseArticlesFromSource() {
  const src = readFileSync(resolve(ROOT, 'src/data/articles.ts'), 'utf-8');
  
  // Remove comments (single-line // comments)
  const cleaned = src
    .split('\n')
    .filter(line => !line.trim().startsWith('//'))
    .join('\n');

  const articles = [];
  // Match object blocks: { ... title: "...", ... originalUrl: "...", ... type: "..." ... }
  const objectRegex = /\{[^}]*?title:\s*"([^"]+)"[^}]*?originalUrl:\s*"([^"]+)"[^}]*?type:\s*"([^"]+)"[^}]*?\}/gs;
  
  let match;
  while ((match = objectRegex.exec(cleaned)) !== null) {
    const url = match[2];
    // Skip placeholder URLs
    if (url.startsWith('https://example.com')) continue;
    articles.push({ title: match[1], originalUrl: url, type: match[3] });
  }
  
  return articles;
}

/**
 * Fetch URL and extract readable content
 */
async function fetchArticleContent(url, title) {
  console.log(`  📥 Fetching: ${url}`);
  
  const response = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Accept': 'text/html,application/xhtml+xml',
      'Accept-Language': 'en-US,en;q=0.9',
    },
    redirect: 'follow',
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }

  const html = await response.text();
  const root = parse(html);

  // ─── Extract main content ───
  const selectors = [
    'article .entry-content',
    'article .post-content', 
    'article .article-body',
    '.entry-content',
    '.post-content',
    '.article-body',
    '.story-content',
    '.article-content',
    '.main-content',
    '#content',
    'article',
    '[role="main"]',
    'main',
    '.content',
    '#main',
    'body',
  ];

  let contentNode = null;
  for (const selector of selectors) {
    contentNode = root.querySelector(selector);
    if (contentNode) {
      console.log(`    ↳ Content extracted via: ${selector}`);
      break;
    }
  }

  if (!contentNode) {
    throw new Error('Could not find any content on the page');
  }

  // ─── Remove unwanted elements ───
  const removeSelectors = [
    'script', 'style', 'noscript', 'nav', 'header', 'footer', 
    '.sidebar', '.comments', '.social-share', '.related-posts',
    '.advertisement', '.ad', '.ads', 'iframe', '.newsletter',
    '.breadcrumb', '.breadcrumbs', '.pagination', 'form',
    '.share-buttons', '.author-box', '.tags', '.categories',
    '[class*="social"]', '[class*="share"]', '[class*="comment"]',
    '[class*="sidebar"]', '[class*="widget"]', '[class*="popup"]',
    '[class*="modal"]', '[class*="cookie"]', '[class*="banner"]',
  ];
  for (const sel of removeSelectors) {
    try {
      contentNode.querySelectorAll(sel).forEach(el => el.remove());
    } catch { /* ignore invalid selectors */ }
  }

  let contentHtml = contentNode.innerHTML.trim();
  
  // Clean up
  contentHtml = contentHtml
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/\n\s*\n\s*\n/g, '\n\n')
    .trim();

  // ─── Extract metadata ───
  const metaDesc = root.querySelector('meta[name="description"]');
  const ogImage = root.querySelector('meta[property="og:image"]');
  const timeEl = root.querySelector('time[datetime]');

  return {
    title,
    content: contentHtml,
    description: metaDesc?.getAttribute('content') || '',
    image: ogImage?.getAttribute('content') || '',
    publishedDate: timeEl?.getAttribute('datetime') || '',
    fetchedAt: new Date().toISOString(),
    originalUrl: url,
  };
}

// ─── Main ───
async function main() {
  console.log('\n📰 Article Fetcher\n');

  const articles = parseArticlesFromSource();
  const articleItems = articles.filter(a => a.type === 'article');
  const forceRefetch = process.argv.includes('--force');

  if (articleItems.length === 0) {
    console.log('No articles of type "article" found. Nothing to fetch.');
    return;
  }

  console.log(`Found ${articleItems.length} article(s) to process:\n`);

  let fetched = 0, skipped = 0, failed = 0;

  for (const article of articleItems) {
    const slug = toSlug(article.title);
    const cachePath = resolve(CACHE_DIR, `${slug}.json`);

    if (existsSync(cachePath) && !forceRefetch) {
      console.log(`  ⏩ Skipped (cached): ${article.title}`);
      skipped++;
      continue;
    }

    try {
      const data = await fetchArticleContent(article.originalUrl, article.title);
      writeFileSync(cachePath, JSON.stringify(data, null, 2), 'utf-8');
      console.log(`  ✅ Cached: ${article.title} → article-cache/${slug}.json\n`);
      fetched++;
    } catch (err) {
      console.error(`  ❌ Failed: ${article.title} — ${err.message}\n`);
      failed++;
    }
  }

  console.log(`\n📊 Summary: ${fetched} fetched, ${skipped} skipped, ${failed} failed`);
  console.log(`📁 Cache: public/article-cache/\n`);

  if (failed > 0) {
    process.exitCode = 0; // Don't fail the build
    console.log('⚠️  Failed articles will show a "not cached" fallback with a link to the original.\n');
  }
}

main().catch(console.error);
