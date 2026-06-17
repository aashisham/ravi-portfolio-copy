import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import {
  Brain,
  Smile,
  CloudRain,
  Shield,
  Activity,
  HeartPulse,
  Sparkles,
  Loader2,
  type LucideIcon,
} from 'lucide-react';
import { getServices } from '../services/content/servicesService';
import { Seo } from '../components/Seo';
import type { Service } from '../types/content';

// Map the `icon` column (a lucide icon name) to a component.
const ICONS: Record<string, LucideIcon> = {
  Brain,
  Smile,
  CloudRain,
  Shield,
  Activity,
  HeartPulse,
};

// Rotating accent palette so cards keep their watercolor variety without
// storing presentation in the DB.
const TINTS = [
  { tint: 'border-l-[#7FB685]', iconBg: 'bg-svc-green', text: 'text-[#5A8A5E]' },
  { tint: 'border-l-[#6A98B0]', iconBg: 'bg-svc-blue', text: 'text-[#4A7A8F]' },
  { tint: 'border-l-[#C4859A]', iconBg: 'bg-svc-pink', text: 'text-[#A0607A]' },
];

export default function Services() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getServices().then((s) => { setServices(s); setLoading(false); });
  }, []);

  return (
    <div className="bg-cream min-h-screen pb-20">
      <Seo title="Clinical Services" path="/services" description="Expert diagnosis and treatment for anxiety, mood disorders, trauma & PTSD, psychosomatic disorders, de-addiction, and child & adolescent psychiatry." />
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
        {loading && (
          <div className="flex justify-center py-16"><Loader2 className="w-8 h-8 text-accent animate-spin" /></div>
        )}
        {!loading && services.length === 0 && (
          <p className="text-center text-text-light font-sans py-10">Services are being updated. Please check back soon.</p>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const palette = TINTS[index % TINTS.length];
            const Icon = (service.icon && ICONS[service.icon]) || Sparkles;
            return (
              <Card key={service.id} hoverEffect className={`h-full flex flex-col p-6 border-l-4 ${palette.tint}`}>
                <div className={`w-12 h-12 ${palette.iconBg} rounded-full flex items-center justify-center mb-4`}>
                  <Icon className={`w-7 h-7 ${palette.text}`} />
                </div>
                <h3 className="text-lg font-serif font-bold text-text-heading mb-2">{service.title}</h3>
                <p className="text-sm text-text-body font-sans font-medium mb-5 flex-grow">{service.summary}</p>
                <Link to={`/services/${service.slug}`}>
                  <Button variant="outline" fullWidth className="text-sm">Learn More</Button>
                </Link>
              </Card>
            );
          })}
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
