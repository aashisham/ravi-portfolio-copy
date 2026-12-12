/** Promo banner linking to /deeptms — shown on Home and Services. */
import { Link } from 'react-router-dom';
import { ArrowRight, Brain } from 'lucide-react';
import { Button } from '../ui/Button';

export function DeepTmsBanner({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl p-8 md:p-10 shadow-card ${className}`}
      style={{ background: 'linear-gradient(120deg, #5f527a 0%, #786ea3 55%, #aa73cb 100%)' }}
    >
      <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-white/10 blur-2xl pointer-events-none" />
      <div className="relative flex flex-col md:flex-row md:items-center gap-6">
        <div className="w-14 h-14 rounded-full bg-white/15 flex items-center justify-center text-white flex-shrink-0">
          <Brain className="w-7 h-7" />
        </div>
        <div className="flex-grow">
          <p className="text-[11px] uppercase tracking-widest text-white/75 font-sans font-semibold mb-1">New in Pokhara · First in Nepal</p>
          <h2 className="text-xl md:text-2xl font-serif font-bold text-white mb-2">BrainsWay Deep TMS</h2>
          <p className="text-sm text-white/85 font-sans leading-relaxed max-w-2xl">
            FDA-cleared, non-invasive brain stimulation for depression, OCD and smoking cessation — no anesthesia, no downtime, supervised by Dr. Ravi Raj Timasina at Index Speciality Clinic.
          </p>
        </div>
        <Link to="/deeptms" className="flex-shrink-0">
          <Button className="bg-white text-accent hover:bg-white/90 w-full md:w-auto">
            Learn about Deep TMS <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
