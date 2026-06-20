import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Loader2, Camera } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { getProgramBySlug, getProgramEvents } from '../services/content/programsService';
import type { Program, EventItem } from '../types/content';
import { sanitizeHtml } from '../lib/sanitize';
import { Seo } from '../components/Seo';

export default function ProgramDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [program, setProgram] = useState<Program | null>(null);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    setEvents([]);
    getProgramBySlug(slug).then((res) => {
      setProgram(res);
      setLoading(false);
      if (res) getProgramEvents(res.id).then(setEvents);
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

  if (!program) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-cream text-center px-4">
        <h1 className="text-4xl font-serif font-bold text-text-heading mb-4">Page Not Found</h1>
        <p className="text-text-body font-sans mb-6">This section doesn't exist or may have been moved.</p>
        <Link to="/about">
          <Button><ArrowLeft className="mr-2 w-4 h-4" /> Back to About</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-cream min-h-screen pb-20">
      <Seo
        title={program.title}
        path={`/about/${program.slug}`}
        description={program.summary || undefined}
        image={program.image || undefined}
      />
      {/* Header — watercolor wash */}
      <section className="relative overflow-hidden py-16" style={{ background: 'linear-gradient(135deg, #FCF5FC 0%, #F8EEF8 40%, #FCF5FC 70%, #F8EEF8 100%)' }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-brand/30 via-brand-light/50 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-brand-light/40 via-brand/20 to-transparent rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <Link to="/about" className="inline-flex items-center text-sm text-text-light hover:text-accent font-sans mb-4 transition-colors">
            <ArrowLeft className="mr-2 w-4 h-4" /> About
          </Link>
          <h1 className="text-4xl font-serif font-bold text-text-heading mb-3">{program.title}</h1>
          {program.summary && (
            <p className="text-lg text-text-body max-w-2xl font-sans">{program.summary}</p>
          )}
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-10 max-w-3xl">
        {program.image && (
          <figure className="mb-8">
            <img src={program.image} alt={program.image_alt || program.title} className="rounded-2xl shadow-card w-full object-cover h-72" />
            {program.image_caption && (
              <figcaption className="mt-2 text-sm text-text-light font-sans italic text-center">{program.image_caption}</figcaption>
            )}
          </figure>
        )}
        {program.body && (
          <div
            className="article-body prose prose-sm max-w-none font-sans text-text-body leading-relaxed
              [&_h2]:text-lg [&_h2]:font-serif [&_h2]:font-bold [&_h2]:text-text-heading [&_h2]:mt-6 [&_h2]:mb-3
              [&_p]:mb-4 [&_p]:text-base [&_p]:leading-relaxed
              [&_a]:text-accent [&_a]:underline
              [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:my-4 [&_ul]:space-y-1"
            dangerouslySetInnerHTML={{ __html: sanitizeHtml(program.body) }}
          />
        )}
        <div className="mt-10">
          <Link to="/contact">
            <Button>Get in Touch <ArrowRight className="ml-2 w-4 h-4" /></Button>
          </Link>
        </div>

        {/* Event galleries mapped to this program */}
        {events.filter((e) => (e.photos?.length ?? 0) > 0).length > 0 && (
          <div className="mt-16">
            <div className="flex items-center gap-3 mb-6">
              <Camera className="w-5 h-5 text-accent" />
              <h2 className="text-2xl font-serif font-bold text-text-heading">Event Highlights</h2>
            </div>
            <div className="space-y-10">
              {events
                .filter((e) => (e.photos?.length ?? 0) > 0)
                .map((event) => (
                  <div key={event.id}>
                    <div className="flex items-baseline justify-between mb-3">
                      <h3 className="text-lg font-serif font-bold text-text-heading">{event.title}</h3>
                      {event.event_date && (
                        <span className="text-sm text-text-light font-sans">
                          {new Date(event.event_date).toLocaleDateString(undefined, { year: 'numeric', month: 'long' })}
                        </span>
                      )}
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {event.photos!.map((photo) => (
                        <div key={photo.id} className="aspect-[4/3] rounded-xl overflow-hidden shadow-soft">
                          <img src={photo.image_url} alt={photo.alt_text || photo.caption || event.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
            </div>
            <div className="mt-8">
              <Link to="/gallery" className="text-sm text-accent font-sans font-medium hover:underline inline-flex items-center">
                View full gallery <ArrowRight className="ml-1 w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
