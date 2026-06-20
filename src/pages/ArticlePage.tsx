/**
 * Legacy /articles/:slug resolver.
 *
 * The site no longer renders external content internally:
 *   • blog posts live at /blog/:slug      → redirect there
 *   • news + research are external refs    → redirect to the original source
 *   • anything else                        → "not available"
 *
 * Kept as a route purely so old bookmarks and inbound links don't 404.
 */
import { useParams, Link, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { ArrowLeft, ExternalLink, Loader2 } from 'lucide-react';
import { getArticleBySlug } from '../services/content/articlesService';
import { Button } from '../components/ui/Button';
import type { Article } from '../types/content';

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!slug) return;
    let cancelled = false;
    setLoading(true);
    setNotFound(false);

    getArticleBySlug(slug).then((found) => {
      if (cancelled) return;
      if (!found) {
        setNotFound(true);
        setLoading(false);
        return;
      }
      setArticle(found);
      setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  // External references (news / research) → send the visitor to the source.
  useEffect(() => {
    if (article && article.type !== 'blog' && article.original_url) {
      window.location.replace(article.original_url);
    }
  }, [article]);

  // Blog posts now live at their own route.
  if (article && article.type === 'blog') {
    return <Navigate to={`/blog/${article.slug}`} replace />;
  }

  // Not found, or an external ref with no URL to send the visitor to.
  if (notFound || (article && article.type !== 'blog' && !article.original_url)) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-cream text-center px-4">
        <h1 className="text-4xl font-serif font-bold text-text-heading mb-4">Article Not Available</h1>
        <p className="text-text-body font-sans mb-6">
          This article doesn't exist or may have been moved.
        </p>
        <Link to="/research">
          <Button><ArrowLeft className="mr-2 w-4 h-4" /> Back to Articles</Button>
        </Link>
      </div>
    );
  }

  // Resolving, or about to hand off to the external source.
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center bg-cream text-center px-4">
      <Loader2 className="w-8 h-8 text-accent animate-spin mb-4" />
      <p className="text-sm text-text-body font-sans mb-4">
        {loading ? 'Loading…' : 'Taking you to the original article…'}
      </p>
      {article?.original_url && (
        <a href={article.original_url} target="_blank" rel="noopener noreferrer">
          <Button variant="outline" className="text-sm">
            Continue to {article.source || 'source'} <ExternalLink className="ml-2 w-4 h-4" />
          </Button>
        </a>
      )}
    </div>
  );
}
