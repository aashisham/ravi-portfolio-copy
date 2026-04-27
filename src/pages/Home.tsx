import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Brain, CloudRain, Shield, HeartPulse, Activity, Smile, ChevronLeft, ChevronRight, ClipboardCheck, Play, Camera } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { articles as allArticles, toSlug } from '../data/articles';
import raviPortrait from '../assets/ravi_potrait.jpg';
import raviConference from '../assets/ravi_conference.jpg';
import raviConferenceFull from '../assets/ravi_conference_full.jpg';
import hospitalBg from '../assets/hospital_bg.avif';

export default function Home() {
  // ─── Emoji landing state ───
  const [showEmoji, setShowEmoji] = useState(() => {
    return !sessionStorage.getItem('mood_acknowledged');
  });
  const [emojiResponse, setEmojiResponse] = useState<string | null>(null);
  const [dissolving, setDissolving] = useState(false);

  const dismissEmoji = () => {
    setDissolving(true);
    sessionStorage.setItem('mood_acknowledged', 'true');
    setTimeout(() => setShowEmoji(false), 600);
  };

  const handleEmoji = (_label: string, response: string) => {
    setEmojiResponse(response);
    sessionStorage.setItem('mood_acknowledged', 'true');
    setTimeout(() => {
      setDissolving(true);
      setTimeout(() => setShowEmoji(false), 600);
    }, 1800);
  };

  const emojis = [
    { emoji: '😢', label: 'Sad', response: "It's okay to feel this way. You're not alone — we're here to help." },
    { emoji: '😟', label: 'Down', response: "We hear you. Taking the first step matters, and you've already done that." },
    { emoji: '😐', label: 'Neutral', response: "Every day is a new start. Let's make today a little brighter together." },
    { emoji: '🙂', label: 'Good', response: "That's wonderful! Let's keep that positive energy going." },
    { emoji: '😄', label: 'Great', response: "Amazing! Your happiness inspires us. Keep shining!" },
  ];

  // ─── Article carousel (2-up, from shared data) ───
  const [articlePage, setArticlePage] = useState(0);
  const articlesPerPage = 2;
  const totalArticlePages = Math.ceil(allArticles.length / articlesPerPage);
  const nextArticlePage = () => setArticlePage((p) => (p + 1) % totalArticlePages);
  const prevArticlePage = () => setArticlePage((p) => (p - 1 + totalArticlePages) % totalArticlePages);

  // ─── Testimonials ───
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const testimonials = [
    { quote: "Dr. Timasina provided me with compassionate and effective care that has changed my life for the better. His understanding of my condition was truly remarkable.", author: "Patient from Pokhara" },
    { quote: "After years of struggling with anxiety, Dr. Ravi helped me find the right combination of therapy and medication. I finally feel like myself again.", author: "Anonymous Patient" },
    { quote: "The level of care and personal attention I received was outstanding. Dr. Timasina truly listens and creates a safe space for healing.", author: "Patient from Kathmandu" },
  ];
  const nextTestimonial = () => setTestimonialIndex((p) => (p + 1) % testimonials.length);
  const prevTestimonial = () => setTestimonialIndex((p) => (p - 1 + testimonials.length) % testimonials.length);

  // ─── Photo gallery: single-row strip, auto-slides right-to-left ───
  const [galleryOffset, setGalleryOffset] = useState(0);
  const photos = [
    { src: raviConference, caption: 'International Epilepsy Conference 2019' },
    { src: raviConferenceFull, caption: 'Community Mental Health Workshop' },
    { src: hospitalBg, caption: 'Clinical Practice in Pokhara' },
    { src: raviPortrait, caption: 'Dr. Ravi Raj Timasina' },
    { src: raviConference, caption: 'Mental Health Awareness Program' },
    { src: raviConferenceFull, caption: 'Academic Collaboration Event' },
  ];
  const advanceGallery = useCallback(() => {
    setGalleryOffset((p) => (p + 1) % photos.length);
  }, [photos.length]);

  useEffect(() => {
    const timer = setInterval(advanceGallery, 3500);
    return () => clearInterval(timer);
  }, [advanceGallery]);

  // ─── Services (trimmed) ───
  const services = [
    { icon: <Brain className="w-7 h-7" />, title: "Anxiety Disorders", summary: "CBT and medication for anxiety, panic attacks, and phobias.", bg: 'bg-[#E8EFE8]', iconColor: 'text-[#5A8A5E]' },
    { icon: <CloudRain className="w-7 h-7" />, title: "Mood Disorders", summary: "Comprehensive treatment for depression and bipolar disorder.", bg: 'bg-[#DEEAF1]', iconColor: 'text-[#4A7A8F]' },
    { icon: <Shield className="w-7 h-7" />, title: "Trauma & PTSD", summary: "Evidence-based trauma-informed care and reintegration.", bg: 'bg-[#F5E2E8]', iconColor: 'text-[#A0607A]' },
    { icon: <HeartPulse className="w-7 h-7" />, title: "Psychosomatic Disorders", summary: "Treating mind-body symptoms like stress headaches and gut issues.", bg: 'bg-[#E8EFE8]', iconColor: 'text-[#5A8A5E]' },
    { icon: <Activity className="w-7 h-7" />, title: "De-addiction", summary: "Detox support, relapse prevention, and family therapy.", bg: 'bg-[#DEEAF1]', iconColor: 'text-[#4A7A8F]' },
    { icon: <Smile className="w-7 h-7" />, title: "Child & Adolescent Psychiatry", summary: "ADHD, autism spectrum, and behavioral support for youth.", bg: 'bg-[#F5E2E8]', iconColor: 'text-[#A0607A]' },
  ];

  // ─── Videos ───
  const videos = [
    { id: 'dQw4w9WgXcQ', title: 'Understanding Anxiety — Expert Insights' },
    { id: 'dQw4w9WgXcQ', title: 'Mental Health Awareness Talk' },
    { id: 'dQw4w9WgXcQ', title: 'Managing Stress in Daily Life' },
  ];

  // Build visible gallery images (4 at a time, wrapping)
  const visiblePhotos = Array.from({ length: 4 }, (_, i) => photos[(galleryOffset + i) % photos.length]);

  return (
    <>
      {/* ─── Emoji Landing Overlay (covers header/footer) ─── */}
      {showEmoji && (
        <div
          className={`fixed inset-0 z-[100] flex items-center justify-center bg-cream transition-all duration-600 ${
            dissolving ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
          }`}
          style={{ transitionDuration: '600ms' }}
        >
          {/* Watercolor blobs */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-sage/20 via-svc-blue/25 to-transparent rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-svc-green/25 via-svc-pink/15 to-transparent rounded-full blur-3xl"></div>
          </div>

          {/* Close button */}
          <button
            onClick={dismissEmoji}
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/60 backdrop-blur-sm flex items-center justify-center text-text-light hover:text-text-heading hover:bg-white transition-all duration-200 shadow-soft z-10"
            aria-label="Skip"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>

          <div className="text-center relative z-10 px-4 max-w-lg mx-auto">
            {!emojiResponse ? (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-text-heading mb-3">How are you feeling today?</h2>
                <p className="text-text-body font-sans mb-10 text-sm">Your well-being matters to us. Let us know how you're doing.</p>
                <div className="flex justify-center gap-4 md:gap-6">
                  {emojis.map((e) => (
                    <button key={e.label} onClick={() => handleEmoji(e.label, e.response)} className="flex flex-col items-center gap-2 group">
                      <span className="text-4xl md:text-5xl transition-transform duration-200 group-hover:scale-125 group-hover:-translate-y-1">{e.emoji}</span>
                      <span className="text-[10px] text-text-light font-sans opacity-0 group-hover:opacity-100 transition-opacity">{e.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="animate-in fade-in zoom-in duration-500">
                <p className="text-xl font-serif italic text-text-heading leading-relaxed mb-4">{emojiResponse}</p>
                <div className="w-12 h-0.5 bg-accent/30 mx-auto"></div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ═══════ HERO + ABOUT (Watercolor wash bg) ═══════ */}
      <section className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #F5F0EC 0%, #EDE8E3 40%, #E8EFEA 70%, #F0EAE5 100%)' }}>
        {/* Watercolor blobs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-[#B8CDD8]/30 via-[#C5D5C5]/20 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-[#C5D5C5]/25 via-[#E8C5C5]/15 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] bg-[#E8D1D1]/15 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            <div className="lg:w-1/2 space-y-5">
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-serif font-bold leading-tight text-text-heading">
                Dr. Ravi Raj Timasina
              </h1>
              <p className="text-lg text-text-body font-serif italic">Consultant Psychiatrist</p>
              <p className="text-base text-text-body font-sans leading-relaxed max-w-lg">
                Empathetic, Personalized Mental Health Support. I believe that mental health is not just the absence of illness, but the presence of well-being — combining evidence-based treatments with compassionate care.
              </p>
              <div className="flex items-center gap-3 text-sm text-text-light font-sans">
                <span>Therapy</span><span className="text-sage">·</span>
                <span>Medication</span><span className="text-sage">·</span>
                <span>Holistic Care</span>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 pt-3">
                <Link to="/contact">
                  <Button className="w-full sm:w-auto">Get in Touch</Button>
                </Link>
                <Link to="/about">
                  <Button variant="ghost" className="w-full sm:w-auto">
                    Read More <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="relative z-10 max-w-md mx-auto lg:max-w-none">
                <img src={raviPortrait} alt="Dr. Ravi Raj Timasina" className="w-full h-[500px] object-cover object-top rounded-2xl shadow-card" />
              </div>
              <div className="absolute -top-8 -right-8 w-48 h-48 bg-[#C5D5C5]/20 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-[#E8C5C5]/25 rounded-full blur-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ CLINICAL SERVICES (white bg, pastel cards) ═══════ */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-serif font-bold text-text-heading mb-2">Clinical Services</h2>
            <p className="text-text-body font-sans text-sm max-w-xl mx-auto">
              Expert diagnosis and treatment for a wide range of mental health conditions.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, i) => (
              <div
                key={i}
                className={`${s.bg} rounded-xl p-6 transition-all duration-300 hover:shadow-card hover:-translate-y-1`}
              >
                <div className={`w-12 h-12 bg-white/60 rounded-full flex items-center justify-center mb-4 ${s.iconColor}`}>
                  {s.icon}
                </div>
                <h3 className="text-base font-serif font-bold text-text-heading mb-2">{s.title}</h3>
                <p className="text-xs text-text-body font-sans leading-relaxed">{s.summary}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/services">
              <Button variant="outline" className="text-sm">
                View All Services <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════ ABOUT ME BANNER (teal gradient) ═══════ */}
      {/* <section className="bg-gradient-to-r from-[#5B7B7A] to-[#7A9E96]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-serif font-bold text-white mb-1">About Me</h2>
              <p className="text-white/80 font-sans text-sm italic">Caring, Experienced, Here to Help You Thrive</p>
            </div>
            <Link to="/about">
              <Button className="bg-white/20 text-white hover:bg-white/30 border-white/40 border backdrop-blur-sm text-sm">
                Read More <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section> */}

      {/* ═══════ LATEST ARTICLES (cream bg, full-width cards) ═══════ */}
      <section className="py-12" style={{ background: '#F5F0EC' }}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-serif font-bold text-text-heading">Latest Articles</h2>
            <div className="flex items-center gap-2">
              <button onClick={prevArticlePage} className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-text-light hover:text-accent hover:border-accent transition-colors">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button onClick={nextArticlePage} className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-text-light hover:text-accent hover:border-accent transition-colors">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <div className="overflow-hidden">
            <div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${articlePage * 100}%)` }}>
              {Array.from({ length: totalArticlePages }).map((_, pageIdx) => (
                <div key={pageIdx} className="w-full flex-shrink-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {allArticles.slice(pageIdx * articlesPerPage, pageIdx * articlesPerPage + articlesPerPage).map((article, idx) => (
                      <div key={idx} className="bg-white rounded-xl overflow-hidden shadow-soft hover:shadow-card transition-shadow flex flex-row">
                        <div className="w-40 md:w-48 flex-shrink-0">
                          <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
                        </div>
                        <div className="p-5 flex flex-col justify-center">
                          <h3 className="text-sm font-serif font-bold text-text-heading mb-1.5 line-clamp-2">{article.title}</h3>
                          <p className="text-xs text-text-body font-sans leading-relaxed line-clamp-2 mb-2">{article.description}</p>
                          <p className="text-[10px] text-text-light font-sans mb-2">{article.source} · {article.date}</p>
                          {article.type === 'research' ? (
                            <a href={article.originalUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-accent font-sans font-medium hover:underline inline-flex items-center">
                              Read More <ArrowRight className="ml-1 w-3 h-3" />
                            </a>
                          ) : (
                            <Link to={`/articles/${toSlug(article.title)}`} className="text-xs text-accent font-sans font-medium hover:underline inline-flex items-center">
                              Read More <ArrowRight className="ml-1 w-3 h-3" />
                            </Link>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center gap-2 mt-5">
            {Array.from({ length: totalArticlePages }).map((_, i) => (
              <button key={i} onClick={() => setArticlePage(i)} className={`w-2 h-2 rounded-full transition-all duration-300 ${articlePage === i ? 'bg-accent w-5' : 'bg-gray-300 hover:bg-gray-400'}`} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ VIDEOS (white bg) ═══════ */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-6">
            <Play className="w-5 h-5 text-accent" />
            <h2 className="text-2xl font-serif font-bold text-text-heading">Videos</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {videos.map((video, i) => (
              <div key={i} className="bg-cream rounded-xl overflow-hidden shadow-soft hover:shadow-card transition-shadow">
                <div className="aspect-video">
                  <iframe src={`https://www.youtube.com/embed/${video.id}`} title={video.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="w-full h-full border-0" />
                </div>
                <div className="p-3">
                  <h3 className="text-sm font-serif font-bold text-text-heading line-clamp-1">{video.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ SOCIAL EVENTS GALLERY (single row, auto-sliding) ═══════ */}
      <section className="py-12" style={{ background: '#F5F0EC' }}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-6">
            <Camera className="w-5 h-5 text-accent" />
            <h2 className="text-2xl font-serif font-bold text-text-heading">Social Events</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {visiblePhotos.map((photo, i) => (
              <div key={`${galleryOffset}-${i}`} className="aspect-[4/3] rounded-xl overflow-hidden shadow-soft animate-in fade-in slide-in-from-right-4 duration-500" style={{ animationDelay: `${i * 80}ms` }}>
                <img src={photo.src} alt={photo.caption} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>
          {/* Dots */}
          <div className="flex justify-center gap-1.5 mt-4">
            {photos.map((_, i) => (
              <button key={i} onClick={() => setGalleryOffset(i)} className={`w-2 h-2 rounded-full transition-all duration-300 ${galleryOffset === i ? 'bg-accent w-5' : 'bg-gray-300 hover:bg-gray-400'}`} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ TESTIMONIALS (pink gradient wash — matching reference) ═══════ */}
      <section className="py-14" style={{ background: 'linear-gradient(135deg, #FAE8E8 0%, #F5E2E8 50%, #FAE8E8 100%)' }}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-5xl font-serif text-accent/60 leading-none">"</span>
            
            <div className="overflow-hidden relative min-h-[100px] mt-2">
              {testimonials.map((t, index) => (
                <div key={index} className={`transition-all duration-500 ${testimonialIndex === index ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 absolute inset-0'}`}>
                  <p className="text-lg md:text-xl font-serif italic text-text-heading leading-relaxed mb-4">
                    {t.quote}
                  </p>
                  <p className="text-sm text-text-body font-sans">— {t.author}</p>
                </div>
              ))}
            </div>

            <span className="text-5xl font-serif text-accent/60 leading-none">"</span>
            
            <div className="flex items-center justify-center gap-4 mt-4">
              <button onClick={prevTestimonial} className="w-8 h-8 rounded-full border border-accent/30 flex items-center justify-center text-accent hover:bg-accent/10 transition-colors">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button key={index} onClick={() => setTestimonialIndex(index)} className={`w-2 h-2 rounded-full transition-all duration-300 ${testimonialIndex === index ? 'bg-accent w-5' : 'bg-accent/30 hover:bg-accent/50'}`} />
                ))}
              </div>
              <button onClick={nextTestimonial} className="w-8 h-8 rounded-full border border-accent/30 flex items-center justify-center text-accent hover:bg-accent/10 transition-colors">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ WELLNESS CHECK-IN CTA (white bg) ═══════ */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-cream border border-sage/20 rounded-xl p-8 md:p-10">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center text-accent flex-shrink-0">
                <ClipboardCheck size={28} />
              </div>
              <div className="flex-grow text-center md:text-left">
                <h2 className="text-xl font-serif font-bold text-text-heading mb-1">Quick Wellness Check-in</h2>
                <p className="text-sm text-text-body font-sans">
                  Take a quick 2-question GAD-2 anxiety screening. It's free, confidential, and takes less than a minute.
                </p>
              </div>
              <Link to="/assessment" className="flex-shrink-0">
                <Button className="px-6">
                  Start Check-in <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
