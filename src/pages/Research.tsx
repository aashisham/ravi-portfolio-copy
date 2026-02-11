import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ExternalLink, BookOpen } from 'lucide-react';

export default function Research() {
  const researchPapers = [
     {
      title: "Anxiety disorders among people with epilepsy",
      source: "33rd International Epilepsy Conference",
      type: "Research Paper",
      link: "https://www.researchgate.net/publication/340377938_Anxiety_disorders_among_people_with_epilepsy_in_various_out-patients_at_Tribhuvan_University_Teaching_Hospital",
      description: "A clinical study assessing the prevalence of anxiety disorders among epilepsy out-patients.",
      date: "2019"
    },
    {
      title: "Quality of Media Reporting of Suicide in Nepal",
      source: "Psychiarty Journal 2022",
      type: "Research Paper",
      link: "https://www.researchgate.net/publication/361812896_Quality_of_Media_Reporting_of_Suicide_in_Nepal",
      description: "Assessing the quality of media reporting of suicide in Nepal.",
      date: "2022"
    },
  ];

  const articles = [
    {
      title: "Behind the Inattention",
      source: "My Republica",
      type: "Article",
      link: "https://myrepublica.nagariknetwork.com/news/behind-the-inattention",
      description: "Exploring the complexities of ADHD and inattention issues in the modern world.",
      date: "2017"
    },
  ];

  return (
    <div className="bg-cream min-h-screen pb-20">
      {/* Header — watercolor wash */}
      <section className="relative overflow-hidden py-16">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-[500px] h-[400px] bg-gradient-to-br from-sage/20 via-svc-green/15 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-[400px] h-[300px] bg-gradient-to-tl from-svc-pink/15 to-transparent rounded-full blur-3xl"></div>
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

        {/* Research Papers Section */}
        <div className="mb-16">
            <h2 className="text-xl font-serif font-bold text-text-heading mb-6 border-l-4 border-accent pl-4">Published Research</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {researchPapers.map((paper, index) => (
                <Card key={index} hoverEffect className="h-full flex flex-col p-6 border-l-4 border-l-accent">
                <div className="flex items-start justify-between mb-3">
                    <div className="bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-sans font-bold uppercase tracking-wider">
                        {paper.type}
                    </div>
                    <span className="text-text-light text-xs font-sans">{paper.date}</span>
                </div>
                <h3 className="text-base font-serif font-bold text-text-heading mb-2 line-clamp-2">{paper.title}</h3>
                <p className="text-xs font-sans font-medium text-sage-dark mb-3">{paper.source}</p>
                <p className="text-xs text-text-body font-sans leading-relaxed mb-5 flex-grow">{paper.description}</p>
                <a href={paper.link} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" fullWidth className="text-sm group">
                        Read on ResearchGate <ExternalLink size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                </a>
                </Card>
            ))}
            </div>
        </div>

        {/* Articles & Community Section */}
        <div>
            <h2 className="text-xl font-serif font-bold text-text-heading mb-6 border-l-4 border-sage pl-4">Articles & Community</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article, index) => (
                <Card key={index} hoverEffect className="h-full flex flex-col p-6 border-l-4 border-l-sage">
                <div className="flex items-start justify-between mb-3">
                    <div className="bg-sage/15 text-accent px-3 py-1 rounded-full text-xs font-sans font-bold uppercase tracking-wider">
                        {article.type}
                    </div>
                    <span className="text-text-light text-xs font-sans">{article.date}</span>
                </div>
                <h3 className="text-base font-serif font-bold text-text-heading mb-2 line-clamp-2">{article.title}</h3>
                <p className="text-xs font-sans font-medium text-sage-dark mb-3">{article.source}</p>
                <p className="text-xs text-text-body font-sans leading-relaxed mb-5 flex-grow">{article.description}</p>
                <a href={article.link} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" fullWidth className="text-sm group">
                        Read More <ExternalLink size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                </a>
                </Card>
            ))}
            </div>
        </div>

      </div>
    </div>
  );
}
