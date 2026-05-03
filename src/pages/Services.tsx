import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
import { Brain, Smile, CloudRain, Shield, Activity, HeartPulse } from 'lucide-react';

export default function Services() {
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

  return (
    <div className="bg-cream min-h-screen pb-20">
      {/* Header — watercolor wash */}
      <section className="relative overflow-hidden py-16" style={{ background: 'linear-gradient(135deg, #FCF5FC 0%, #F8EEF8 40%, #FCF5FC 70%, #F8EEF8 100%)' }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-brand/30 via-brand-light/50 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-brand-light/40 via-brand/20 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] bg-brand/15 rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl font-serif font-bold text-text-heading mb-4">Clinical Services</h1>
          <p className="text-lg text-text-body max-w-2xl mx-auto font-sans">
            Expert diagnosis and treatment for a wide range of mental health conditions.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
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
      </div>

      <section className="mt-20 container mx-auto px-4 text-center">
            <h2 className="text-2xl font-serif font-bold text-text-heading mb-4">Not sure what you need?</h2>
            <p className="text-text-body mb-8 max-w-2xl mx-auto font-sans">
                Mental health symptoms can be complex. Schedule an initial consultation to get a professional assessment and personalized treatment plan.
            </p>
            <Link to="/contact">
                <Button>Get in Touch</Button>
            </Link>
      </section>
    </div>
  );
}
