import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BrainCog, Unlink, Flower, Calendar } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import hospitalBg from '../assets/hospital_bg.avif';
import raviPortrait from '../assets/ravi_potrait.jpg';
import raviConference from '../assets/ravi_conference.jpg';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary-light to-primary text-text-main overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-10" style={{ backgroundImage: `url(${hospitalBg})` }}></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="lg:w-1/2 space-y-8 animate-in slide-in-from-left duration-700">
              <h1 className="text-4xl lg:text-6xl font-bold font-sans leading-tight text-text-main">
                Compassionate Psychiatric Care in Pokhara
              </h1>
              <p className="text-lg lg:text-xl text-text-muted font-serif leading-relaxed max-w-xl">
                Supporting mental health with expertise, empathy, and evidence-based treatment. Helping you find balance and peace of mind.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link to="/contact">
                  <Button variant="primary" className="bg-secondary text-primary-dark hover:bg-secondary-light border-transparent w-full sm:w-auto">
                    Book Appointment
                  </Button>
                </Link>
                <Link to="/assessment">
                  <Button variant="outline" className="border-cta text-cta hover:bg-cta/10 w-full sm:w-auto">
                    Take Wellness Check-in
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="lg:w-1/2 relative animate-in slide-in-from-right duration-700 delay-200">
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white/20">
                {/* Placeholder for Doctor's Photo */}
                <div className="aspect-[4/5] bg-gray-200 relative group overflow-hidden">
                    <img 
                        src={raviPortrait}
                        alt="Dr. Ravi Raj Timasina" 
                        className="object-cover w-full h-full transform transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                        <span className="text-white font-medium">Dr. Ravi Raj Timasina</span>
                    </div>
                </div>
              </div>
               {/* Decorative elements */}
               <div className="absolute -top-10 -right-10 w-40 h-40 bg-secondary/30 rounded-full blur-3xl"></div>
               <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/30 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Pillars Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h2 className="text-3xl font-bold text-text-main mb-4">Services</h2>
                <p className="text-text-muted">Comprehensive care tailored to your unique needs, from child psychiatry to corporate wellness.</p>
            </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card hoverEffect className="p-8 border-t-4 border-t-primary">
              <div className="w-14 h-14 bg-cta/10 rounded-full flex items-center justify-center mb-6 text-cta">
                <BrainCog size={32} />
              </div>
              <h3 className="text-xl font-bold text-text-main mb-3">ADHD & Child Psychiatry</h3>
              <p className="text-text-muted leading-relaxed mb-6">
                Comprehensive assessment and care for children and adolescents dealing with behavioral and developmental challenges.
              </p>
              <Link to="/services" className="inline-flex items-center text-cta font-medium hover:underline">
                Learn more <ArrowRight size={16} className="ml-2" />
              </Link>
            </Card>

            <Card hoverEffect className="p-8 border-t-4 border-t-accent-rose">
              <div className="w-14 h-14 bg-accent-rose/20 rounded-full flex items-center justify-center mb-6 text-cta">
                <Unlink size={32} />
              </div>
              <h3 className="text-xl font-bold text-text-main mb-3">De-addiction Services</h3>
              <p className="text-text-muted leading-relaxed mb-6">
                Evidence-based programs for recovery and relapse prevention. Supporting you on the path to a healthier life.
              </p>
              <Link to="/services" className="inline-flex items-center text-cta font-medium hover:underline">
                Learn more <ArrowRight size={16} className="ml-2" />
              </Link>
            </Card>

            <Card hoverEffect className="p-8 border-t-4 border-t-accent-lavender">
              <div className="w-14 h-14 bg-accent-lavender/30 rounded-full flex items-center justify-center mb-6 text-cta">
                <Flower size={32} />
              </div>
              <h3 className="text-xl font-bold text-text-main mb-3">Mental Wellness & Counselling</h3>
              <p className="text-text-muted leading-relaxed mb-6">
                Individual counselling, corporate sessions, and stress management workshops to foster mental resilience.
              </p>
              <Link to="/services" className="inline-flex items-center text-cta font-medium hover:underline">
                Learn more <ArrowRight size={16} className="ml-2" />
              </Link>
            </Card>
          </div>
        </div>
      </section>

      {/* About Snippet */}
      <section className="py-20 bg-accent-lavender">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
                <div className="relative">
                    <img 
                        src={raviConference}
                        alt="Consultation Session" 
                        className="rounded-2xl shadow-xl w-full object-cover h-96"
                    />
                     <div className="absolute -bottom-6 -right-6 bg-secondary p-6 rounded-xl shadow-lg hidden md:block">
                        <p className="text-primary-dark font-bold text-4xl">8+</p>
                        <p className="text-text-main font-medium">Years of<br/>Experience</p>
                     </div>
                </div>
            </div>
            <div className="md:w-1/2 space-y-6">
              <span className="text-cta font-semibold tracking-wider uppercase text-sm">Meet Dr. Ravi</span>
              <h2 className="text-3xl md:text-4xl font-bold text-text-main font-sans">
                A Better Approach to Mental Health
              </h2>
              <p className="text-lg text-text-muted font-serif italic">
                "I believe in treating the person, not just the symptoms. My goal is to empower you with the tools you need for lasting wellness."
              </p>
              <p className="text-text-muted leading-relaxed">
                With over 8 years of clinical experience, Dr. Ravi Raj Timasina serves the Pokhara community with dedication. He specializes in a wide range of psychiatric conditions and is a strong advocate for destigmatizing mental health issues.
              </p>
              <div className="pt-4">
                <Link to="/about">
                  <Button variant="outline">Read Full Bio</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-16 bg-cta text-white text-center">
        <div className="container mx-auto px-4">
             <h2 className="text-3xl font-bold mb-6 text-white">Start Your Journey to Wellness</h2>
             <p className="text-white/80 mb-8 max-w-2xl mx-auto text-lg">
                 Whether you need a consultation or just want to assess your mental well-being, we are here to help.
             </p>
             <div className="flex flex-col sm:flex-row justify-center gap-4">
                 <Link to="/contact">
                    <Button className="bg-secondary text-text-main hover:bg-secondary-light border-none">Book Appointment</Button>
                 </Link>
                 <Link to="/assessment">
                    <Button variant="outline" className="border-white text-white hover:bg-white/10">Free Anxiety Screening</Button>
                 </Link>
             </div>
        </div>
      </section>
    </>
  );
}
