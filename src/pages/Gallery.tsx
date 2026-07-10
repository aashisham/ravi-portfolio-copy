import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Camera, X, Loader2 } from 'lucide-react';
import { getEvents } from '../services/content/eventsService';
import { Seo } from '../components/Seo';
import type { EventItem } from '../types/content';

export default function Gallery() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState<{ src: string; caption: string; alt: string } | null>(null);
  const location = useLocation();

  useEffect(() => {
    getEvents().then((e) => {
      // Only events that actually have photos.
      setEvents(e.filter((ev) => (ev.photos?.length ?? 0) > 0));
      setLoading(false);
    });
  }, []);

  // After events render, scroll to the event referenced by the URL hash
  // (e.g. /gallery#event-<id> from the homepage Social Events strip).
  useEffect(() => {
    if (loading || !location.hash) return;
    const el = document.getElementById(location.hash.slice(1));
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [loading, location.hash, events.length]);

  return (
    <div className="bg-cream min-h-screen pb-20">
      <Seo title="Photo Gallery" path="/gallery" description="Moments from community events, workshops, and mental-health awareness programs." />
      {/* Header — watercolor wash */}
      <section className="relative overflow-hidden py-16" style={{ background: 'linear-gradient(135deg, #FCF5FC 0%, #F8EEF8 40%, #FCF5FC 70%, #F8EEF8 100%)' }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-brand/30 via-brand-light/50 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-brand-light/40 via-brand/20 to-transparent rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl font-serif font-bold text-text-heading mb-4">Photo Gallery</h1>
          <p className="text-lg text-text-body max-w-2xl mx-auto font-sans">
            Moments from community events, workshops, and awareness programs.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {loading ? (
          <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 text-accent animate-spin" /></div>
        ) : events.length === 0 ? (
          <div className="text-center py-20 text-text-light font-sans">
            <Camera className="w-10 h-10 mx-auto mb-3 opacity-40" />
            <p>No event photos yet. Check back soon.</p>
          </div>
        ) : (
          <div className="space-y-14">
            {events.map((event) => (
              <div key={event.id} id={`event-${event.id}`} className="scroll-mt-28">
                <div className="flex items-baseline justify-between mb-5 border-l-4 border-accent pl-4">
                  <h2 className="text-xl font-serif font-bold text-text-heading">{event.title}</h2>
                  {event.event_date && (
                    <span className="text-sm text-text-light font-sans">
                      {new Date(event.event_date).toLocaleDateString(undefined, { year: 'numeric', month: 'long' })}
                    </span>
                  )}
                </div>
                {event.description && (
                  <p className="text-sm text-text-body font-sans mb-5 max-w-3xl">{event.description}</p>
                )}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {event.photos!.map((photo) => (
                    <button
                      key={photo.id}
                      onClick={() => setLightbox({ src: photo.image_url, caption: photo.caption || event.title, alt: photo.alt_text || photo.caption || event.title })}
                      className="aspect-[4/3] rounded-xl overflow-hidden shadow-soft relative group"
                    >
                      <img src={photo.image_url} alt={photo.alt_text || photo.caption || event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      {photo.caption && (
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent p-3 pt-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <p className="text-white text-xs font-sans truncate text-left">{photo.caption}</p>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setLightbox(null)}
        >
          <button className="absolute top-5 right-5 text-white/80 hover:text-white" aria-label="Close">
            <X size={28} />
          </button>
          <figure className="max-w-4xl max-h-[85vh]" onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.src} alt={lightbox.alt} className="max-h-[80vh] w-auto rounded-lg" />
            {lightbox.caption && <figcaption className="text-white/80 text-sm font-sans text-center mt-3">{lightbox.caption}</figcaption>}
          </figure>
        </div>
      )}
    </div>
  );
}
