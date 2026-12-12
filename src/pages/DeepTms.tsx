/**
 * /deeptms — BrainsWay Deep TMS at Index Speciality Clinic, Pokhara.
 * Migrated from the standalone Google Site; all copy lives in
 * components/deeptms/content.ts. The booking form posts through the same
 * submit-contact pipeline as /contact (subject "Deep TMS Consultation").
 */
import { useEffect, useState, type MouseEvent, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import clsx from 'clsx';
import {
  ArrowRight, Brain, Clock, MapPin, MessageCircle, Phone, Plane, ShieldCheck, Stethoscope, Users, ChevronDown,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Seo } from '../components/Seo';
import { CoilVisualizer } from '../components/deeptms/CoilVisualizer';
import { StepSequence } from '../components/deeptms/StepSequence';
import { drawCarePhase, drawProcessStage } from '../components/deeptms/stepArt';
import { PatientGuide } from '../components/deeptms/PatientGuide';
import { SuitabilityQuiz, type QuizSummary } from '../components/deeptms/SuitabilityQuiz';
import { BookingForm, type BookingPrefill } from '../components/deeptms/BookingForm';
import {
  CARE_PHASES, CLINIC, COILS, COMPARISON, FAQS, HIGHLIGHTS, SECTION_LINKS, STAGES,
} from '../components/deeptms/content';

const SITE_URL = import.meta.env.VITE_SITE_URL || 'https://drraviraj.com';
const PAGE_PATH = '/deeptms';

const WASH = 'linear-gradient(135deg, #FCF5FC 0%, #F8EEF8 40%, #FCF5FC 70%, #F8EEF8 100%)';

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const smooth = !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
  history.replaceState(null, '', `#${id}`);
}

/** In-page anchor that scrolls smoothly and keeps the hash shareable. */
function Jump({ to, className, children }: { to: string; className?: string; children: ReactNode }) {
  const onClick = (e: MouseEvent) => { e.preventDefault(); scrollToId(to); };
  return <a href={`#${to}`} onClick={onClick} className={className}>{children}</a>;
}

function SectionHeading({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) {
  return (
    <div className="text-center max-w-3xl mx-auto mb-10">
      {eyebrow && <p className="text-xs uppercase tracking-widest text-accent font-sans font-semibold mb-2">{eyebrow}</p>}
      <h2 className="text-2xl md:text-3xl font-serif font-bold text-text-heading mb-3">{title}</h2>
      {intro && <p className="text-sm md:text-base text-text-body font-sans leading-relaxed">{intro}</p>}
    </div>
  );
}

function CoilProtocols() {
  const [active, setActive] = useState(COILS[0].id);
  const coil = COILS.find((c) => c.id === active)!;
  return (
    <Card className="p-0">
      <div role="tablist" aria-label="BrainsWay coil systems" className="grid grid-cols-3 border-b border-gray-100">
        {COILS.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={c.id === active}
            onClick={() => setActive(c.id)}
            className={clsx(
              'px-3 py-3.5 text-xs sm:text-sm font-sans font-semibold transition-colors border-b-2',
              c.id === active ? 'border-accent text-accent bg-accent/5' : 'border-transparent text-text-body hover:bg-cream'
            )}
          >
            {c.tab}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="p-6 md:p-8 grid lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3">
          <h3 className="text-xl font-serif font-bold text-text-heading mb-4">{coil.title}</h3>
          {coil.paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="text-sm text-text-body font-sans leading-relaxed mb-3">{p}</p>
          ))}
        </div>
        <dl className="lg:col-span-2 grid grid-cols-2 gap-3 content-start">
          {coil.stats.map((s) => (
            <div key={s.label} className="bg-cream rounded-xl p-4">
              <dt className="text-[10px] uppercase tracking-wide text-text-light font-sans">{s.label}</dt>
              <dd className="text-sm font-sans font-semibold text-accent mt-1">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Card>
  );
}

function ComparisonTable() {
  return (
    <div className="mt-10">
      <h3 className="text-xl font-serif font-bold text-text-heading mb-1 text-center">Clinical comparison across depression and OCD therapies</h3>
      <p className="text-sm text-text-body font-sans text-center mb-6">
        How BrainsWay Deep TMS compares with older Figure-8 TMS systems and systemic oral medications.
      </p>
      <div className="overflow-x-auto rounded-xl shadow-card bg-white">
        <table className="w-full min-w-[640px] text-sm font-sans">
          <thead>
            <tr className="bg-brand/10 text-left">
              <th scope="col" className="px-4 py-3 font-semibold text-text-heading">Clinical parameter</th>
              {COMPARISON.columns.map((c, i) => (
                <th key={c} scope="col" className={clsx('px-4 py-3 font-semibold', i === 0 ? 'text-accent' : 'text-text-heading')}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {COMPARISON.rows.map((r) => (
              <tr key={r.param} className="border-t border-gray-100 align-top">
                <th scope="row" className="px-4 py-3 text-left font-semibold text-text-heading">{r.param}</th>
                {r.values.map((v, i) => (
                  <td key={i} className={clsx('px-4 py-3 text-text-body', i === 0 && 'bg-accent/5 font-medium text-text-heading')}>{v}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    name: 'BrainsWay Deep TMS — Index Speciality Clinic',
    url: `${SITE_URL}${PAGE_PATH}`,
    telephone: '+977-9856085995',
    medicalSpecialty: 'Psychiatric',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Shantipath 10, Street no. 10-8.1, Amarsingh',
      addressLocality: 'Pokhara',
      addressRegion: 'Gandaki',
      addressCountry: 'NP',
    },
    openingHoursSpecification: [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    }],
    availableService: {
      '@type': 'MedicalTherapy',
      name: 'Deep Transcranial Magnetic Stimulation (BrainsWay Deep TMS)',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  },
];

export default function DeepTms() {
  const location = useLocation();
  const [prefill, setPrefill] = useState<BookingPrefill | null>(null);

  // Honour deep links like /deeptms#consultation once the sections exist.
  // Keyed on location.key too, so the header's "Book a Consultation" re-scrolls
  // even when the hash is already #consultation.
  useEffect(() => {
    const id = location.hash.replace('#', '');
    if (!id) return;
    const raf = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }));
    return () => cancelAnimationFrame(raf);
  }, [location.hash, location.key]);

  const handleTransfer = (s: QuizSummary) => {
    setPrefill((p) => ({ condition: s.condition, notes: s.notes, nonce: (p?.nonce ?? 0) + 1 }));
    scrollToId('consultation');
  };

  return (
    <div className="bg-cream">
      <Seo
        title="BrainsWay Deep TMS in Pokhara, Nepal"
        path={PAGE_PATH}
        description="Nepal's first and only FDA-cleared BrainsWay Deep TMS center at Index Speciality Clinic, Pokhara — non-invasive treatment for depression, OCD and smoking cessation, supervised by Consultant Psychiatrist Dr. Ravi Raj Timasina."
        jsonLd={jsonLd}
      />

      {/* ═══════ HERO ═══════ */}
      <section className="relative overflow-hidden" style={{ background: WASH }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-brand/30 via-brand-light/50 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-brand-light/40 via-brand/20 to-transparent rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 relative z-10">
          {/* Text above, full-width visualizer below — same arrangement as the original site. */}
          <div className="space-y-10 lg:space-y-12">
            <div className="space-y-5 max-w-3xl">
              <span className="inline-flex items-center gap-2 bg-white/70 rounded-full px-3 py-1 text-xs font-sans font-semibold text-accent shadow-soft">
                <Brain className="w-3.5 h-3.5" /> BrainsWay Deep TMS · Index Speciality Clinic
              </span>
              <h1 className="text-4xl lg:text-5xl font-serif font-bold leading-tight text-accent">
                Deep magnetic brain stimulation now in Pokhara
              </h1>
              <p className="text-base lg:text-lg text-text-body font-sans leading-relaxed max-w-xl">
                Nepal's only FDA-cleared BrainsWay Deep TMS center at Index Speciality Clinic, delivering non-invasive relief for depression and OCD without surgery.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <Jump to="suitability"><Button className="w-full sm:w-auto">Check treatment suitability <ArrowRight className="ml-2 w-4 h-4" /></Button></Jump>
                <Jump to="consultation"><Button variant="outline" className="w-full sm:w-auto">Book consultation</Button></Jump>
              </div>
              <nav aria-label="On this page" className="flex flex-wrap gap-2 pt-3">
                {SECTION_LINKS.map((s) => (
                  <Jump key={s.id} to={s.id} className="text-xs font-sans font-medium text-text-body bg-white/60 hover:bg-white hover:text-accent rounded-full px-3 py-1.5 transition-colors">
                    {s.label}
                  </Jump>
                ))}
              </nav>
            </div>
            <CoilVisualizer />
          </div>
        </div>
      </section>

      {/* ═══════ FIRST IN NEPAL ═══════ */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <p className="text-xs uppercase tracking-widest text-accent font-sans font-semibold mb-2">A first for Nepal</p>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-text-heading mb-4">First and only BrainsWay Deep TMS facility in Nepal</h2>
              <p className="text-sm md:text-base text-text-body font-sans leading-relaxed mb-3">
                Located at Shantipath, Amarsinghchowk in Pokhara, Index Speciality Clinic Pvt. Ltd. brings FDA-cleared Deep Transcranial Magnetic Stimulation to Nepal for the first time. Previously, patients requiring Deep TMS had to travel to India, Thailand, or overseas for multi-week treatment courses.
              </p>
              <p className="text-sm md:text-base text-text-body font-sans leading-relaxed">
                All neurostimulation protocols are supervised directly by Consultant Psychiatrist Dr. Ravi Raj Timasina. Our Pokhara clinic serves residents across Gandaki Province as well as patients traveling from Kathmandu, Chitwan, Butwal, Dharan, and abroad.
              </p>
            </div>
            <div className="space-y-4">
              {HIGHLIGHTS.map((h, i) => {
                const Icon = [Stethoscope, ShieldCheck, Users][i];
                const tint = ['bg-svc-pink', 'bg-svc-blue', 'bg-svc-green'][i];
                const iconColor = ['text-svc-pink-icon', 'text-svc-blue-icon', 'text-svc-green-icon'][i];
                return (
                  <div key={h.title} className={`${tint} rounded-xl p-5 flex gap-4`}>
                    <div className={`w-11 h-11 bg-white/70 rounded-full flex items-center justify-center flex-shrink-0 ${iconColor}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-serif font-bold text-accent mb-1">{h.title}</h3>
                      <p className="text-sm text-text-body font-sans leading-relaxed">{h.body}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ COIL SYSTEMS ═══════ */}
      <section id="technology" className="py-16 bg-brand/5 scroll-mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Coil systems"
            title="Targeted H-Coil protocols for complex psychiatric conditions"
            intro="Select an FDA-cleared BrainsWay coil system below to examine its neuroanatomical target, clinical protocol, and evidence base."
          />
          <CoilProtocols />
          <ComparisonTable />
        </div>
      </section>

      {/* ═══════ HOW IT WORKS ═══════ */}
      <section id="how-it-works" className="py-16 bg-white scroll-mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How it works"
            title="How the H-Coil stimulates deep neural pathways"
            intro="Step through the four physiological stages of a BrainsWay Deep TMS treatment course, from cushioned helmet alignment to multi-week synaptic strengthening."
          />
          <StepSequence
            steps={STAGES}
            unit="Stage"
            ariaLabel="Treatment stages"
            art={drawProcessStage}
            artLabel="Animated cross section of the four stages of BrainsWay H-Coil neuromodulation"
          />
        </div>
      </section>

      {/* ═══════ SESSION CARE ═══════ */}
      <section id="session-care" className="py-16 bg-brand/5 scroll-mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Session care"
            title="What to do before, during, and after your session"
            intro="Follow the three phases of an outpatient visit at Index Speciality Clinic in Pokhara so you arrive prepared, stay comfortable during stimulation, and return immediately to your day."
          />
          <StepSequence
            steps={CARE_PHASES}
            unit="Phase"
            ariaLabel="Session phases"
            durationMs={6500}
            art={drawCarePhase}
            artLabel="Animated patient care sequence: preparation before the session, comfortable H-Coil stimulation during it, and immediate return to daily life after"
          />
        </div>
      </section>

      {/* ═══════ PATIENT GUIDE ═══════ */}
      <section id="patient-guide" className="py-16 bg-white scroll-mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Patient guide"
            title="Understanding the need and preparing for treatment"
            intro="Learn why Deep TMS is recommended, review your pre-procedure preparation checklist, check safety guidelines, and see what happens during each visit in Pokhara."
          />
          <PatientGuide />
        </div>
      </section>

      {/* ═══════ SUITABILITY ═══════ */}
      <section id="suitability" className="py-16 bg-brand/5 scroll-mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <SectionHeading
            eyebrow="Suitability"
            title="Treatment suitability pre-screening"
            intro="Answer three brief clinical questions to check your initial suitability for BrainsWay Deep TMS at Index Speciality Clinic, Pokhara, and transfer your summary to the booking form."
          />
          <SuitabilityQuiz onTransfer={handleTransfer} />
        </div>
      </section>

      {/* ═══════ CONSULTATION ═══════ */}
      <section id="consultation" className="py-16 bg-white scroll-mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Book consultation"
            title="Book a Deep TMS consultation in Pokhara"
            intro="Request a confidential evaluation with Consultant Psychiatrist Dr. Ravi Raj Timasina at Index Speciality Clinic Pvt. Ltd. Whether you live in Pokhara or are traveling from elsewhere in Nepal, our team will coordinate your initial screening and treatment schedule."
          />
          <div className="grid lg:grid-cols-5 gap-8">
            <div className="lg:col-span-2 space-y-5">
              <Card className="p-6 space-y-5">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-sans font-semibold text-text-heading text-sm">Clinic location</p>
                    <a href={CLINIC.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-text-body font-sans hover:text-accent">
                      {CLINIC.name}<br />{CLINIC.address}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-sans font-semibold text-text-heading text-sm">Outpatient clinic hours</p>
                    <p className="text-sm text-text-body font-sans">{CLINIC.hours}</p>
                    <p className="text-xs text-text-light font-sans">Saturday: Closed</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-sans font-semibold text-text-heading text-sm">Phone</p>
                    <a href={CLINIC.phoneHref} className="text-sm text-text-body font-sans hover:text-accent">{CLINIC.phoneDisplay}</a>
                    <a href={CLINIC.whatsappHref} target="_blank" rel="noopener noreferrer" className="mt-1 flex items-center gap-1.5 text-sm font-sans font-medium text-[#25D366] hover:text-[#128C7E]">
                      <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
                    </a>
                  </div>
                </div>
              </Card>
              <div className="bg-svc-blue rounded-xl p-6 flex gap-4">
                <Plane className="w-5 h-5 text-svc-blue-icon mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-serif font-bold text-text-heading text-sm mb-1">Patients traveling from outside Gandaki Province</p>
                  <p className="text-sm text-text-body font-sans leading-relaxed">
                    We offer pre-visit video or phone consultations before you travel to Pokhara, along with guidance on nearby stays around Amarsinghchowk and Lakeside.
                  </p>
                </div>
              </div>
              <div className="rounded-xl overflow-hidden h-56 shadow-card bg-gray-100 group">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3621.3430959114517!2d83.99674447548954!3d28.2059491033243!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399595ad32ca45f5%3A0x321bd3c0d4d907a1!2sIndex%20Speciality%20Clinic!5e1!3m2!1sen!2snp!4v1778233912166!5m2!1sen!2snp"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Map of Index Speciality Clinic, Pokhara"
                  className="grayscale group-hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </div>

            <Card className="lg:col-span-3 p-6 md:p-8 h-fit relative">
              <h3 className="text-xl font-serif font-bold text-text-heading mb-1">Confidential screening and appointment request</h3>
              <p className="text-sm text-text-body font-sans mb-6">
                Share a few details and our clinical coordinator will call or WhatsApp you to arrange your screening.
              </p>
              <BookingForm prefill={prefill} />
            </Card>
          </div>
        </div>
      </section>

      {/* ═══════ FAQ ═══════ */}
      <section id="faq" className="py-16 bg-brand/5 scroll-mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
          <div className="space-y-3">
            {FAQS.map((f) => (
              <details key={f.q} className="group bg-white rounded-xl shadow-soft open:shadow-card transition-shadow">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-5 py-4 font-sans font-semibold text-sm text-text-heading [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ChevronDown className="w-4 h-4 text-accent flex-shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <p className="px-5 pb-5 text-sm text-text-body font-sans leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
          <div className="text-center mt-10">
            <Jump to="consultation"><Button>Book a Deep TMS consultation <ArrowRight className="ml-2 w-4 h-4" /></Button></Jump>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <div className="bg-white border-t border-gray-100">
        <p className="container mx-auto px-4 py-6 text-center text-xs text-text-light font-sans max-w-3xl">
          {CLINIC.name}, {CLINIC.address} · Medical supervision by Consultant Psychiatrist Dr. Ravi Raj Timasina.
          Educational information on this page supports informed patient care and does not replace an in-person psychiatric evaluation.
        </p>
      </div>
    </div>
  );
}
