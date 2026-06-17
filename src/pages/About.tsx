import { Card } from '../components/ui/Card';
import { Award, BookOpen, Users, Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import raviConferenceFull from '../assets/ravi_conference_full.jpg';
import { getPrograms } from '../services/content/programsService';
import { Seo } from '../components/Seo';
import type { Program } from '../types/content';

export default function About() {
  const [programs, setPrograms] = useState<Program[]>([]);

  useEffect(() => {
    getPrograms().then(setPrograms);
  }, []);

  const experiences = [
    {
      year: 'Current',
      title: 'Consultant Psychiatrist',
      description: 'Private Practice & Hospital Affiliations in Pokhara, Nepal.',
    },
    {
      year: '2019 - Present',
      title: 'Mental Health Advocate',
      description: 'Conducting workshops and community outreach programs to destigmatize mental health.',
    },
    {
      year: '2016 - 2019',
      title: 'Senior Resident',
      description: 'Intensive clinical training and management of complex psychiatric cases.',
    },
    {
      year: '2016',
      title: 'Medical Degree Completed',
      description: 'Graduated with focus on Psychiatry and Mental Health.',
    }
  ];

  return (
    <div className="bg-cream min-h-screen">
      <Seo title="About" path="/about" description="Dr. Ravi Raj Timasina — consultant psychiatrist in Pokhara. Philosophy, experience, and community mental-health work." />
      {/* Header — watercolor wash */}
      <section className="relative overflow-hidden py-20" style={{ background: 'linear-gradient(135deg, #FCF5FC 0%, #F8EEF8 40%, #FCF5FC 70%, #F8EEF8 100%)' }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-brand/30 via-brand-light/50 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-brand-light/40 via-brand/20 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] bg-brand/15 rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-text-heading mb-4">About Me</h1>
          <p className="text-lg text-text-body max-w-2xl mx-auto font-sans">
            A journey dedicated to understanding the human mind and healing hearts.
          </p>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="order-2 md:order-1 space-y-6">
                    <h2 className="text-3xl font-serif font-bold text-text-heading">My Philosophy</h2>
                    <p className="text-text-body leading-relaxed text-base font-sans">
                        I believe that mental health is not just the absence of mental illness, but the presence of well-being. My approach is <span className="font-semibold">patient-centered and compassionate</span>.
                    </p>
                    <p className="text-text-body leading-relaxed font-sans">
                        Every individual's journey is unique. I combine evidence-based psychiatric treatments with lifestyle modifications, psychotherapy, and mindfulness practices to ensure comprehensive care. I strive to create a safe, non-judgmental space where you feel heard and understood.
                    </p>
                    <div className="grid grid-cols-2 gap-4 pt-4">
                        <div className="flex items-center space-x-2">
                             <Heart className="w-5 h-5 text-accent" />
                             <span className="font-sans font-medium text-text-heading text-sm">Empathy First</span>
                        </div>
                        <div className="flex items-center space-x-2">
                             <BookOpen className="w-5 h-5 text-accent" />
                             <span className="font-sans font-medium text-text-heading text-sm">Evidence Based</span>
                        </div>
                        <div className="flex items-center space-x-2">
                             <Users className="w-5 h-5 text-accent" />
                             <span className="font-sans font-medium text-text-heading text-sm">Patient-Centered</span>
                        </div>
                        <div className="flex items-center space-x-2">
                             <Award className="w-5 h-5 text-accent" />
                             <span className="font-sans font-medium text-text-heading text-sm">Privacy Assured</span>
                        </div>
                    </div>
                </div>
                 <div className="order-1 md:order-2">
                    <img 
                        src={raviConferenceFull}
                        alt="Dr. Ravi Timasina Conference" 
                        className="rounded-2xl shadow-card w-full object-cover h-[500px]"
                    />
                </div>
            </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif font-bold text-text-heading">Experience & Credentials</h2>
            <p className="text-text-body mt-2 font-sans">8+ Years of Clinical Excellence</p>
          </div>

          <div className="max-w-3xl mx-auto relative">
            <div className="absolute left-4 md:left-1/2 transform md:-translate-x-px top-0 h-full w-0.5 bg-sage/30"></div>

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div key={index} className={`relative flex flex-col md:flex-row ${index % 2 === 0 ? 'md:flex-row-reverse' : ''} items-start md:items-center w-full`}>
                  <div className="absolute left-[10px] md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-accent rounded-full border-4 border-cream shadow-sm z-10 top-1 md:top-auto"></div>
                  
                  <div className="w-full md:w-1/2 pl-10 md:pl-0 md:pr-12 md:text-right">
                     <div className={`${index % 2 === 0 ? 'md:text-left md:pl-12 md:pr-0' : ''}`}>
                        <span className="inline-block py-1 px-3 rounded-full bg-sage/15 text-accent text-xs font-sans font-bold mb-2">
                        {exp.year}
                        </span>
                        <h3 className="text-lg font-serif font-bold text-text-heading">{exp.title}</h3>
                        <p className="text-text-body text-sm font-sans mt-1">{exp.description}</p>
                     </div>
                  </div>
                   <div className="hidden md:block w-full md:w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

       {/* Beyond the Clinic */}
       <section className="py-16 bg-warm-rose">
           <div className="container mx-auto px-4 text-center max-w-4xl">
               <h2 className="text-3xl font-serif font-bold text-text-heading mb-6">Beyond the Clinic</h2>
               <p className="text-base text-text-body leading-relaxed mb-8 font-sans">
                   Healing doesn't just happen within four walls. I am actively involved in community mental health awareness, schools workshops, and corporate wellness programs to build a more resilient society.
               </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {programs.map((program) => (
                      <Link key={program.id} to={`/about/${program.slug}`} className="group">
                        <Card hoverEffect className="p-6 text-center h-full flex flex-col">
                          <div className="font-serif font-bold text-accent mb-2">{program.title}</div>
                          <p className="text-sm text-text-body font-sans flex-grow">{program.summary}</p>
                          <span className="text-xs text-accent font-sans font-medium mt-4 inline-flex items-center justify-center group-hover:underline">
                            Learn More <ArrowRight className="ml-1 w-3 h-3" />
                          </span>
                        </Card>
                      </Link>
                    ))}
                </div>
           </div>
       </section>
    </div>
  );
}
