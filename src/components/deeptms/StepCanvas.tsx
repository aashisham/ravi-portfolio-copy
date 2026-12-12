/**
 * Hosts a StepArt drawing (see stepArt.ts) on a HiDPI canvas. Animates with
 * requestAnimationFrame only while on screen; under prefers-reduced-motion it
 * draws a single still frame (as the original Google Site did).
 */
import { useEffect, useRef } from 'react';
import { ART_BG, ART_BORDER, type StepArt } from './stepArt';

interface Props {
  draw: StepArt;
  step: number;
  /** Length of one animation loop for a step, ms. */
  loopMs: number;
  /** Whether the section is on screen (pauses the loop when not). */
  active: boolean;
  label: string;
}

const STILL_T = 0.76;

export function StepCanvas({ draw, step, loopMs, active, label }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const startRef = useRef(performance.now());

  // Restart the per-step animation whenever the step changes.
  useEffect(() => { startRef.current = performance.now(); }, [step]);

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
      const t = reduced ? STILL_T : ((now - startRef.current) % loopMs) / loopMs;
      draw(ctx, rect.width, rect.height, step, t, reduced);
    };

    if (reduced || !active) {
      frame(performance.now());
      const onResize = () => frame(performance.now());
      window.addEventListener('resize', onResize);
      return () => window.removeEventListener('resize', onResize);
    }

    let raf = 0;
    const loop = (now: number) => { frame(now); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [draw, step, loopMs, active]);

  return (
    <div className="rounded-xl overflow-hidden border h-full" style={{ background: ART_BG, borderColor: ART_BORDER }}>
      <canvas ref={canvasRef} className="w-full h-[320px] sm:h-[360px] block" role="img" aria-label={label} />
    </div>
  );
}
