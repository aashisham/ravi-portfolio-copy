/**
 * Three-question suitability pre-screen. Nothing is stored or sent from here:
 * the summary is only handed to the booking form (onTransfer) if the visitor
 * chooses to.
 */
import { useState } from 'react';
import clsx from 'clsx';
import { ArrowLeft, ArrowRight, RotateCcw, Send, CheckCircle2, AlertTriangle } from 'lucide-react';
import { Button } from '../ui/Button';
import { QUIZ_CONDITIONS, QUIZ_HISTORY, QUIZ_SAFETY, type SafetyLevel } from './content';

export interface QuizSummary {
  condition: string;
  notes: string;
}

interface Option { value: string; title: string; body: string }

const STEP_LABELS = [
  'Step 1 of 3: Primary clinical condition',
  'Step 2 of 3: Prior treatment history',
  'Step 3 of 3: Metal and implant safety check',
  'Pre-screening complete',
];

function OptionList({
  name, options, value, onChange,
}: { name: string; options: Option[]; value: string; onChange: (v: string) => void }) {
  return (
    <div role="radiogroup" aria-label={name} className="grid sm:grid-cols-2 gap-3">
      {options.map((o) => {
        const selected = value === o.value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(o.value)}
            className={clsx(
              'text-left rounded-xl p-4 border-2 transition-all',
              selected ? 'border-accent bg-accent/5 shadow-soft' : 'border-gray-100 bg-white hover:border-accent/40'
            )}
          >
            <span className="flex items-start gap-3">
              <span className={clsx(
                'mt-0.5 w-4 h-4 rounded-full border-2 flex-shrink-0',
                selected ? 'border-accent bg-accent ring-2 ring-white ring-inset' : 'border-gray-300'
              )} />
              <span>
                <span className="block text-sm font-sans font-semibold text-text-heading">{o.title}</span>
                <span className="block text-xs font-sans text-text-body mt-1 leading-relaxed">{o.body}</span>
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function SuitabilityQuiz({ onTransfer }: { onTransfer: (s: QuizSummary) => void }) {
  const [step, setStep] = useState(0);
  const [condition, setCondition] = useState('');
  const [history, setHistory] = useState('');
  const [safety, setSafety] = useState('');
  const [error, setError] = useState(false);

  const coil = QUIZ_CONDITIONS.find((c) => c.value === condition)?.coil ?? '';
  const safetyLevel: SafetyLevel = QUIZ_SAFETY.find((s) => s.value === safety)?.level ?? 'standard';

  const answers = [condition, history, safety];
  const next = () => {
    if (!answers[step]) { setError(true); return; }
    setError(false);
    setStep((s) => s + 1);
  };
  const back = () => { setError(false); setStep((s) => s - 1); };
  const restart = () => { setCondition(''); setHistory(''); setSafety(''); setError(false); setStep(0); };

  const result = (() => {
    if (safetyLevel === 'implant') {
      return {
        tone: 'warn' as const,
        title: 'Direct psychiatrist implant clearance required',
        text: `Because you noted an electronic or metallic implant near the head or neck, Dr. Ravi Raj Timasina must verify exact implant material and distance before clearing treatment with the BrainsWay ${coil}.`,
      };
    }
    if (safetyLevel === 'seizure') {
      return {
        tone: 'warn' as const,
        title: 'Eligible pending neurological risk-benefit evaluation',
        text: `BrainsWay Deep TMS (${coil}) is FDA-cleared for ${condition}. With a prior seizure history, Dr. Ravi Raj Timasina will perform an individualized neurological review and Motor Threshold calibration.`,
      };
    }
    return {
      tone: 'ok' as const,
      title: 'Strong candidate profile for BrainsWay Deep TMS',
      text: `Your selection of ${condition} (${history.toLowerCase()}) and standard magnetic safety profile align closely with the FDA-cleared BrainsWay ${coil} protocol at Index Speciality Clinic, Pokhara.`,
    };
  })();

  const transfer = () =>
    onTransfer({
      condition,
      notes: `Pre-screening summary: ${condition} (${coil}). History: ${history}. Safety: ${safety}.`,
    });

  const errorText = ['Please select a primary condition to continue.', 'Please select your prior treatment background.', 'Please select a safety screening option.'][step];

  return (
    <div className="bg-white rounded-2xl shadow-card p-6 md:p-8">
      <div className="flex items-center justify-between mb-2">
        <p className="text-xs font-sans font-semibold text-accent" aria-live="polite">{STEP_LABELS[step]}</p>
      </div>
      <div className="h-1.5 bg-gray-100 rounded-full mb-6 overflow-hidden">
        <div className="h-full bg-accent rounded-full transition-all duration-500" style={{ width: `${Math.min(step + 1, 3) / 3 * 100}%` }} />
      </div>

      {step === 0 && (
        <>
          <h3 className="text-lg font-serif font-bold text-text-heading mb-4">1. Which primary condition are you seeking treatment for?</h3>
          <OptionList name="Primary condition" options={QUIZ_CONDITIONS} value={condition} onChange={(v) => { setCondition(v); setError(false); }} />
        </>
      )}
      {step === 1 && (
        <>
          <h3 className="text-lg font-serif font-bold text-text-heading mb-4">2. What has been your prior treatment history?</h3>
          <OptionList name="Prior treatment history" options={QUIZ_HISTORY} value={history} onChange={(v) => { setHistory(v); setError(false); }} />
        </>
      )}
      {step === 2 && (
        <>
          <h3 className="text-lg font-serif font-bold text-text-heading mb-4">3. Metal and medical implant safety check</h3>
          <OptionList name="Safety check" options={QUIZ_SAFETY} value={safety} onChange={(v) => { setSafety(v); setError(false); }} />
        </>
      )}

      {step === 3 && (
        <div>
          <div className={clsx('flex items-start gap-3 rounded-xl p-5 mb-5', result.tone === 'ok' ? 'bg-svc-green/70' : 'bg-svc-pink/70')}>
            {result.tone === 'ok'
              ? <CheckCircle2 className="w-6 h-6 text-svc-green-icon flex-shrink-0" />
              : <AlertTriangle className="w-6 h-6 text-svc-pink-icon flex-shrink-0" />}
            <div>
              <h3 className="text-lg font-serif font-bold text-text-heading mb-1">{result.title}</h3>
              <p className="text-sm font-sans text-text-body leading-relaxed">{result.text}</p>
            </div>
          </div>
          <dl className="grid sm:grid-cols-3 gap-3 mb-6">
            {[
              ['Condition', condition],
              ['Protocol system', `BrainsWay ${coil}`],
              ['Safety status', safety],
            ].map(([k, v]) => (
              <div key={k} className="bg-cream rounded-lg p-3">
                <dt className="text-[10px] uppercase tracking-wide text-text-light font-sans">{k}</dt>
                <dd className="text-xs font-sans font-semibold text-text-heading mt-1">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="text-xs text-text-light font-sans mb-5">
            This pre-screen is educational only and does not replace an in-person psychiatric evaluation.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button type="button" onClick={transfer}>
              <Send className="w-4 h-4 mr-2" /> Transfer summary to consultation form
            </Button>
            <Button type="button" variant="ghost" onClick={restart}>
              <RotateCcw className="w-4 h-4 mr-2" /> Restart screening
            </Button>
          </div>
        </div>
      )}

      {step < 3 && (
        <>
          {error && <p className="text-xs text-red-600 font-sans mt-4" role="alert">{errorText}</p>}
          <div className="flex justify-between gap-3 mt-6">
            {step > 0 ? (
              <Button type="button" variant="ghost" onClick={back}>
                <ArrowLeft className="w-4 h-4 mr-2" /> Back
              </Button>
            ) : <span />}
            <Button type="button" onClick={next}>
              {step === 2 ? 'View suitability summary' : step === 0 ? 'Continue to treatment history' : 'Continue to safety screening'}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
