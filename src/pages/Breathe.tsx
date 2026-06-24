import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { BreathingExercise } from '../components/BreathingExercise';
import { Seo } from '../components/Seo';

export default function Breathe() {
  return (
    <div className="bg-cream min-h-screen pb-20">
      <Seo title="Breathing Exercise" path="/selfhelp/breathe" description="A short guided breathing exercise to help you slow down, relax, and reset." />
      {/* Header — watercolor wash */}
      <section className="relative overflow-hidden py-16" style={{ background: 'linear-gradient(135deg, #FCF5FC 0%, #F8EEF8 40%, #FCF5FC 70%, #F8EEF8 100%)' }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-brand/30 via-brand-light/50 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-brand-light/40 via-brand/20 to-transparent rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl font-serif font-bold text-accent mb-4">Breathing Exercise</h1>
          <p className="text-lg text-text-body max-w-2xl mx-auto font-sans">
            Take a few minutes to slow your breath, settle your mind, and reset.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-8 max-w-3xl">
        <Link to="/selfhelp" className="inline-flex items-center gap-2 text-sm text-text-light hover:text-accent transition-colors font-sans mb-5">
          <ArrowLeft className="w-4 h-4" /> Back to Toolkit
        </Link>
        <BreathingExercise />
      </div>
    </div>
  );
}
