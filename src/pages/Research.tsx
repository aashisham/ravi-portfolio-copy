import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ExternalLink, BookOpen, ArrowRight, Clock, Loader2 } from 'lucide-react';
import { getArticles, getBlogPosts, getNewsAndArticles } from '../services/content/articlesService';
import { readingTimeMinutes } from '../lib/readingTime';
import { Seo } from '../components/Seo';
import type { Article } from '../types/content';

function blogDate(post: Article): string {
  if (post.published_at) {
    return new Date(post.published_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
  }
  return post.date || '';
}

export default function Research() {
  const [researchPapers, setResearchPapers] = useState<Article[]>([]);
  const [blogPosts, setBlogPosts] = useState<Article[]>([]);
  const [communityArticles, setCommunityArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getArticles('research'), getBlogPosts(), getNewsAndArticles()]).then(([r, b, a]) => {
      setResearchPapers(r);
      setBlogPosts(b);
      setCommunityArticles(a);
      setLoading(false);
    });
  }, []);

  return (
    <div className="bg-cream min-h-screen pb-20">
      <Seo title="Research & Articles" path="/research" description="Published research and public writing on mental health by Dr. Ravi Raj Timasina." />
      {/* Header — watercolor wash */}
      <section className="relative overflow-hidden py-16" style={{ background: 'linear-gradient(135deg, #FCF5FC 0%, #F8EEF8 40%, #FCF5FC 70%, #F8EEF8 100%)' }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-brand/30 via-brand-light/50 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-brand-light/40 via-brand/20 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] bg-brand/15 rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl font-serif font-bold text-text-heading mb-4">Research & Articles</h1>
          <p className="text-lg text-text-body max-w-2xl mx-auto font-sans">
            Contributing to mental health awareness through evidence-based research and public writing.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ResearchGate Profile Section */}
        <Card className="p-8 mb-16 border-l-4 border-l-[#00ccbb]">
             <div className="flex flex-col md:flex-row items-center gap-6">
                 <div className="w-14 h-14 bg-[#E6FAF8] rounded-full flex items-center justify-center text-[#00ccbb] flex-shrink-0">
                     <BookOpen size={28} />
                 </div>
                 <div className="flex-grow text-center md:text-left">
                     <h2 className="text-xl font-serif font-bold text-text-heading mb-1">Scientific Contributions</h2>
                     <p className="text-sm text-text-body font-sans">
                         Explore my academic journey and research findings on ResearchGate.
                     </p>
                 </div>
                 <a href="https://www.researchgate.net/profile/Ravi-Timasina" target="_blank" rel="noopener noreferrer">
                    <Button className="bg-[#00ccbb] hover:bg-[#00a396] text-white border-transparent text-sm">
                        View ResearchGate Profile <ExternalLink size={14} className="ml-2" />
                    </Button>
                 </a>
             </div>
        </Card>

        {loading && (
          <div className="flex justify-center py-16"><Loader2 className="w-8 h-8 text-accent animate-spin" /></div>
        )}

        {/* Blog Section */}
        {!loading && blogPosts.length > 0 && (
        <div className="mb-16">
            <h2 className="text-xl font-serif font-bold text-text-heading mb-6 border-l-4 border-brand pl-4">Blog</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
                <Card key={post.id} hoverEffect className="h-full flex flex-col overflow-hidden">
                {post.image && (
                    <div className="aspect-[16/9] overflow-hidden">
                        <img src={post.image} alt={post.image_alt || post.title} className="w-full h-full object-cover" />
                    </div>
                )}
                <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-center justify-between mb-3">
                        <div className="bg-brand/15 text-accent px-3 py-1 rounded-full text-xs font-sans font-bold uppercase tracking-wider">
                            Blog
                        </div>
                        <span className="text-text-light text-xs font-sans inline-flex items-center gap-1">
                            <Clock size={12} /> {readingTimeMinutes(post.body)} min
                        </span>
                    </div>
                    <h3 className="text-base font-serif font-bold text-text-heading mb-2 line-clamp-2">{post.title}</h3>
                    <p className="text-xs font-sans font-medium text-sage-dark mb-3">{post.author || 'Dr. Ravi Raj Timasina'}{blogDate(post) ? ` · ${blogDate(post)}` : ''}</p>
                    <p className="text-xs text-text-body font-sans leading-relaxed line-clamp-3 mb-5 flex-grow">{post.description}</p>
                    <Link to={`/blog/${post.slug}`}>
                        <Button variant="outline" fullWidth className="text-sm group">
                            Read Post <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </Link>
                </div>
                </Card>
            ))}
            </div>
        </div>
        )}

        {/* Research Papers Section */}
        {!loading && researchPapers.length > 0 && (
        <div className="mb-16">
            <h2 className="text-xl font-serif font-bold text-text-heading mb-6 border-l-4 border-accent pl-4">Published Research</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {researchPapers.map((paper, index) => (
                <Card key={index} hoverEffect className="h-full flex flex-col p-6 border-l-4 border-l-accent">
                <div className="flex items-start justify-between mb-3">
                    <div className="bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-sans font-bold uppercase tracking-wider">
                        Research
                    </div>
                    <span className="text-text-light text-xs font-sans">{paper.date}</span>
                </div>
                <h3 className="text-base font-serif font-bold text-text-heading mb-2 line-clamp-2">{paper.title}</h3>
                <p className="text-xs font-sans font-medium text-sage-dark mb-3">{paper.source}</p>
                <p className="text-xs text-text-body font-sans leading-relaxed mb-5 flex-grow">{paper.description}</p>
                <a href={paper.original_url ?? '#'} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" fullWidth className="text-sm group">
                        Read on {paper.source} <ExternalLink size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                </a>
                </Card>
            ))}
            </div>
        </div>
        )}

        {/* Articles & News Section — temporarily hidden (kept for later, do not remove)
        {!loading && communityArticles.length > 0 && (
        <div>
            <h2 className="text-xl font-serif font-bold text-text-heading mb-6 border-l-4 border-sage pl-4">Articles & News</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {communityArticles.map((article) => (
                <Card key={article.id} hoverEffect className="h-full flex flex-col p-6 border-l-4 border-l-sage">
                <div className="flex items-start justify-between mb-3">
                    <div className="bg-sage/15 text-accent px-3 py-1 rounded-full text-xs font-sans font-bold uppercase tracking-wider">
                        {article.type === 'news' ? 'News' : 'Article'}
                    </div>
                    <span className="text-text-light text-xs font-sans">{article.date}</span>
                </div>
                <h3 className="text-base font-serif font-bold text-text-heading mb-2 line-clamp-2">{article.title}</h3>
                <p className="text-xs font-sans font-medium text-sage-dark mb-3">{article.source}</p>
                <p className="text-xs text-text-body font-sans leading-relaxed mb-5 flex-grow">{article.description}</p>
                <a href={article.original_url ?? '#'} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" fullWidth className="text-sm group">
                        Read{article.source ? ` on ${article.source}` : ' Article'} <ExternalLink size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                </a>
                </Card>
            ))}
            </div>
        </div>
        )}
        */}

        {!loading && researchPapers.length === 0 && blogPosts.length === 0 && communityArticles.length === 0 && (
          <p className="text-center text-text-light font-sans py-10">No publications yet. Check back soon.</p>
        )}

      </div>
    </div>
  );
}
