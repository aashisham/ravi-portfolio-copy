import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, Loader2, ClipboardCheck } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { getServiceBySlug, type ServiceDetail as ServiceDetailData } from '../services/content/servicesService';
import { sanitizeHtml } from '../lib/sanitize';
import { articleLink } from '../lib/articleLink';
import { Seo } from '../components/Seo';

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [data, setData] = useState<ServiceDetailData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    getServiceBySlug(slug).then((res) => {
      setData(res);
      setLoading(false);
    });
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-cream">
        <Loader2 className="w-8 h-8 text-accent animate-spin mb-3" />
        <p className="text-sm text-text-body font-sans">Loading…</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-cream text-center px-4">
        <h1 className="text-4xl font-serif font-bold text-text-heading mb-4">Service Not Found</h1>
        <p className="text-text-body font-sans mb-6">This service doesn't exist or may have been moved.</p>
        <Link to="/services">
          <Button><ArrowLeft className="mr-2 w-4 h-4" /> Back to Services</Button>
        </Link>
      </div>
    );
  }

  const { service, articles, tools } = data;

  return (
    <div className="bg-cream min-h-screen pb-20">
      <Seo
        title={service.title}
        path={`/services/${service.slug}`}
        description={service.summary || undefined}
        image={service.hero_image || undefined}
      />
      {/* Header — watercolor wash */}
      <section className="relative overflow-hidden py-16" style={{ background: 'linear-gradient(135deg, #FCF5FC 0%, #F8EEF8 40%, #FCF5FC 70%, #F8EEF8 100%)' }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-brand/30 via-brand-light/50 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-brand-light/40 via-brand/20 to-transparent rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <Link to="/services" className="inline-flex items-center text-sm text-text-light hover:text-accent font-sans mb-4 transition-colors">
            <ArrowLeft className="mr-2 w-4 h-4" /> All Services
          </Link>
          <h1 className="text-4xl font-serif font-bold text-text-heading mb-3">{service.title}</h1>
          {service.summary && (
            <p className="text-lg text-text-body max-w-2xl font-sans">{service.summary}</p>
          )}
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main body */}
          <div className="lg:col-span-2">
            {service.hero_image && (
              <figure className="mb-8">
                <img src={service.hero_image} alt={service.image_alt || service.title} className="rounded-2xl shadow-card w-full object-cover h-64" />
                {service.image_caption && (
                  <figcaption className="mt-2 text-sm text-text-light font-sans italic text-center">{service.image_caption}</figcaption>
                )}
              </figure>
            )}
            {service.body && (
              <div
                className="article-body prose prose-sm max-w-none font-sans text-text-body leading-relaxed
                  [&_h2]:text-lg [&_h2]:font-serif [&_h2]:font-bold [&_h2]:text-text-heading [&_h2]:mt-6 [&_h2]:mb-3
                  [&_p]:mb-4 [&_p]:text-base [&_p]:leading-relaxed
                  [&_a]:text-accent [&_a]:underline
                  [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:my-4 [&_ul]:space-y-1"
                dangerouslySetInnerHTML={{ __html: sanitizeHtml(service.body) }}
              />
            )}

            <div className="mt-10">
              <Link to="/contact">
                <Button>Book Consultation <ArrowRight className="ml-2 w-4 h-4" /></Button>
              </Link>
            </div>
          </div>

          {/* Sidebar — related articles */}
          <aside className="lg:col-span-1">
            {articles.length > 0 && (
              <Card className="p-6">
                <h2 className="text-lg font-serif font-bold text-text-heading mb-4 border-l-4 border-sage pl-3">
                  Related Articles
                </h2>
                <div className="space-y-5">
                  {articles.map((a) => (
                    <div key={a.id} className="pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                      <h3 className="text-sm font-serif font-bold text-text-heading mb-1 line-clamp-2">{a.title}</h3>
                      {a.description && (
                        <p className="text-xs text-text-body font-sans leading-relaxed line-clamp-2 mb-2">{a.description}</p>
                      )}
                      {(() => {
                        const link = articleLink(a);
                        return link.external ? (
                          <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-xs text-accent font-sans font-medium hover:underline inline-flex items-center">
                            Read More <ExternalLink className="ml-1 w-3 h-3" />
                          </a>
                        ) : (
                          <Link to={link.href} className="text-xs text-accent font-sans font-medium hover:underline inline-flex items-center">
                            Read More <ArrowRight className="ml-1 w-3 h-3" />
                          </Link>
                        );
                      })()}
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </aside>
        </div>

        {/* Related tools — at the bottom */}
        {tools.length > 0 && (
          <div className="mt-16">
            <h2 className="text-xl font-serif font-bold text-text-heading mb-6 border-l-4 border-accent pl-4">
              Related Tools
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tools.map((t) => (
                <Card key={t.id} hoverEffect className="h-full flex flex-col p-6">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-4 text-accent">
                    <ClipboardCheck size={24} />
                  </div>
                  <h3 className="text-base font-serif font-bold text-text-heading mb-2">{t.title}</h3>
                  {t.description && (
                    <p className="text-xs text-text-body font-sans leading-relaxed mb-5 flex-grow">{t.description}</p>
                  )}
                  {t.route && (
                    <Link to={t.route}>
                      <Button variant="outline" fullWidth className="text-sm">Take Assessment</Button>
                    </Link>
                  )}
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
