import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Loader2, ArrowRight, Clock, PenLine } from 'lucide-react';
import { getBlogPosts } from '../services/content/articlesService';
import { readingTimeMinutes } from '../lib/readingTime';
import { Seo } from '../components/Seo';
import type { Article } from '../types/content';
import raviConference from '../assets/ravi_conference.jpg';

function formatDate(post: Article): string {
  if (post.published_at) {
    return new Date(post.published_at).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }
  return post.date || '';
}

export default function Blog() {
  const [posts, setPosts] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBlogPosts().then((p) => {
      setPosts(p);
      setLoading(false);
    });
  }, []);

  return (
    <div className="bg-cream min-h-screen pb-20">
      <Seo title="Blog" path="/blog" description="Reflections and writing on mental health, therapy, and well-being by Dr. Ravi Raj Timasina." />
      {/* Header — watercolor wash */}
      <section className="relative overflow-hidden py-16" style={{ background: 'linear-gradient(135deg, #FCF5FC 0%, #F8EEF8 40%, #FCF5FC 70%, #F8EEF8 100%)' }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-brand/30 via-brand-light/50 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-brand-light/40 via-brand/20 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] bg-brand/15 rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl font-serif font-bold text-accent mb-4">Blog</h1>
          <p className="text-lg text-text-body max-w-2xl mx-auto font-sans">
            Reflections and writing on mental health, therapy, and living well.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {loading && (
          <div className="flex justify-center py-16"><Loader2 className="w-8 h-8 text-accent animate-spin" /></div>
        )}

        {!loading && posts.length === 0 && (
          <div className="text-center py-20 text-text-light font-sans">
            <PenLine className="w-10 h-10 mx-auto mb-3 opacity-40" />
            <p>No blog posts yet. Check back soon.</p>
          </div>
        )}

        {!loading && posts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                className="group bg-white rounded-xl overflow-hidden shadow-soft hover:shadow-card transition-shadow flex flex-col"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <img
                    src={post.image ?? raviConference}
                    alt={post.image_alt || post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex flex-col flex-grow">
                  <div className="flex items-center gap-2 text-[11px] text-text-light font-sans mb-2">
                    <span>{formatDate(post)}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1"><Clock className="w-3 h-3" /> {readingTimeMinutes(post.body)} min read</span>
                  </div>
                  <h2 className="text-base font-serif font-bold text-text-heading mb-2 line-clamp-2 group-hover:text-accent transition-colors">{post.title}</h2>
                  {post.description && (
                    <p className="text-xs text-text-body font-sans leading-relaxed line-clamp-3 mb-4 flex-grow">{post.description}</p>
                  )}
                  <span className="text-xs text-accent font-sans font-medium group-hover:underline inline-flex items-center mt-auto">
                    Read Post <ArrowRight className="ml-1 w-3 h-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
