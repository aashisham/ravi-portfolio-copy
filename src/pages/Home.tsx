import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BrainCog, Unlink, Flower, Calendar } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-dark via-primary to-primary-light text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1666214280557-f1b5022eb634?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay opacity-10"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="lg:w-1/2 space-y-8 animate-in slide-in-from-left duration-700">
              <h1 className="text-4xl lg:text-6xl font-bold font-sans leading-tight">
                Compassionate Psychiatric Care in Pokhara
              </h1>
              <p className="text-lg lg:text-xl text-emerald-50 font-serif leading-relaxed max-w-xl">
                Supporting mental health with expertise, empathy, and evidence-based treatment. Helping you find balance and peace of mind.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link to="/contact">
                  <Button variant="primary" className="bg-secondary text-primary-dark hover:bg-secondary-light border-transparent w-full sm:w-auto">
                    Book Appointment
                  </Button>
                </Link>
                <Link to="/assessment">
                  <Button variant="outline" className="border-white text-white hover:bg-white/10 w-full sm:w-auto">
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
                        src="https://scontent.fktm1-1.fna.fbcdn.net/v/t39.30808-6/469682448_1137719914541913_5367729520202679423_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=0qKKR1zOIvsQ7kNvwGNFr7F&_nc_oc=AdmTN6NQjWF-8Ch_nf_iriNineV2wF1jIbSOsfUtPooHfXoV7YElLlIdLh1jPs8SyS8&_nc_zt=23&_nc_ht=scontent.fktm1-1.fna&_nc_gid=BXqr_1ofKCER7qd06_7QLw&oh=00_AfrbdBFEK6GYMm5sTLO83eiL0Z0VdiWRmWU0CoE8Vg-02g&oe=695EAB0F" 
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
      <section className="py-20 bg-secondary/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h2 className="text-3xl font-bold text-primary-dark mb-4"> Services</h2>
                <p className="text-gray-600">Comprehensive care tailored to your unique needs, from child psychiatry to corporate wellness.</p>
            </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card hoverEffect className="p-8 border-t-4 border-t-primary">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary">
                <BrainCog size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">ADHD & Child Psychiatry</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Comprehensive assessment and care for children and adolescents dealing with behavioral and developmental challenges.
              </p>
              <Link to="/services" className="inline-flex items-center text-primary font-medium hover:underline">
                Learn more <ArrowRight size={16} className="ml-2" />
              </Link>
            </Card>

            <Card hoverEffect className="p-8 border-t-4 border-t-secondary">
              <div className="w-14 h-14 bg-secondary/20 rounded-full flex items-center justify-center mb-6 text-primary-dark">
                <Unlink size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">De-addiction Services</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Evidence-based programs for recovery and relapse prevention. Supporting you on the path to a healthier life.
              </p>
              <Link to="/services" className="inline-flex items-center text-primary font-medium hover:underline">
                Learn more <ArrowRight size={16} className="ml-2" />
              </Link>
            </Card>

            <Card hoverEffect className="p-8 border-t-4 border-t-primary">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary">
                <Flower size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Mental Wellness & Counselling</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Individual counselling, corporate sessions, and stress management workshops to foster mental resilience.
              </p>
              <Link to="/services" className="inline-flex items-center text-primary font-medium hover:underline">
                Learn more <ArrowRight size={16} className="ml-2" />
              </Link>
            </Card>
          </div>
        </div>
      </section>

      {/* About Snippet */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
                <div className="relative">
                    <img 
                        src="https://scontent.fktm1-1.fna.fbcdn.net/v/t39.30808-6/585593133_1443706647764676_742234987468043672_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=127cfc&_nc_ohc=UkCUuFnu0UUQ7kNvwF1v5Up&_nc_oc=AdkjO2GETeSVOOOUuj7YDUCA1420dFGjvYSzv_qdPVWW4It18-RIe76HJ34u5kso-EQ&_nc_zt=23&_nc_ht=scontent.fktm1-1.fna&_nc_gid=oX2OpKaWmGFiknrY4yMd0w&oh=00_AfqO2nllGDu9tPwR0MRH85cnjRZ4FYBBlBV0H9NOSTxE_w&oe=695E7D63" 
                        alt="Consultation Session" 
                        className="rounded-2xl shadow-xl w-full object-cover h-96"
                    />
                     <div className="absolute -bottom-6 -right-6 bg-secondary p-6 rounded-xl shadow-lg hidden md:block">
                        <p className="text-primary-dark font-bold text-4xl">8+</p>
                        <p className="text-primary-dark font-medium">Years of<br/>Experience</p>
                     </div>
                </div>
            </div>
            <div className="md:w-1/2 space-y-6">
              <span className="text-secondary-dark font-semibold tracking-wider uppercase text-sm">Meet Dr. Ravi</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 font-sans">
                A Better Approach to Mental Health
              </h2>
              <p className="text-lg text-gray-600 font-serif italic">
                "I believe in treating the person, not just the symptoms. My goal is to empower you with the tools you need for lasting wellness."
              </p>
              <p className="text-gray-600 leading-relaxed">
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
      <section className="py-16 bg-primary text-white text-center">
        <div className="container mx-auto px-4">
             <h2 className="text-3xl font-bold mb-6">Start Your Journey to Wellness</h2>
             <p className="text-primary-light mb-8 max-w-2xl mx-auto text-lg">
                 Whether you need a consultation or just want to assess your mental well-being, we are here to help.
             </p>
             <div className="flex flex-col sm:flex-row justify-center gap-4">
                 <Link to="/contact">
                    <Button className="bg-white text-primary hover:bg-gray-100 border-none">Book Appointment</Button>
                 </Link>
                 <Link to="/assessment">
                    <Button variant="outline" className="border-white text-white hover:bg-primary-dark">Free Anxiety Screening</Button>
                 </Link>
             </div>
        </div>
      </section>
    </>
  );
}
