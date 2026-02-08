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
    <div className="bg-neutral-bg min-h-screen pb-20">
      {/* Header */}
      <section className="bg-secondary text-text-main py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold font-sans mb-4 text-text-main">Research & Articles</h1>
          <p className="text-xl text-text-main/80 max-w-2xl mx-auto font-serif">
            Contributing to mental health awareness through evidence-based research and public writing.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        
        {/* ResearchGate Profile Section */}
        <Card className="p-8 mb-16 border-t-4 border-t-secondary">
             <div className="flex flex-col md:flex-row items-center gap-6">
                 <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 flex-shrink-0">
                     <BookOpen size={32} />
                 </div>
                 <div className="flex-grow text-center md:text-left">
                     <h2 className="text-2xl font-bold text-gray-900 mb-2">Scientific Contributions</h2>
                     <p className="text-gray-600">
                         Explore my academic journey and research findings on ResearchGate.
                     </p>
                 </div>
                 <a href="https://www.researchgate.net/profile/Ravi-Timasina" target="_blank" rel="noopener noreferrer">
                    <Button className="bg-[#00ccbb] hover:bg-[#00a396] text-white border-transparent">
                        View ResearchGate Profile <ExternalLink size={16} className="ml-2" />
                    </Button>
                 </a>
             </div>
        </Card>

        {/* Research Papers Section */}
        <div className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 font-sans border-l-4 border-primary pl-4">Published Research</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {researchPapers.map((paper, index) => (
                <Card key={index} hoverEffect className="h-full flex flex-col p-6 border-t-4 border-t-primary">
                <div className="flex items-start justify-between mb-4">
                    <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                        {paper.type}
                    </div>
                    <span className="text-gray-400 text-sm">{paper.date}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">{paper.title}</h3>
                <p className="text-sm font-medium text-secondary-dark mb-4">{paper.source}</p>
                <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">{paper.description}</p>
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
            <h2 className="text-2xl font-bold text-gray-900 mb-8 font-sans border-l-4 border-secondary pl-4">Articles & Community</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, index) => (
                <Card key={index} hoverEffect className="h-full flex flex-col p-6">
                <div className="flex items-start justify-between mb-4">
                    <div className="bg-secondary/20 text-primary-dark px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                        {article.type}
                    </div>
                    <span className="text-gray-400 text-sm">{article.date}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">{article.title}</h3>
                <p className="text-sm font-medium text-secondary-dark mb-4">{article.source}</p>
                <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">{article.description}</p>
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
