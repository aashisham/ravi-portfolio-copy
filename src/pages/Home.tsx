import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Brain, CloudRain, Shield, HeartPulse, Activity, Smile, ChevronLeft, ChevronRight, ClipboardCheck } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import raviPortrait from '../assets/ravi_potrait.jpg';
import raviConference from '../assets/ravi_conference.jpg';
import raviConferenceFull from '../assets/ravi_conference_full.jpg';

export default function Home() {
  const [articleIndex, setArticleIndex] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const services = [
    {
      icon: <Brain className="w-7 h-7 text-[#5A8A5E]" />,
      title: "Anxiety Disorders",
      description: "Generalized Anxiety, Panic Attacks, Social Anxiety, and Phobias.",
      details: "We use Cognitive Behavioral Therapy (CBT) combined with medication management to help you regain control and calm.",
      tint: 'border-l-[#7FB685]',
      iconBg: 'bg-svc-green',
    },
    {
      icon: <CloudRain className="w-7 h-7 text-[#4A7A8F]" />,
      title: "Mood Disorders",
      description: "Depression, Bipolar Disorder, and Dysthymia.",
      details: "A comprehensive approach involving mood stabilization, psychotherapy, and lifestyle adjustments to restore chemical balance.",
      tint: 'border-l-[#6A98B0]',
      iconBg: 'bg-svc-blue',
    },
    {
      icon: <Shield className="w-7 h-7 text-[#A0607A]" />,
      title: "Trauma & PTSD",
      description: "Post-Traumatic Stress Disorder and Acute Stress Reactions.",
      details: "Trauma-informed care focusing on safety, processing, and reintegration using evidence-based techniques.",
      tint: 'border-l-[#C4859A]',
      iconBg: 'bg-svc-pink',
    },
    {
      icon: <HeartPulse className="w-7 h-7 text-[#5A8A5E]" />,
      title: "Psychosomatic Disorders",
      description: "Physical symptoms caused or aggravated by mental factors.",
      details: "Bridging the mind-body connection to treat unexplained physical pain, headaches, and gut issues linked to stress.",
      tint: 'border-l-[#7FB685]',
      iconBg: 'bg-svc-green',
    },
    {
      icon: <Activity className="w-7 h-7 text-[#4A7A8F]" />,
      title: "De-addiction",
      description: "Alcohol, Nicotine, and other substance dependencies.",
      details: "Detoxification support, counseling for relapse prevention, and family therapy to build a supportive recovery environment.",
      tint: 'border-l-[#6A98B0]',
      iconBg: 'bg-svc-blue',
    },
    {
      icon: <Smile className="w-7 h-7 text-[#A0607A]" />,
      title: "Child & Adolescent Psychiatry",
      description: "ADHD, Autism Spectrum inputs, and behavioral issues.",
      details: "Specialized assessment and gentle interventions to support the developmental needs of children and teenagers.",
      tint: 'border-l-[#C4859A]',
      iconBg: 'bg-svc-pink',
    },
  ];

  const articles = [
    {
      image: raviConference,
      title: "Anxiety disorders among people with epilepsy",
      description: "A clinical study assessing the prevalence of anxiety disorders among epilepsy out-patients.",
      source: "33rd International Epilepsy Conference",
      date: "2019",
      link: "https://www.researchgate.net/publication/340377938_Anxiety_disorders_among_people_with_epilepsy_in_various_out-patients_at_Tribhuvan_University_Teaching_Hospital",
    },
    {
      image: raviConferenceFull,
      title: "Quality of Media Reporting of Suicide in Nepal",
      description: "Assessing the quality of media reporting of suicide in Nepal.",
      source: "Psychiatry Journal 2022",
      date: "2022",
      link: "https://www.researchgate.net/publication/361812896_Quality_of_Media_Reporting_of_Suicide_in_Nepal",
    },
    {
      image: raviConference,
      title: "Behind the Inattention",
      description: "Exploring the complexities of ADHD and inattention issues in the modern world.",
      source: "My Republica",
      date: "2017",
      link: "https://myrepublica.nagariknetwork.com/news/behind-the-inattention",
    },
  ];

  const testimonials = [
    {
      quote: "Dr. Timasina provided me with compassionate and effective care that has changed my life for the better. His understanding of my condition was truly remarkable.",
      author: "Patient from Pokhara",
    },
    {
      quote: "After years of struggling with anxiety, Dr. Ravi helped me find the right combination of therapy and medication. I finally feel like myself again.",
      author: "Anonymous Patient",
    },
    {
      quote: "The level of care and personal attention I received was outstanding. Dr. Timasina truly listens and creates a safe space for healing.",
      author: "Patient from Kathmandu",
    },
  ];

  const nextArticle = () => setArticleIndex((prev) => (prev + 1) % articles.length);
  const prevArticle = () => setArticleIndex((prev) => (prev - 1 + articles.length) % articles.length);
  const nextTestimonial = () => setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
  const prevTestimonial = () => setTestimonialIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <>
      {/* ─── Hero Section ─── */}
      <section className="relative overflow-hidden bg-cream">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-sage/20 via-svc-blue/30 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-svc-green/30 via-svc-pink/20 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 right-1/3 w-[300px] h-[300px] bg-warm-rose/20 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            <div className="lg:w-1/2 space-y-6">
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-serif font-bold leading-tight text-text-heading">
                Compassionate Psychiatric Care in Pokhara
              </h1>
              <p className="text-lg text-text-body font-sans leading-relaxed max-w-lg">
                Supporting mental health with expertise, empathy, and evidence-based treatment. Helping you find balance and peace of mind.
              </p>
              <div className="flex items-center gap-3 text-sm text-text-light font-sans">
                <span>Therapy</span>
                <span className="text-sage">·</span>
                <span>Medication</span>
                <span className="text-sage">·</span>
                <span>Holistic Care</span>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link to="/contact">
                  <Button className="w-full sm:w-auto">Get in Touch</Button>
                </Link>
                <Link to="/assessment">
                  <Button variant="outline" className="w-full sm:w-auto">Book Consultation</Button>
                </Link>
              </div>
            </div>
            
            <div className="lg:w-1/2 relative">
              <div className="relative z-10 max-w-md mx-auto lg:max-w-none">
                <img 
                  src={raviPortrait}
                  alt="Dr. Ravi Raj Timasina" 
                  className="w-full h-[500px] object-cover object-top rounded-2xl shadow-card"
                />
              </div>
              <div className="absolute -top-8 -right-8 w-48 h-48 bg-sage/15 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-svc-pink/30 rounded-full blur-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Services Section ─── */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-text-heading mb-3">Clinical Services</h2>
            <p className="text-text-body font-sans max-w-xl mx-auto">
              Expert diagnosis and treatment for a wide range of mental health conditions.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Card key={index} hoverEffect className={`h-full flex flex-col p-6 border-l-4 ${service.tint}`}>
                <div className={`w-12 h-12 ${service.iconBg} rounded-full flex items-center justify-center mb-4`}>
                  {service.icon}
                </div>
                <h3 className="text-lg font-serif font-bold text-text-heading mb-2">{service.title}</h3>
                <p className="text-sm text-text-body font-sans font-medium mb-1">{service.description}</p>
                <p className="text-xs text-text-light font-sans leading-relaxed mb-5 flex-grow">{service.details}</p>
                <Link to="/contact">
                  <Button variant="outline" fullWidth className="text-sm">Book Consultation</Button>
                </Link>
              </Card>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/services">
              <Button variant="ghost" className="text-sm">
                View All Services <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── About Me Section ─── */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src={raviConferenceFull}
                alt="Dr. Ravi Timasina at Conference" 
                className="rounded-2xl shadow-card w-full object-cover h-[450px]"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-serif font-bold text-text-heading">About Me</h2>
              <p className="text-text-body leading-relaxed font-sans">
                I believe that mental health is not just the absence of mental illness, but the presence of well-being. My approach is <span className="font-semibold">patient-centered and compassionate</span>.
              </p>
              <p className="text-text-body leading-relaxed font-sans">
                Every individual's journey is unique. I combine evidence-based psychiatric treatments with lifestyle modifications, psychotherapy, and mindfulness practices to ensure comprehensive care. I strive to create a safe, non-judgmental space where you feel heard and understood.
              </p>
              <Link to="/about">
                <Button variant="ghost" className="text-sm mt-2">
                  Read More <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── About Me Banner ─── */}
      <section className="bg-gradient-to-r from-about-start to-about-end">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-serif font-bold text-white mb-2">Experience & Credentials</h2>
              <p className="text-white/80 font-sans text-sm">8+ Years of Clinical Excellence in Psychiatric Care</p>
            </div>
            <Link to="/about">
              <Button className="bg-white/20 text-white hover:bg-white/30 border-white/40 border backdrop-blur-sm">
                View Full Profile <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Latest Articles — Scrollable Carousel ─── */}
      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-serif font-bold text-text-heading">Latest Articles</h2>
            <div className="flex items-center gap-2">
              <button 
                onClick={prevArticle} 
                className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-text-light hover:text-accent hover:border-accent transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button 
                onClick={nextArticle} 
                className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-text-light hover:text-accent hover:border-accent transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${articleIndex * 100}%)` }}
            >
              {articles.map((article, index) => (
                <div key={index} className="w-full flex-shrink-0 px-1">
                  <Card hoverEffect className="flex flex-col sm:flex-row overflow-hidden">
                    <div className="sm:w-56 h-48 sm:h-auto flex-shrink-0">
                      <img 
                        src={article.image} 
                        alt={article.title} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6 flex flex-col justify-center">
                      <div className="text-xs text-text-light font-sans mb-2">{article.source} · {article.date}</div>
                      <h3 className="text-lg font-serif font-bold text-text-heading mb-2">
                        {article.title}
                      </h3>
                      <p className="text-sm text-text-body mb-4 leading-relaxed font-sans">
                        {article.description}
                      </p>
                      <a href={article.link} target="_blank" rel="noopener noreferrer" className="text-sm text-accent font-sans font-medium hover:underline inline-flex items-center">
                        Read More <ArrowRight className="ml-1 w-3 h-3" />
                      </a>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {articles.map((_, index) => (
              <button
                key={index}
                onClick={() => setArticleIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  articleIndex === index ? 'bg-accent w-6' : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ─── Testimonials — Scrollable Carousel ─── */}
      <section className="py-14 bg-warm-rose">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <div className="text-center">
            <div className="text-accent text-5xl font-serif leading-none mb-4">"</div>
            
            <div className="overflow-hidden relative min-h-[120px]">
              {testimonials.map((t, index) => (
                <div
                  key={index}
                  className={`transition-all duration-500 ${
                    testimonialIndex === index 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-4 absolute inset-0'
                  }`}
                >
                  <p className="text-lg font-serif italic text-text-heading leading-relaxed mb-6">
                    {t.quote}
                  </p>
                  <p className="text-sm text-text-body font-sans">— {t.author}</p>
                </div>
              ))}
            </div>
            
            {/* Arrow + Dots controls */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button 
                onClick={prevTestimonial} 
                className="w-8 h-8 rounded-full border border-accent/30 flex items-center justify-center text-accent hover:bg-accent/10 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setTestimonialIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      testimonialIndex === index ? 'bg-accent w-6' : 'bg-accent/30 hover:bg-accent/50'
                    }`}
                  />
                ))}
              </div>
              <button 
                onClick={nextTestimonial} 
                className="w-8 h-8 rounded-full border border-accent/30 flex items-center justify-center text-accent hover:bg-accent/10 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Wellness Check-in CTA ─── */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="p-8 md:p-12 bg-cream border border-sage/20">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center text-accent flex-shrink-0">
                <ClipboardCheck size={32} />
              </div>
              <div className="flex-grow text-center md:text-left">
                <h2 className="text-2xl font-serif font-bold text-text-heading mb-2">Quick Wellness Check-in</h2>
                <p className="text-text-body font-sans">
                  Take a quick 2-question GAD-2 anxiety screening. It's free, confidential, and takes less than a minute.
                </p>
              </div>
              <Link to="/assessment" className="flex-shrink-0">
                <Button className="px-8">
                  Start Check-in <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>
    </>
  );
}
