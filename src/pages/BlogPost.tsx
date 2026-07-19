import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Clock, Loader2, Stethoscope, ClipboardCheck } from 'lucide-react';
import { getBlogBySlug, getArticleRelations } from '../services/content/articlesService';
import { readingTimeMinutes } from '../lib/readingTime';
import { sanitizeHtml } from '../lib/sanitize';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Seo } from '../components/Seo';
import { ShareButtons } from '../components/ShareButtons';
import type { Article, Tool, Service } from '../types/content';

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [relatedTools, setRelatedTools] = useState<Tool[]>([]);
  const [relatedServices, setRelatedServices] = useState<Service[]>([]);

  useEffect(() => {
    if (!slug) return;
    let cancelled = false;
    setLoading(true);
    setNotFound(false);

    getBlogBySlug(slug).then((found) => {
      if (cancelled) return;
      if (!found) {
        setNotFound(true);
        setLoading(false);
        return;
      }
      setPost(found);
      setLoading(false);
      getArticleRelations(found.id).then(({ tools, services }) => {
        if (cancelled) return;
        setRelatedTools(tools);
        setRelatedServices(services);
      });
    });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (notFound || (!loading && !post)) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-cream text-center px-4">
        <h1 className="text-4xl font-serif font-bold text-text-heading mb-4">Post Not Found</h1>
        <p className="text-text-body font-sans mb-6">
          This blog post doesn't exist or may have been moved.
        </p>
        <Link to="/blog">
          <Button><ArrowLeft className="mr-2 w-4 h-4" /> Back to Blog</Button>
        </Link>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-cream">
        <Loader2 className="w-8 h-8 text-accent animate-spin mb-3" />
        <p className="text-sm text-text-body font-sans">Loading post...</p>
      </div>
    );
  }

  const author = post.author || 'Dr. Ravi Raj Timasina';
  const shareUrl = `${window.location.origin}/blog/${post.slug}`;
  const dateLabel = post.published_at
    ? new Date(post.published_at).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })
    : post.date || '';

  const blogJsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    ...(post.description ? { description: post.description } : {}),
    ...(post.image ? { image: post.image } : {}),
    ...(post.published_at ? { datePublished: post.published_at, dateModified: post.published_at } : {}),
    author: { '@type': 'Person', name: author },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${window.location.origin}/blog/${post.slug}` },
  };

  return (
    <div className="bg-cream min-h-screen">
      <Seo
        title={post.title}
        path={`/blog/${post.slug}`}
        description={post.description || undefined}
        image={post.image || undefined}
        imageAlt={post.image_alt || post.title}
        type="article"
        jsonLd={blogJsonLd}
      />

      {/* Sticky back bar */}
      <div className="bg-white border-b border-gray-200 sticky top-[64px] z-30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-text-light hover:text-accent transition-colors font-sans">
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 max-w-4xl">
        <article className="bg-white rounded-xl shadow-soft overflow-hidden">
          {post.image && (
            <figure>
              <img src={post.image} alt={post.image_alt || post.title} className="w-full max-h-[460px] object-cover" />
              {post.image_caption && (
                <figcaption className="px-8 pt-3 text-xs text-text-light font-sans italic text-center">{post.image_caption}</figcaption>
              )}
            </figure>
          )}

          <div className="p-8 md:p-12 lg:p-14">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-serif font-bold text-text-heading mb-4 leading-tight">
              {post.title}
            </h1>

            {/* Byline */}
            <div className="flex flex-wrap items-center gap-3 text-xs text-text-light font-sans mb-4">
              <span className="font-medium text-text-body">By {author}</span>
              {dateLabel && (<><span>·</span><span>{dateLabel}</span></>)}
              <span>·</span>
              <span className="inline-flex items-center gap-1"><Clock className="w-3 h-3" /> {readingTimeMinutes(post.body)} min read</span>
            </div>

            {/* Share (top) */}
            <div className="mb-8 pb-6 border-b border-gray-100">
              <ShareButtons url={shareUrl} title={post.title} />
            </div>

            {/* Body */}
            <div
              className="article-body"
              dangerouslySetInnerHTML={{ __html: sanitizeHtml(post.body ?? '') }}
            />

            {/* Tags */}
            {post.tags.length > 0 && (
              <div className="mt-8 pt-6 border-t border-gray-100 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="text-[11px] font-sans text-accent bg-accent/10 px-2.5 py-1 rounded-full">#{tag}</span>
                ))}
              </div>
            )}
          </div>
        </article>

        {/* Share (bottom) */}
        <div className="mt-10 pt-8 border-t border-gray-200 text-center">
          <p className="text-sm text-text-light font-sans mb-4">Share this article</p>
          <ShareButtons url={shareUrl} title={post.title} className="justify-center" />
        </div>

        {/* Related services & tools */}
        {(relatedServices.length > 0 || relatedTools.length > 0) && (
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
