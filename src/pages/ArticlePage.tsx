import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink, Loader2, AlertCircle, ClipboardCheck, Stethoscope } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getArticleBySlug, getArticleRelations } from '../services/content/articlesService';
import type { Article, Tool, Service } from '../types/content';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { sanitizeHtml } from '../lib/sanitize';
import { Seo } from '../components/Seo';

interface CachedArticle {
  title: string;
  content: string;
  description: string;
  image: string;
  publishedDate: string;
  fetchedAt: string;
  originalUrl: string;
}

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const [article, setArticle] = useState<Article | null>(null);
  // Rendered HTML — from the DB `body`, or the legacy cache file as fallback.
  const [bodyHtml, setBodyHtml] = useState<string | null>(null);
  const [publishedDate, setPublishedDate] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [relatedTools, setRelatedTools] = useState<Tool[]>([]);
  const [relatedServices, setRelatedServices] = useState<Service[]>([]);

  useEffect(() => {
    if (!slug) return;
    let cancelled = false;

    setLoading(true);
    setError(null);
    setNotFound(false);

    getArticleBySlug(slug).then(async (found) => {
      if (cancelled) return;
      if (!found) {
        setNotFound(true);
        setLoading(false);
        return;
      }
      setArticle(found);
      getArticleRelations(found.id).then(({ tools, services }) => {
        if (cancelled) return;
        setRelatedTools(tools);
        setRelatedServices(services);
      });

      // Prefer the DB body (authored in admin).
      if (found.body && found.body.trim()) {
        setBodyHtml(found.body);
        setLoading(false);
        return;
      }

      // Fallback: legacy cached JSON in /public/article-cache.
      try {
        const res = await fetch(`/article-cache/${slug}.json`);
        if (!res.ok) throw new Error('not-cached');
        const data: CachedArticle = await res.json();
        if (cancelled) return;
        setBodyHtml(data.content);
        setPublishedDate(data.publishedDate || null);
      } catch {
        if (!cancelled) setError('not-cached');
      } finally {
        if (!cancelled) setLoading(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  // ─── 404: Article not found in data ───
  if (notFound || (!loading && !article)) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-cream text-center px-4">
        <h1 className="text-4xl font-serif font-bold text-text-heading mb-4">Article Not Found</h1>
        <p className="text-text-body font-sans mb-6">
          The article you're looking for doesn't exist or may have been moved.
        </p>
        <Link to="/research">
          <Button><ArrowLeft className="mr-2 w-4 h-4" /> Back to Articles</Button>
        </Link>
      </div>
    );
  }

  // ─── Blog posts now live at /blog/:slug — redirect old links ───
  if (article && article.type === 'blog') {
    return <Navigate to={`/blog/${article.slug}`} replace />;
  }

  // ─── Still resolving the article record ───
  if (!article) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-cream">
        <Loader2 className="w-8 h-8 text-accent animate-spin mb-3" />
        <p className="text-sm text-text-body font-sans">Loading article...</p>
      </div>
    );
  }

  return (
    <div className="bg-cream min-h-screen">
      <Seo
        title={article.title}
        path={`/articles/${article.slug}`}
        description={article.description || undefined}
        image={article.image || undefined}
        imageAlt={article.image_alt || article.title}
        type="article"
      />
      {/* ─── Sticky Article Header ─── */}
      <div className="bg-white border-b border-gray-200 sticky top-[64px] z-30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <Link
                to="/research"
                className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-text-light hover:text-accent hover:border-accent transition-colors flex-shrink-0"
              >
                <ArrowLeft className="w-4 h-4" />
              </Link>
              <div className="min-w-0">
                <h1 className="text-sm font-serif font-bold text-text-heading truncate">
                  {article.title}
                </h1>
                <p className="text-[10px] text-text-light font-sans">
                  {article.source} · {article.date}
                </p>
              </div>
            </div>
            <a href={article.original_url ?? '#'} target="_blank" rel="noopener noreferrer" className="flex-shrink-0">
              <Button variant="outline" className="text-xs px-3 py-1.5">
                View Original <ExternalLink className="ml-1.5 w-3 h-3" />
              </Button>
            </a>
          </div>
        </div>
      </div>

      {/* ─── Article Content ─── */}
      <div className="container mx-auto px-6 sm:px-10 lg:px-16 py-10 max-w-4xl">
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-accent animate-spin mb-3" />
            <p className="text-sm text-text-body font-sans">Loading article...</p>
          </div>
        )}

        {error && (
          <div className="bg-white rounded-xl p-8 shadow-soft text-center">
            <AlertCircle className="w-10 h-10 text-accent/50 mx-auto mb-4" />
            <h2 className="text-xl font-serif font-bold text-text-heading mb-3">
              Full Article Not Available Yet
            </h2>
            <p className="text-sm text-text-body font-sans mb-6 max-w-md mx-auto">
              The full text for this article hasn't been added yet. You can read the original at the source below.
            </p>
            <a href={article.original_url ?? '#'} target="_blank" rel="noopener noreferrer">
              <Button>
                Read on {article.source} <ExternalLink className="ml-2 w-4 h-4" />
              </Button>
            </a>
          </div>
        )}

        {bodyHtml && !loading && (
          <article className="bg-white rounded-xl shadow-soft overflow-hidden">
            <div className="p-8 md:p-12 lg:p-14">
              {/* Title */}
              <h1 className="text-2xl md:text-3xl font-serif font-bold text-text-heading mb-3 leading-tight">
                {article.title}
              </h1>

              {/* Meta */}
              <div className="flex items-center gap-3 text-xs text-text-light font-sans mb-6 pb-6 border-b border-gray-100">
                <span>{article.source}</span>
                <span>·</span>
                <span>{article.date}</span>
                {publishedDate && (
                  <>
                    <span>·</span>
                    <span>{new Date(publishedDate).toLocaleDateString()}</span>
                  </>
                )}
              </div>

              {/* Rendered content */}
              <div
                className="article-body prose prose-sm max-w-none
                  font-sans text-text-body leading-relaxed
                  [&_h1]:text-xl [&_h1]:font-serif [&_h1]:font-bold [&_h1]:text-text-heading [&_h1]:mt-8 [&_h1]:mb-4
                  [&_h2]:text-lg [&_h2]:font-serif [&_h2]:font-bold [&_h2]:text-text-heading [&_h2]:mt-6 [&_h2]:mb-3
                  [&_h3]:text-base [&_h3]:font-serif [&_h3]:font-semibold [&_h3]:text-text-heading [&_h3]:mt-5 [&_h3]:mb-2
                  [&_p]:mb-4 [&_p]:text-sm [&_p]:leading-relaxed
                  [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-2
                  [&_img]:hidden
                  [&_figure]:hidden
                  [&_blockquote]:border-l-4 [&_blockquote]:border-accent/30 [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-text-light [&_blockquote]:my-6
                  [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:my-4 [&_ul]:space-y-1
                  [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:my-4 [&_ol]:space-y-1
                  [&_li]:text-sm
                  [&_table]:w-full [&_table]:my-6 [&_table]:text-sm
                  [&_th]:bg-cream [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:font-semibold
                  [&_td]:px-3 [&_td]:py-2 [&_td]:border-b [&_td]:border-gray-100
                "
                dangerouslySetInnerHTML={{ __html: sanitizeHtml(bodyHtml) }}
              />

              {/* Footer */}
              <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between">
                <p className="text-xs text-text-light font-sans">
                  Originally published on {article.source}
                </p>
                <a href={article.original_url ?? '#'} target="_blank" rel="noopener noreferrer" className="text-xs text-accent font-sans hover:underline inline-flex items-center">
                  View Original <ExternalLink className="ml-1 w-3 h-3" />
                </a>
              </div>
            </div>
          </article>
        )}

        {/* Related services & tools — CTAs mapped in the admin panel */}
        {!loading && (relatedServices.length > 0 || relatedTools.length > 0) && (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedServices.length > 0 && (
              <Card className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Stethoscope className="w-5 h-5 text-accent" />
                  <h2 className="text-base font-serif font-bold text-text-heading">Related Services</h2>
                </div>
                <div className="space-y-3">
                  {relatedServices.map((s) => (
                    <Link key={s.id} to={`/services/${s.slug}`} className="block group">
                      <p className="text-sm font-serif font-bold text-text-heading group-hover:text-accent transition-colors">{s.title}</p>
                      {s.summary && <p className="text-xs text-text-body font-sans line-clamp-2">{s.summary}</p>}
                    </Link>
                  ))}
                </div>
                <Link to="/contact" className="inline-block mt-5">
                  <Button className="text-sm">Book a Consultation <ArrowRight className="ml-2 w-4 h-4" /></Button>
                </Link>
              </Card>
            )}

            {relatedTools.length > 0 && (
              <Card className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <ClipboardCheck className="w-5 h-5 text-accent" />
                  <h2 className="text-base font-serif font-bold text-text-heading">Helpful Tools</h2>
                </div>
                <div className="space-y-3">
                  {relatedTools.map((t) => (
                    <div key={t.id}>
                      <p className="text-sm font-serif font-bold text-text-heading">{t.title}</p>
                      {t.description && <p className="text-xs text-text-body font-sans line-clamp-2 mb-1">{t.description}</p>}
                      {t.route && (
                        <Link to={t.route} className="text-xs text-accent font-sans font-medium hover:underline inline-flex items-center">
                          Try it <ArrowRight className="ml-1 w-3 h-3" />
                        </Link>
                      )}
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
