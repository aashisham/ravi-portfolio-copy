/**
 * Deep TMS consultation request. Goes through the same pipeline as the main
 * Contact form (formService → submit-contact Edge Function → contact_submissions
 * + clinic email), tagged with the subject "Deep TMS Consultation" so it is
 * easy to filter in Admin → Submissions. The TMS-specific fields are folded
 * into the message body, so no schema change is needed.
 */
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Loader2, CheckCircle2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { Turnstile } from '../ui/Turnstile';
import { submitContactForm } from '../../services/formService';
import { CITY_OPTIONS, CONDITION_OPTIONS, MODE_OPTIONS } from './content';

export const DEEP_TMS_SUBJECT = 'Deep TMS Consultation';

interface FormValues {
  name: string;
  phone: string;
  email: string;
  city: string;
  mode: string;
  condition: string;
  notes: string;
  travel: boolean;
  _hp: string;
}

export interface BookingPrefill {
  condition: string;
  notes: string;
  /** Bumped on every transfer so repeated transfers re-apply. */
  nonce: number;
}

const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || '';

const inputCls =
  'w-full rounded-lg border-gray-200 shadow-sm focus:border-accent focus:ring-accent px-4 py-2.5 border text-sm font-sans bg-white';
const labelCls = 'block text-xs font-sans font-medium text-text-body mb-1';

function composeMessage(v: FormValues) {
  return [
    'Deep TMS consultation request',
    '',
    `Phone / WhatsApp: ${v.phone}`,
    `City or district: ${v.city}`,
    `Preferred consultation mode: ${v.mode}`,
    `Primary condition: ${v.condition}`,
    `Travel & accommodation coordination: ${v.travel ? 'Requested' : 'Not requested'}`,
    '',
    `Notes: ${v.notes?.trim() || '—'}`,
  ].join('\n');
}

export function BookingForm({ prefill }: { prefill: BookingPrefill | null }) {
  const {
    register, handleSubmit, reset, setValue, formState: { errors },
  } = useForm<FormValues>({ defaultValues: { city: '', mode: '', condition: '', travel: false } });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState<{ name: string; phone: string } | null>(null);
  const [token, setToken] = useState('');

  useEffect(() => {
    if (!prefill) return;
    setSent(null);
    if (prefill.condition) setValue('condition', prefill.condition, { shouldValidate: true });
    setValue('notes', prefill.notes);
  }, [prefill, setValue]);

  const onSubmit = async (v: FormValues) => {
    if (TURNSTILE_SITE_KEY && !token) {
      setError('Please complete the verification challenge.');
      return;
    }
    setSubmitting(true);
    setError(null);
    const result = await submitContactForm({
      name: v.name.trim(),
      email: v.email?.trim() || '',
      phone: v.phone.trim(),
      subject: DEEP_TMS_SUBJECT,
      message: composeMessage(v),
      _hp: v._hp,
      token,
    });
    setSubmitting(false);
    if (result.success) {
      setSent({ name: v.name.trim(), phone: v.phone.trim() });
      reset();
      setToken('');
    } else {
      setError(result.message);
    }
  };

  if (sent) {
    return (
      <div className="bg-svc-green/60 rounded-xl p-8 text-center">
        <CheckCircle2 className="w-10 h-10 text-svc-green-icon mx-auto mb-3" />
        <h3 className="font-serif font-bold text-xl text-text-heading mb-2">Consultation request received</h3>
        <p className="font-sans text-sm text-text-body max-w-md mx-auto">
          Thank you, {sent.name}. Our clinical coordinator will contact you on {sent.phone} shortly to arrange your Deep TMS screening.
        </p>
        <Button variant="outline" onClick={() => setSent(null)} className="mt-5 text-sm">Submit another request</Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      {/* Honeypot — hidden from humans, bots auto-fill it */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', top: '-9999px', opacity: 0, height: 0, overflow: 'hidden' }}>
        <label htmlFor="tms_hp">Leave this empty</label>
        <input {...register('_hp')} type="text" id="tms_hp" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="tms-name" className={labelCls}>Full name *</label>
          <input id="tms-name" {...register('name', { required: 'Name is required' })} className={inputCls} placeholder="Your name" autoComplete="name" />
          {errors.name && <span className="text-red-500 text-xs font-sans">{errors.name.message}</span>}
        </div>
        <div>
          <label htmlFor="tms-phone" className={labelCls}>Phone or WhatsApp number *</label>
          <input
            id="tms-phone"
            type="tel"
            {...register('phone', {
              required: 'Phone number is required',
              pattern: { value: /^[+\d][\d\s-]{6,}$/, message: 'Enter a valid phone number' },
            })}
            className={inputCls}
            placeholder="+977"
            autoComplete="tel"
          />
          {errors.phone && <span className="text-red-500 text-xs font-sans">{errors.phone.message}</span>}
        </div>
      </div>

      <div>
        <label htmlFor="tms-email" className={labelCls}>Email address (optional)</label>
        <input
          id="tms-email"
          type="email"
          {...register('email', {
            pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'Invalid email address' },
          })}
          className={inputCls}
          placeholder="you@example.com"
          autoComplete="email"
        />
        {errors.email && <span className="text-red-500 text-xs font-sans">{errors.email.message}</span>}
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="tms-city" className={labelCls}>City or district *</label>
          <select id="tms-city" {...register('city', { required: 'Please select your city or district' })} className={inputCls}>
            <option value="" disabled>Select…</option>
            {CITY_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          {errors.city && <span className="text-red-500 text-xs font-sans">{errors.city.message}</span>}
        </div>
        <div>
          <label htmlFor="tms-mode" className={labelCls}>Preferred consultation mode *</label>
          <select id="tms-mode" {...register('mode', { required: 'Please select a consultation mode' })} className={inputCls}>
            <option value="" disabled>Select…</option>
            {MODE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          {errors.mode && <span className="text-red-500 text-xs font-sans">{errors.mode.message}</span>}
        </div>
      </div>

      <div>
        <label htmlFor="tms-condition" className={labelCls}>Primary condition *</label>
        <select id="tms-condition" {...register('condition', { required: 'Please select a condition' })} className={inputCls}>
          <option value="" disabled>Select…</option>
          {CONDITION_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        {errors.condition && <span className="text-red-500 text-xs font-sans">{errors.condition.message}</span>}
      </div>

      <div>
        <label htmlFor="tms-notes" className={labelCls}>Clinical notes or pre-screening summary (optional)</label>
        <textarea id="tms-notes" {...register('notes')} rows={4} className={inputCls} placeholder="Current medications, previous treatments, or anything you'd like Dr. Timasina to know" />
      </div>

      <label className="flex items-start gap-3 text-xs font-sans text-text-body cursor-pointer">
        <input type="checkbox" {...register('travel')} className="mt-0.5 rounded border-gray-300 text-accent focus:ring-accent" />
        I am traveling from outside Gandaki Province and request travel and accommodation coordination in Pokhara.
      </label>

      <Turnstile siteKey={TURNSTILE_SITE_KEY} onToken={setToken} />

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm font-sans" role="alert">{error}</div>
      )}

      <Button type="submit" fullWidth disabled={submitting}>
        {submitting ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Sending…</> : 'Submit consultation request'}
      </Button>
      <p className="text-[11px] text-text-light font-sans text-center">
        Your details are kept confidential and used only to arrange your consultation.
      </p>
    </form>
  );
}
