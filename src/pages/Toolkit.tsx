import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Loader2, ClipboardCheck, ArrowRight } from 'lucide-react';
import { getScreeningTools } from '../services/content/toolsService';
import { Seo } from '../components/Seo';
import type { Tool } from '../types/content';

export default function Toolkit() {
  const [tools, setTools] = useState<Tool[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getScreeningTools().then((t) => {
      setTools(t);
      setLoading(false);
    });
  }, []);

  return (
    <div className="bg-cream min-h-screen pb-20">
      <Seo title="Self-Help Toolkit" path="/selfhelp" description="Free, confidential mental-health self-screenings — quick questionnaires to help you understand how you're doing." />
      {/* Header — watercolor wash */}
      <section className="relative overflow-hidden py-16" style={{ background: 'linear-gradient(135deg, #FCF5FC 0%, #F8EEF8 40%, #FCF5FC 70%, #F8EEF8 100%)' }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-brand/30 via-brand-light/50 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-brand-light/40 via-brand/20 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] bg-brand/15 rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl font-serif font-bold text-accent mb-4">Self-Help Toolkit</h1>
          <p className="text-lg text-text-body max-w-2xl mx-auto font-sans">
            Free, confidential self-screenings to help you understand how you're doing. Not a diagnosis — a starting point.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {loading && (
          <div className="flex justify-center py-16"><Loader2 className="w-8 h-8 text-accent animate-spin" /></div>
        )}

        {!loading && tools.length === 0 && (
          <div className="text-center py-20 text-text-light font-sans">
            <ClipboardCheck className="w-10 h-10 mx-auto mb-3 opacity-40" />
            <p>No screenings available yet. Check back soon.</p>
          </div>
        )}

        {!loading && tools.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool) => (
              <Link
                key={tool.id}
                to={`/selfhelp/${tool.slug}`}
                className="group bg-white rounded-xl p-6 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-4 text-accent">
                  <ClipboardCheck size={24} />
                </div>
                <h2 className="text-lg font-serif font-bold text-text-heading mb-2 group-hover:text-accent transition-colors">{tool.title}</h2>
                {tool.description && (
                  <p className="text-sm text-text-body font-sans leading-relaxed mb-4 flex-grow">{tool.description}</p>
                )}
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-xs text-text-light font-sans">{tool.questions.length} question{tool.questions.length === 1 ? '' : 's'}</span>
                  <span className="text-sm text-accent font-sans font-medium inline-flex items-center group-hover:underline">
                    Start <ArrowRight className="ml-1 w-4 h-4" />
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
