import { useState, useEffect, useCallback } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { getFeaturedReviews, getGoogleReviewSummary } from '../services/content/miscContentService';
import type { Testimonial, GoogleReviewSummary } from '../types/content';

/** Google's multi-color "G" mark — used to attribute Google-sourced reviews. */
function GoogleG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path fill="#4285F4" d="M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.08-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17z" />
      <path fill="#34A853" d="M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46z" />
      <path fill="#FBBC05" d="M11.69 28.18C11.25 26.86 11 25.45 11 24s.25-2.86.69-4.18v-5.7H4.34C2.85 17.09 2 20.45 2 24s.85 6.91 2.34 9.88l7.35-5.7z" />
      <path fill="#EA4335" d="M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2 15.4 2 7.96 6.93 4.34 14.12l7.35 5.7c1.73-5.2 6.58-9.07 12.31-9.07z" />
    </svg>
  );
}

/** Star row with fractional fill (e.g. 4.7 → ~94% gold). */
function StarRating({ value, size = 16, className = '' }: { value: number; size?: number; className?: string }) {
  const pct = Math.max(0, Math.min(100, (value / 5) * 100));
  const row = (filled: boolean) => (
    <div className="inline-flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={size} className={filled ? 'fill-amber-400 text-amber-400' : 'text-gray-300'} />
      ))}
    </div>
  );
  return (
    <div className={`relative inline-flex ${className}`}>
      {row(false)}
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${pct}%` }}>
        {row(true)}
      </div>
    </div>
  );
}

export function ReviewsSection() {
  const [reviews, setReviews] = useState<Testimonial[]>([]);
  const [summary, setSummary] = useState<GoogleReviewSummary | null>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    getFeaturedReviews().then(setReviews);
    getGoogleReviewSummary().then(setSummary);
  }, []);

  const next = useCallback(
    () => setIndex((p) => (reviews.length ? (p + 1) % reviews.length : 0)),
    [reviews.length]
  );
  const prev = () => setIndex((p) => (reviews.length ? (p - 1 + reviews.length) % reviews.length : 0));

  useEffect(() => {
    if (reviews.length <= 1) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next, reviews.length]);

  if (reviews.length === 0) return null;

  return (
    <section className="py-14" style={{ background: 'linear-gradient(135deg, #FDF9FD 0%, #F8EEF8 50%, #FDF9FD 100%)' }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          {/* Aggregate Google badge → profile / read all reviews */}
          {summary && (
            <a
              href={summary.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-white rounded-full pl-4 pr-5 py-2.5 shadow-soft hover:shadow-card transition-shadow mb-8"
            >
              <GoogleG className="w-5 h-5" />
              <span className="text-text-heading font-sans font-bold text-sm">{summary.rating.toFixed(1)}</span>
              <StarRating value={summary.rating} />
              <span className="text-xs text-text-light font-sans">
                {summary.count > 0 ? `${summary.count} Google reviews` : 'on Google'}
              </span>
            </a>
          )}

          <h2 className="text-2xl md:text-3xl font-serif font-bold text-accent mb-8">What patients say</h2>

          {/* Rotating review card */}
          <div className="relative min-h-[240px]">
            {reviews.map((r, i) => (
              <div
                key={r.id}
                className={`transition-all duration-500 ${
                  index === i ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 absolute inset-0 pointer-events-none'
                }`}
              >
                <div className="bg-white rounded-2xl shadow-soft p-8 md:p-10">
                  {r.rating != null && <StarRating value={r.rating} className="mb-4" />}
                  <p className="text-lg md:text-xl font-serif italic text-text-heading leading-relaxed mb-6">“{r.quote}”</p>
                  <div className="flex items-center justify-center gap-3">
                    {r.avatar_url ? (
                      <img src={r.avatar_url} alt={r.author} className="w-10 h-10 rounded-full object-cover" />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-brand/15 text-brand flex items-center justify-center font-sans font-bold text-sm">
                        {r.author.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <div className="text-left">
                      <p className="text-sm font-sans font-semibold text-text-heading">{r.author}</p>
                      <p className="text-xs text-text-light font-sans inline-flex items-center gap-1.5">
                        {[r.location, r.review_date].filter(Boolean).join(' · ')}
                        {r.source === 'google' && (
                          <span className="inline-flex items-center gap-1">
                            {(r.location || r.review_date) && <span>·</span>}
                            <GoogleG className="w-3.5 h-3.5" /> Google
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Controls */}
          {reviews.length > 1 && (
            <div className="flex items-center justify-center gap-4 mt-6">
              <button onClick={prev} aria-label="Previous review" className="w-8 h-8 rounded-full border border-accent/30 flex items-center justify-center text-accent hover:bg-accent/10 transition-colors">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex gap-2">
                {reviews.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIndex(i)}
                    aria-label={`Go to review ${i + 1}`}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${index === i ? 'bg-accent w-5' : 'bg-accent/30 hover:bg-accent/50'}`}
                  />
                ))}
              </div>
              <button onClick={next} aria-label="Next review" className="w-8 h-8 rounded-full border border-accent/30 flex items-center justify-center text-accent hover:bg-accent/10 transition-colors">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Leave-a-review CTA → direct write dialog */}
          {summary?.review_url && (
            <div className="mt-8">
              <a
                href={summary.review_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-brand/15 text-sm font-sans font-medium text-text-heading shadow-soft hover:shadow-card hover:border-brand/30 transition-all"
              >
                <GoogleG className="w-4 h-4" /> Leave us a review
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
