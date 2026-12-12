/**
 * Auto-advancing tabbed walkthrough used by "How it works" (4 stages) and
 * "Session care" (3 phases). Autoplays only while on screen, starts paused
 * when the visitor prefers reduced motion, and any tab click restarts the
 * timer on that step.
 */
import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { Pause, Play, CheckCircle2 } from 'lucide-react';
import type { SequenceStep } from './content';
import type { StepArt } from './stepArt';
import { StepCanvas } from './StepCanvas';

interface Props {
  steps: SequenceStep[];
  /** "Stage" or "Phase" — used in the counter label. */
  unit: string;
  durationMs?: number;
  ariaLabel: string;
  /** Optional animated artwork for each step (ported from the Google Site). */
  art?: StepArt;
  artLabel?: string;
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export function StepSequence({ steps, unit, durationMs = 6000, ariaLabel, art, artLabel }: Props) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());
  const [visible, setVisible] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // Only run the timer while the section is on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setVisible(true); return; }
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = playing && visible;

  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => setActive((i) => (i + 1) % steps.length), durationMs);
    return () => window.clearTimeout(t);
  }, [running, active, durationMs, steps.length]);

  const step = steps[active];
  const Icon = step.icon;

  return (
    <div ref={rootRef} className="bg-white rounded-2xl shadow-card overflow-hidden">
      {/* Tabs + play toggle */}
      <div className="flex flex-col md:flex-row md:items-center gap-3 p-4 border-b border-gray-100">
        <div role="tablist" aria-label={ariaLabel} className="flex flex-wrap gap-2 flex-grow">
          {steps.map((s, i) => (
            <button
              key={s.tab}
              type="button"
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={clsx(
                'px-3 py-1.5 rounded-full text-xs font-sans font-semibold transition-colors',
                i === active ? 'bg-accent text-white' : 'bg-brand/10 text-text-body hover:bg-brand/20'
              )}
            >
              {steps.length > 3 ? `${i + 1}. ` : ''}{s.tab}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-pressed={!playing}
          className="inline-flex items-center gap-1.5 text-xs font-sans font-medium text-text-body hover:text-accent self-start md:self-auto"
        >
          {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          {playing ? 'Pause sequence' : 'Play sequence'}
        </button>
      </div>

      {/* Overall progress + per-step countdown */}
      <div className="h-1 bg-gray-100 relative">
        <div
          className="absolute inset-y-0 left-0 bg-accent/30 transition-all duration-500"
          style={{ width: `${((active + 1) / steps.length) * 100}%` }}
        />
        {running && (
          <div
            key={active}
            className="absolute inset-y-0 bg-accent origin-left"
            style={{
              left: `${(active / steps.length) * 100}%`,
              width: `${100 / steps.length}%`,
              animation: `tms-timer ${durationMs}ms linear forwards`,
            }}
          />
        )}
      </div>

      <div role="tabpanel" className={clsx('grid', art ? 'lg:grid-cols-12' : 'md:grid-cols-5')}>
        {/* Visual */}
        {art ? (
          <div className="lg:col-span-7 p-4 md:p-6 lg:pr-0">
            <StepCanvas draw={art} step={active} loopMs={durationMs} active={visible} label={artLabel ?? ariaLabel} />
            <div className="flex items-center justify-center gap-3 mt-3">
              <p className="text-xs uppercase tracking-widest text-text-light font-sans">
                {unit} {active + 1} of {steps.length}
              </p>
              <div className="flex gap-1.5">
                {steps.map((_, i) => (
                  <span key={i} className={clsx('h-1.5 rounded-full transition-all', i === active ? 'w-6 bg-accent' : 'w-1.5 bg-accent/30')} />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div
            className="md:col-span-2 p-8 flex flex-col items-center justify-center text-center"
            style={{ background: 'linear-gradient(135deg, #F8EEF8 0%, #F5E2E8 60%, #FCF5FC 100%)' }}
          >
            <div className="w-24 h-24 rounded-full bg-white shadow-card flex items-center justify-center text-accent">
              <Icon className="w-11 h-11" />
            </div>
            <p className="mt-4 text-xs uppercase tracking-widest text-text-light font-sans">
              {unit} {active + 1} of {steps.length}
            </p>
            <div className="flex gap-1.5 mt-3">
              {steps.map((_, i) => (
                <span key={i} className={clsx('h-1.5 rounded-full transition-all', i === active ? 'w-6 bg-accent' : 'w-1.5 bg-accent/30')} />
              ))}
            </div>
          </div>
        )}

        {/* Copy */}
        <div className={clsx('p-6 md:p-8', art ? 'lg:col-span-5' : 'md:col-span-3')} aria-live="polite">
          <h3 className="text-xl font-serif font-bold text-text-heading mb-3">{step.title}</h3>
          <p className="text-sm text-text-body font-sans leading-relaxed mb-5">{step.description}</p>

          {step.meta && (
            <dl className={clsx('grid sm:grid-cols-3 gap-3', art && 'lg:grid-cols-1')}>
              {step.meta.map((m) => (
                <div key={m.label} className="bg-cream rounded-lg p-3">
                  <dt className="text-[10px] uppercase tracking-wide text-text-light font-sans">{m.label}</dt>
                  <dd className="text-xs font-sans font-semibold text-text-heading mt-1">{m.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {step.points && (
            <ul className="space-y-3">
              {step.points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-sm text-text-body font-sans">
                  <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
