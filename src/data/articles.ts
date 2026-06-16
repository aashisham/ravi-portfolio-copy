import raviConference from '../assets/ravi_conference.jpg';
import raviConferenceFull from '../assets/ravi_conference_full.jpg';

// ─────────────────────────────────────────────────────
// ARTICLES DATA — Single source of truth
// ─────────────────────────────────────────────────────
//
// TWO TYPES:
//
//   type: "research"  → Opens in NEW TAB (external link to ResearchGate etc.)
//   type: "article"   → Embedded on YOUR SITE at /articles/<slug>
//
// For "article" type, run: npm run fetch-articles
// This fetches the content and caches it locally so it displays on your site.
//
// To add a new article:
//   1. Add an entry below with type "article"
//   2. Run: npm run fetch-articles
//   3. The article is now readable at /articles/<slug>
//
// To add a new research paper:
//   1. Add an entry below with type "research"
//   2. "Read More" will open the originalUrl in a new tab
//
// ─────────────────────────────────────────────────────

export interface Article {
  title: string;
  originalUrl: string;
  image: string;
  description: string;
  source: string;
  date: string;
  type: 'article' | 'research';
}

/** Convert a title to a URL-safe slug */
export function toSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

/** Get an article by its slug */
export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => toSlug(a.title) === slug);
}

export const articles: Article[] = [
  // ══════════════════════════════════════
  // RESEARCH PAPERS (open in new tab)
  // ══════════════════════════════════════
  {
    title: "Anxiety disorders among people with epilepsy",
    originalUrl: "https://www.researchgate.net/publication/340377938_Anxiety_disorders_among_people_with_epilepsy_in_various_out-patients_at_Tribhuvan_University_Teaching_Hospital",
    image: raviConference,
    description: "A clinical study assessing the prevalence of anxiety disorders among epilepsy out-patients.",
    source: "33rd International Epilepsy Conference",
    date: "2019",
    type: "research",
  },
  {
    title: "Quality of Media Reporting of Suicide in Nepal",
    originalUrl: "https://www.researchgate.net/publication/361812896_Quality_of_Media_Reporting_of_Suicide_in_Nepal",
    image: raviConferenceFull,
    description: "Assessing the quality of media reporting of suicide in Nepal.",
    source: "Psychiatry Journal 2022",
    date: "2022",
    type: "research",
  },

  // ══════════════════════════════════════
  // ARTICLES (embedded on your site)
  // After adding, run: npm run fetch-articles
  // ══════════════════════════════════════
  {
    title: "Behind the Inattention",
    originalUrl: "https://myrepublica.nagariknetwork.com/news/behind-the-inattention",
    image: raviConference,
    description: "Exploring the complexities of ADHD and inattention issues in the modern world.",
    source: "My Republica",
    date: "2017",
    type: "article",
  },
  {
    title: "Mental Health Awareness in Communities",
    originalUrl: "https://myrepublica.nagariknetwork.com/news/behind-the-inattention",
    image: raviConferenceFull,
    description: "Efforts to destigmatize mental illness through community outreach.",
    source: "Community Outreach",
    date: "2023",
    type: "article",
  },
    {
    title: "Mental Health Awareness in Communities and all test",
    originalUrl: "https://kathmandupost.com/money/2026/04/27/let-the-ice-wall-melt-no-safe-way-up-everest-yet",
    image: raviConferenceFull,
    description: "Efforts to destigmatize mental illness through community outreach.",
    source: "Community Outreach",
    date: "2023",
    type: "article",
  },

  // ─── ADD NEW ENTRIES BELOW ───
  // {
  //   title: "Your Article Title",
  //   originalUrl: "https://example.com/article",
  //   image: raviConference,
  //   description: "Brief description.",
  //   source: "Publication Name",
  //   date: "2024",
  //   type: "article",   // ← "article" = embedded, "research" = new tab
  // },
];
