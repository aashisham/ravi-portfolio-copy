import React from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
import { Brain, Smile, CloudRain, Shield, Activity, HeartPulse } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: <Brain className="w-8 h-8 text-primary" />,
      title: "Anxiety Disorders",
      description: "Generalized Anxiety, Panic Attacks, Social Anxiety, and Phobias.",
      details: "We use Cognitive Behavioral Therapy (CBT) combined with medication management to help you regain control and calm.",
    },
    {
      icon: <CloudRain className="w-8 h-8 text-primary" />,
      title: "Mood Disorders",
      description: "Depression, Bipolar Disorder, and Dysthymia.",
      details: "A comprehensive approach involving mood stabilization, psychotherapy, and lifestyle adjustments to restore chemical balance.",
    },
    {
      icon: <Shield className="w-8 h-8 text-primary" />,
      title: "Trauma & PTSD",
      description: "Post-Traumatic Stress Disorder and Acute Stress Reactions.",
      details: "Trauma-informed care focusing on safety, processing, and reintegration using evidence-based techniques.",
    },
    {
      icon: <HeartPulse className="w-8 h-8 text-primary" />,
      title: "Psychosomatic Disorders",
      description: "Physical symptoms caused or aggravated by mental factors.",
      details: "Bridging the mind-body connection to treat unexplained physical pain, headaches, and gut issues linked to stress.",
    },
     {
      icon: <Activity className="w-8 h-8 text-primary" />,
      title: "De-addiction",
      description: "Alcohol, Nicotine, and other substance dependencies.",
      details: "Detoxification support, counseling for relapse prevention, and family therapy to build a supportive recovery environment.",
    },
       {
      icon: <Smile className="w-8 h-8 text-primary" />,
      title: "Child & Adolescent Psychiatry",
      description: "ADHD, Autism Spectrum inputs, and behavioral issues.",
      details: "Specialized assessment and gentle interventions to support the developmental needs of children and teenagers.",
    },
  ];

  return (
    <div className="bg-neutral-bg min-h-screen pb-20">
       {/* Header */}
      <section className="bg-secondary text-text-main py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold font-sans mb-4 text-text-main">Clinical Services</h1>
          <p className="text-xl text-text-main/80 max-w-2xl mx-auto font-serif">
            Expert diagnosis and treatment for a wide range of mental health conditions.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} hoverEffect className="h-full flex flex-col p-8">
              <div className="w-16 h-16 bg-surface rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-700 font-medium mb-2">{service.description}</p>
              <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-grow">{service.details}</p>
              <Link to="/contact">
                  <Button variant="outline" fullWidth className="text-sm">Book Consultation</Button>
              </Link>
            </Card>
          ))}
        </div>
      </div>

      <section className="mt-20 container mx-auto px-4 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Not sure what you need?</h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                Mental health symptoms can be complex. Schedule an initial consultation to get a professional assessment and personalized treatment plan.
            </p>
            <Link to="/contact">
                <Button>Get in Touch</Button>
            </Link>
      </section>
    </div>
  );
}
