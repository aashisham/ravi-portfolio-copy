/**
 * Hero visualizer: cross-section of the brain showing how far the magnetic
 * field reaches with a BrainsWay H-Coil vs a standard Figure-8 coil. The
 * drawing is ported from the original Google Site's canvas (drawHero in
 * stepArt.ts). Animates only while on screen; under prefers-reduced-motion it
 * redraws a still frame on each change.
 */
import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { Zap } from 'lucide-react';
import { COIL_MODES, type CoilMode } from './content';
import { ART_BG, ART_BORDER, drawHero, type HeroPulse } from './stepArt';

type PulseMode = 'train' | 'single';

const PULSE_MS = 1450;
const TRAIN_INTERVAL_MS = 950;

export function CoilVisualizer() {
  const [coil, setCoil] = useState<CoilMode>('deep');
  const [pulse, setPulse] = useState<PulseMode>('train');

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pulsesRef = useRef<HeroPulse[]>([]);
  const lastTrainRef = useRef(0);
  const [visible, setVisible] = useState(false);

  const m = COIL_MODES[coil];
  const deep = coil === 'deep';

  const fire = (isDeep = deep) =>
    pulsesRef.current.push({ born: performance.now(), duration: PULSE_MS, deep: isDeep });

  // Track on-screen state so the loop stops when scrolled away.
  useEffect(() => {
    const el = canvasRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setVisible(true); return; }
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const frame = (now: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const pw = Math.max(1, Math.floor(rect.width * dpr));
      const ph = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph; }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, rect.width, rect.height);

      if (!reduced && pulse === 'train' && now - lastTrainRef.current > TRAIN_INTERVAL_MS) {
        pulsesRef.current.push({ born: now, duration: PULSE_MS, deep });
        lastTrainRef.current = now;
      }
      pulsesRef.current = pulsesRef.current.filter((p) => now - p.born < p.duration);
      drawHero(ctx, rect.width, rect.height, now, deep, pulsesRef.current, reduced);
    };

    if (reduced || !visible) {
      frame(performance.now());
      const onResize = () => frame(performance.now());
      window.addEventListener('resize', onResize);
      return () => window.removeEventListener('resize', onResize);
    }

    let raf = 0;
    const loop = (now: number) => { frame(now); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [deep, pulse, visible]);

  return (
    <div className="bg-white/80 backdrop-blur rounded-2xl shadow-card p-5 md:p-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 mb-5 border-b border-gray-100">
      <div>
        <h2 className="text-lg font-serif font-bold text-text-heading mb-1">
          H-Coil magnetic pulse &amp; penetration visualizer
        </h2>
        <p className="text-xs text-text-body font-sans">
          Compare electromagnetic reach and deep neural activation between BrainsWay H-Coil and Figure-8 coils.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-2 flex-shrink-0">
      {/* Coil toggle */}
      <div role="radiogroup" aria-label="Coil type" className="grid grid-cols-2 gap-2">
        {(Object.keys(COIL_MODES) as CoilMode[]).map((k) => (
          <button
            key={k}
            type="button"
            role="radio"
            aria-checked={coil === k}
            onClick={() => { setCoil(k); fire(k === 'deep'); }}
            className={clsx(
              'rounded-lg px-3 py-2 text-xs font-sans font-semibold transition-colors border',
              coil === k
                ? 'bg-accent text-white border-accent'
                : 'bg-white text-text-body border-gray-200 hover:border-accent/50'
            )}
          >
            {COIL_MODES[k].label}
          </button>
        ))}
      </div>

      {/* Pulse mode */}
      <div className="flex items-center gap-2">
        <div role="radiogroup" aria-label="Pulse mode" className="inline-flex rounded-lg bg-brand/10 p-0.5">
          {(['train', 'single'] as PulseMode[]).map((p) => (
            <button
              key={p}
              type="button"
              role="radio"
              aria-checked={pulse === p}
              onClick={() => { setPulse(p); fire(); }}
              className={clsx(
                'px-3 py-1 rounded-md text-[11px] font-sans font-medium transition-colors',
                pulse === p ? 'bg-white text-accent shadow-soft' : 'text-text-body'
              )}
            >
              {p === 'train' ? 'Continuous train' : 'Trigger pulse'}
            </button>
          ))}
        </div>
        {pulse === 'single' && (
          <button
            type="button"
            onClick={() => fire()}
            className="inline-flex items-center gap-1 text-[11px] font-sans font-semibold text-accent hover:text-accent-hover"
          >
            <Zap className="w-3.5 h-3.5" /> Fire pulse
          </button>
        )}
      </div>
      </div>
      </div>

      <div className="rounded-xl overflow-hidden border" style={{ background: ART_BG, borderColor: ART_BORDER }}>
        <canvas
          ref={canvasRef}
          className="w-full h-[320px] sm:h-[360px] block"
          role="img"
          aria-label={`Animated electromagnetic field propagation — ${m.label}: ${m.depth}, ${m.volume}`}
        />
      </div>

      {/* Metrics */}
      <dl className="grid grid-cols-3 gap-2 sm:gap-4 mt-4 text-center">
        {[
          ['Penetration depth', m.depth],
          ['Cortical volume', m.volume],
          ['Bilateral reach', m.reach],
        ].map(([k, v]) => (
          <div key={k} className="bg-cream rounded-lg px-2 py-2">
            <dt className="text-[10px] uppercase tracking-wide text-text-light font-sans">{k}</dt>
            <dd className="text-xs font-sans font-semibold text-text-heading mt-0.5" aria-live="polite">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
