import { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, Wind, Sparkles, Bird, CloudRain, Waves, VolumeX } from 'lucide-react';

type Phase = 'setup' | 'active' | 'completed';
type Music = 'Birds' | 'Rainfall' | 'Water Flow' | 'None';
type Breath = 'Inhale' | 'Hold' | 'Exhale';

const TOTAL_CYCLES = 3;

const MUSIC_OPTIONS: { id: Music; label: string; icon: typeof Bird; src: string | null }[] = [
  { id: 'Birds', label: 'Birds', icon: Bird, src: '/audio/birds.mp3' },
  { id: 'Rainfall', label: 'Rainfall', icon: CloudRain, src: '/audio/rainfall.mp3' },
  { id: 'Water Flow', label: 'Water Flow', icon: Waves, src: '/audio/water-flow.mp3' },
  { id: 'None', label: 'Silent', icon: VolumeX, src: null },
];

const BREATH_LABEL: Record<Breath, string> = {
  Inhale: 'Breathe In…',
  Hold: 'Hold…',
  Exhale: 'Breathe Out…',
};

export function BreathingExercise() {
  const [phase, setPhase] = useState<Phase>('setup');
  const [duration, setDuration] = useState(4);
  const [music, setMusic] = useState<Music>('Birds');
  const [currentCycle, setCurrentCycle] = useState(1);
  const [breathState, setBreathState] = useState<Breath>('Inhale');
  const [visible, setVisible] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const musicSrc = MUSIC_OPTIONS.find((m) => m.id === music)?.src ?? null;

  // ── Breathing sequence: Inhale → Hold → Exhale, repeated 3× ──
  useEffect(() => {
    if (phase !== 'active') return;
    const t = setTimeout(() => {
      if (breathState === 'Inhale') {
        setBreathState('Hold');
      } else if (breathState === 'Hold') {
        setBreathState('Exhale');
      } else {
        // Exhale finished
        if (currentCycle >= TOTAL_CYCLES) {
          setPhase('completed');
        } else {
          setCurrentCycle((c) => c + 1);
          setBreathState('Inhale');
        }
      }
    }, duration * 1000);
    return () => clearTimeout(t);
  }, [phase, breathState, currentCycle, duration]);

  // Mount the circle small, then grow — so the first inhale animates.
  useEffect(() => {
    if (phase !== 'active') {
      setVisible(false);
      return;
    }
    const id = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(id);
  }, [phase]);

  // ── Ambient audio: play while active, stop otherwise ──
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (phase === 'active' && musicSrc) {
      audio.currentTime = 0;
      audio.play().catch(() => {
        /* autoplay blocked or file missing — fail silently */
      });
    } else {
      audio.pause();
    }
  }, [phase, musicSrc]);

  const start = () => {
    setCurrentCycle(1);
    setBreathState('Inhale');
    setPhase('active');
  };

  const reset = () => {
    setPhase('setup');
    setCurrentCycle(1);
    setBreathState('Inhale');
    setVisible(false);
  };

  const expanded = visible && (breathState === 'Inhale' || breathState === 'Hold');

  return (
    <div className="relative rounded-2xl overflow-hidden border border-brand/10 bg-gradient-to-br from-[#FCF5FC] via-[#F3ECFA] to-[#EAF2F4]">
      <style>{`
        @keyframes beFade { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
        .be-fade { animation: beFade 0.6s ease both; }
      `}</style>
      <audio ref={audioRef} src={musicSrc ?? undefined} loop preload="none" />

      <div className="px-6 py-12 md:py-16 min-h-[480px] flex flex-col items-center justify-center text-center">
        {/* ── Phase 1: Setup ── */}
        {phase === 'setup' && (
          <div className="w-full max-w-md mx-auto">
            <div className="w-16 h-16 rounded-full bg-white/70 flex items-center justify-center mx-auto mb-5 text-brand shadow-soft">
              <Wind size={30} />
            </div>
            <h3 className="text-2xl font-serif font-bold text-text-heading mb-3">Breathing Exercise</h3>
            <p className="text-sm text-text-body font-sans mb-8 leading-relaxed">
              Find a quiet space, sit comfortably, and relax your shoulders.
            </p>

            {/* Duration */}
            <div className="mb-7 text-left">
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-sans font-medium text-text-heading">Seconds per breath phase</label>
                <span className="text-sm font-sans font-bold text-brand">{duration}s</span>
              </div>
              <input
                type="range"
                min={3}
                max={8}
                step={1}
                value={duration}
                onChange={(e) => setDuration(parseInt(e.target.value, 10))}
                className="w-full accent-brand cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-text-light font-sans mt-1">
                <span>3s</span><span>8s</span>
              </div>
            </div>

            {/* Background sound */}
            <div className="mb-8 text-left">
              <label className="text-sm font-sans font-medium text-text-heading block mb-2">Background sound</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {MUSIC_OPTIONS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMusic(m.id)}
                    className={`flex flex-col items-center gap-1.5 py-3 rounded-xl border-2 text-xs font-sans transition-colors ${
                      music === m.id ? 'border-brand bg-brand/5 text-brand' : 'border-gray-100 text-text-body hover:border-brand/40'
                    }`}
                  >
                    <m.icon size={18} /> {m.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={start}
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-brand text-white font-sans font-medium shadow-soft hover:bg-sage transition-colors"
            >
              <Play size={18} /> Start Exercise
            </button>
          </div>
        )}

        {/* ── Phase 2: Active ── */}
        {phase === 'active' && (
          <div className="flex flex-col items-center">
            <p className="text-xs uppercase tracking-[0.2em] font-sans font-semibold text-text-light mb-6">
              Cycle {currentCycle} of {TOTAL_CYCLES}
            </p>

            {/* Prompt — above the orb, constant size, fades on each change */}
            <div className="h-9 mb-8 flex items-center justify-center">
              <span key={breathState} className="be-fade text-2xl md:text-3xl font-serif font-semibold text-brand">
                {BREATH_LABEL[breathState]}
              </span>
            </div>

            <div className="relative w-[280px] h-[280px] flex items-center justify-center mb-10">
              {/* Soft glow */}
              <div
                className="absolute w-[200px] h-[200px] rounded-full bg-brand/25 blur-2xl"
                style={{
                  transform: `scale(${expanded ? 1.15 : 0.72})`,
                  transition: `transform ${duration}s ease-in-out`,
                }}
              />
              {/* Breathing orb */}
              <div
                className="absolute w-[200px] h-[200px] rounded-full bg-gradient-to-br from-brand to-brand-light shadow-card"
                style={{
                  transform: `scale(${expanded ? 1 : 0.72})`,
                  transition: `transform ${duration}s ease-in-out`,
                }}
              />
              {/* Subtle inner ring for depth (scales with the orb) */}
              <div
                className="absolute w-[200px] h-[200px] rounded-full border border-white/30"
                style={{
                  transform: `scale(${expanded ? 0.7 : 0.5})`,
                  transition: `transform ${duration}s ease-in-out`,
                }}
              />
            </div>

            <button
              type="button"
              onClick={reset}
              className="text-xs text-text-light hover:text-accent font-sans transition-colors"
            >
              End session
            </button>
          </div>
        )}

        {/* ── Phase 3: Completed ── */}
        {phase === 'completed' && (
          <div className="w-full max-w-md mx-auto">
            <div className="w-20 h-20 rounded-full bg-white/70 flex items-center justify-center mx-auto mb-6 text-brand shadow-soft">
              <Sparkles size={36} />
            </div>
            <h3 className="text-2xl md:text-3xl font-serif font-bold text-text-heading mb-3">Congrats for doing this.</h3>
            <p className="text-text-body font-sans mb-8 leading-relaxed">Thanks for relaxing yourself.</p>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-brand text-white font-sans font-medium shadow-soft hover:bg-sage transition-colors"
            >
              <RotateCcw size={18} /> Start Over
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
