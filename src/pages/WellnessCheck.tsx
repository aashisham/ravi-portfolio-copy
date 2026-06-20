import { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
import {
  ClipboardCheck,
  ArrowRight,
  ArrowLeft,
  Share2,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ExternalLink,
} from 'lucide-react';
import { clsx } from 'clsx';
import { articleLink } from '../lib/articleLink';
import { submitAssessment } from '../services/content/assessmentService';
import { getArticlesByTags } from '../services/content/articlesService';
import { getToolsByTags } from '../services/content/toolsService';
import type { Article, Tool } from '../types/content';

const TOOL_SLUG = 'gad-2';
const TOPIC_TAGS = ['anxiety'];
const TOTAL_STEPS = 4; // q1, q2, details, results

type QuizState = {
  step: number;
  scores: { q1: number | null; q2: number | null };
};

export default function WellnessCheck() {
  const [state, setState] = useState<QuizState>({
    step: 0,
    scores: { q1: null, q2: null },
  });

  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [consent, setConsent] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [suggestedArticles, setSuggestedArticles] = useState<Article[]>([]);
  const [suggestedTools, setSuggestedTools] = useState<Tool[]>([]);
  const [shareMsg, setShareMsg] = useState<string | null>(null);

  const handleNext = () => setState((prev) => ({ ...prev, step: prev.step + 1 }));
  const handleBack = () =>
    setState((prev) => ({ ...prev, step: Math.max(0, prev.step - 1) }));

  const handleSelect = (question: 'q1' | 'q2', score: number) => {
    setState((prev) => ({
      ...prev,
      scores: { ...prev.scores, [question]: score },
    }));
    setTimeout(() => handleNext(), 300);
  };

  const totalScore = (state.scores.q1 || 0) + (state.scores.q2 || 0);
  const isHighRisk = totalScore >= 3;
  const riskLevel = isHighRisk ? 'Probable anxiety' : 'Low risk';

  const submitDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      setFormError('Please enter a valid email address.');
      return;
    }
    const ageNum = age ? parseInt(age, 10) : null;
    if (age && (Number.isNaN(ageNum!) || ageNum! < 1 || ageNum! > 120)) {
      setFormError('Please enter a valid age.');
      return;
    }
    if (!consent) {
      setFormError('Please provide consent to continue.');
      return;
    }

    setSubmitting(true);

    // Fire the submission + suggestion lookups together.
    const [, articles, tools] = await Promise.all([
      submitAssessment({
        tool_slug: TOOL_SLUG,
        email,
        age: ageNum,
        answers: { q1: state.scores.q1, q2: state.scores.q2 },
        score: totalScore,
        risk_level: riskLevel,
        consent_given: consent,
      }),
      getArticlesByTags(TOPIC_TAGS, 4),
      getToolsByTags(TOPIC_TAGS, TOOL_SLUG, 4),
    ]);

    setSuggestedArticles(articles);
    setSuggestedTools(tools);
    setSubmitting(false);
    handleNext(); // → results
  };

  const handleShare = async () => {
    const shareData = {
      title: 'Free Anxiety Self-Check',
      text: 'I found this quick, private anxiety self-check helpful — you might too.',
      url: `${window.location.origin}/selfhelp`,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(shareData.url);
        setShareMsg('Link copied to clipboard!');
        setTimeout(() => setShareMsg(null), 2500);
      }
    } catch {
      /* user cancelled the share sheet — ignore */
    }
  };

  const options = [
    { label: 'Not at all', score: 0 },
    { label: 'Several days', score: 1 },
    { label: 'More than half the days', score: 2 },
    { label: 'Nearly every day', score: 3 },
  ];

  return (
    <div className="bg-cream min-h-screen py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-accent transition-all duration-500 ease-out"
                style={{ width: `${(state.step / TOTAL_STEPS) * 100}%` }}
              ></div>
            </div>
            <p className="text-right text-xs text-text-light mt-2 font-sans">
              Step {state.step} of {TOTAL_STEPS}
            </p>
          </div>

          <Card className="p-8 md:p-12 min-h-[400px] flex flex-col justify-center relative overflow-hidden">
            {/* Step 0: Intro */}
            {state.step === 0 && (
              <div className="text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6 text-accent">
                  <ClipboardCheck size={40} />
                </div>
                <h1 className="text-3xl font-serif font-bold text-text-heading mb-4">GAD-2 Anxiety Screening</h1>
                <p className="text-base text-text-body mb-8 leading-relaxed font-sans">
                  This quick 2-question screening tool can help you identify if you might be experiencing symptoms of anxiety.
                  <br /><br />
                  <span className="text-sm italic text-text-light bg-cream px-4 py-2 rounded-lg border border-gray-100 inline-block font-sans">
                    Disclaimer: This is for informational purposes only and is not a medical diagnosis.
                  </span>
                </p>
                <Button onClick={handleNext} className="text-base px-8 py-3">
                  Start Check-in <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            )}

            {/* Step 1: Question 1 */}
            {state.step === 1 && (
              <div className="animate-in fade-in slide-in-from-right-8 duration-500">
                <span className="text-sage-dark font-sans font-bold uppercase tracking-wider text-xs">Question 1 of 2</span>
                <h2 className="text-xl md:text-2xl font-serif font-bold text-text-heading mt-2 mb-8">
                  Over the last 2 weeks, how often have you been bothered by feeling nervous, anxious, or on edge?
                </h2>
                <div className="space-y-3">
                  {options.map((opt) => (
                    <button
                      key={opt.score}
                      onClick={() => handleSelect('q1', opt.score)}
                      className={clsx(
                        'w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-center group hover:border-accent hover:bg-accent/5',
                        state.scores.q1 === opt.score ? 'border-accent bg-accent/5' : 'border-gray-100 bg-white'
                      )}
                    >
                      <div className={clsx(
                        'w-5 h-5 rounded-full border-2 mr-4 flex items-center justify-center flex-shrink-0',
                        state.scores.q1 === opt.score ? 'border-accent bg-accent' : 'border-gray-300 group-hover:border-accent'
                      )}>
                        {state.scores.q1 === opt.score && <div className="w-2 h-2 bg-white rounded-full" />}
                      </div>
                      <span className="text-sm font-sans font-medium text-text-body">{opt.label}</span>
                    </button>
                  ))}
                </div>
                <div className="mt-8 flex justify-start">
                  <button onClick={handleBack} className="text-text-light hover:text-accent flex items-center text-sm font-sans transition-colors">
                    <ArrowLeft className="mr-2 w-4 h-4" /> Back
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Question 2 */}
            {state.step === 2 && (
              <div className="animate-in fade-in slide-in-from-right-8 duration-500">
                <span className="text-sage-dark font-sans font-bold uppercase tracking-wider text-xs">Question 2 of 2</span>
                <h2 className="text-xl md:text-2xl font-serif font-bold text-text-heading mt-2 mb-8">
                  Over the last 2 weeks, how often have you been bothered by not being able to stop or control worrying?
                </h2>
                <div className="space-y-3">
                  {options.map((opt) => (
                    <button
                      key={opt.score}
                      onClick={() => handleSelect('q2', opt.score)}
                      className={clsx(
                        'w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-center group hover:border-accent hover:bg-accent/5',
                        state.scores.q2 === opt.score ? 'border-accent bg-accent/5' : 'border-gray-100 bg-white'
                      )}
                    >
                      <div className={clsx(
                        'w-5 h-5 rounded-full border-2 mr-4 flex items-center justify-center flex-shrink-0',
                        state.scores.q2 === opt.score ? 'border-accent bg-accent' : 'border-gray-300 group-hover:border-accent'
                      )}>
                        {state.scores.q2 === opt.score && <div className="w-2 h-2 bg-white rounded-full" />}
                      </div>
                      <span className="text-sm font-sans font-medium text-text-body">{opt.label}</span>
                    </button>
                  ))}
                </div>
                <div className="mt-8 flex justify-start">
                  <button onClick={handleBack} className="text-text-light hover:text-accent flex items-center text-sm font-sans transition-colors">
                    <ArrowLeft className="mr-2 w-4 h-4" /> Back
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Details (email + age) */}
            {state.step === 3 && (
              <form onSubmit={submitDetails} className="animate-in fade-in slide-in-from-right-8 duration-500">
                <h2 className="text-xl md:text-2xl font-serif font-bold text-text-heading mb-2">Almost done</h2>
                <p className="text-sm text-text-body font-sans mb-6">
                  Enter your email to receive a copy of your result. Your responses are confidential.
                </p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-sans font-medium text-text-heading mb-1">Email <span className="text-accent">*</span></label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="you@example.com"
                      className="w-full p-3 rounded-xl border-2 border-gray-100 focus:border-accent focus:outline-none font-sans text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-sans font-medium text-text-heading mb-1">Age <span className="text-text-light font-normal">(optional)</span></label>
                    <input
                      type="number"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      min={1}
                      max={120}
                      placeholder="e.g. 28"
                      className="w-full p-3 rounded-xl border-2 border-gray-100 focus:border-accent focus:outline-none font-sans text-sm"
                    />
                  </div>
                </div>

                <label className="flex items-start gap-2 mt-5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="w-4 h-4 mt-0.5 accent-accent flex-shrink-0"
                  />
                  <span className="text-xs text-text-light font-sans leading-relaxed">
                    I consent to my responses and email being stored securely and used to send me my
                    result and follow up about my well-being. Results are kept confidential and
                    retained for up to 18 months. This screening is not a medical diagnosis.
                  </span>
                </label>

                {formError && <p className="text-sm text-red-500 font-sans mt-3">{formError}</p>}

                <div className="mt-8 flex items-center justify-between">
                  <button type="button" onClick={handleBack} className="text-text-light hover:text-accent flex items-center text-sm font-sans transition-colors">
                    <ArrowLeft className="mr-2 w-4 h-4" /> Back
                  </button>
                  <Button type="submit" disabled={submitting}>
                    {submitting ? (
                      <><Loader2 className="mr-2 w-4 h-4 animate-spin" /> Submitting…</>
                    ) : (
                      <>See My Result <ArrowRight className="ml-2 w-4 h-4" /></>
                    )}
                  </Button>
                </div>
              </form>
            )}

            {/* Step 4: Results */}
            {state.step === 4 && (
              <div className="text-center animate-in zoom-in duration-500">
                {isHighRisk ? (
                  <>
                    <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6 text-amber-600">
                      <AlertCircle size={40} />
                    </div>
                    <h2 className="text-2xl font-serif font-bold text-text-heading mb-4">You may be experiencing anxiety.</h2>
                    <p className="text-text-body text-base mb-8 leading-relaxed font-sans">
                      Your total score is <span className="font-bold text-accent">{totalScore}/6</span>. <br />
                      Scores of 3 or higher suggest probable anxiety. It might be helpful to speak with a professional for a proper assessment.
                    </p>
                    <div className="bg-cream p-6 rounded-xl border border-gray-200 mb-6">
                      <p className="font-sans font-medium text-text-heading text-sm mb-3">Recommended Next Step:</p>
                      <Link to="/contact">
                        <Button className="w-full sm:w-auto">Book Consultation with Dr. Ravi</Button>
                      </Link>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="w-20 h-20 bg-svc-green rounded-full flex items-center justify-center mx-auto mb-6 text-[#5A8A5E]">
                      <CheckCircle2 size={40} />
                    </div>
                    <h2 className="text-2xl font-serif font-bold text-text-heading mb-4">Low risk of anxiety.</h2>
                    <p className="text-text-body text-base mb-8 leading-relaxed font-sans">
                      Your total score is <span className="font-bold text-accent">{totalScore}/6</span>. <br />
                      Your answers suggest you are currently coping well. Keep prioritizing self-care and stress management.
                    </p>
                    <div className="bg-cream p-6 rounded-xl border border-gray-200 mb-6">
                      <p className="font-sans font-medium text-text-heading text-sm mb-3">Looking for tips?</p>
                      <Link to="/services">
                        <Button variant="outline" className="w-full sm:w-auto">Explore Wellness Services</Button>
                      </Link>
                    </div>
                  </>
                )}

                <button
                  onClick={handleShare}
                  className="flex items-center mx-auto text-text-light hover:text-accent transition-colors text-sm font-sans"
                >
                  <Share2 className="w-4 h-4 mr-2" /> Share this with someone
                </button>
                {shareMsg && <p className="text-xs text-sage-dark font-sans mt-2">{shareMsg}</p>}
              </div>
            )}
          </Card>

          {/* Suggestions — only on the results step */}
          {state.step === 4 && (suggestedArticles.length > 0 || suggestedTools.length > 0) && (
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Related articles */}
              {suggestedArticles.length > 0 && (
                <Card className="p-6">
                  <h3 className="text-base font-serif font-bold text-text-heading mb-4 border-l-4 border-sage pl-3">
                    Articles that may help
                  </h3>
                  <div className="space-y-4">
                    {suggestedArticles.map((a) => {
                      const link = articleLink(a);
                      return (
                        <div key={a.id} className="pb-3 border-b border-gray-100 last:border-0 last:pb-0">
                          <h4 className="text-sm font-serif font-bold text-text-heading mb-1 line-clamp-2">{a.title}</h4>
                          {link.external ? (
                            <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-xs text-accent font-sans font-medium hover:underline inline-flex items-center">
                              Read More <ExternalLink className="ml-1 w-3 h-3" />
                            </a>
                          ) : (
                            <Link to={link.href} className="text-xs text-accent font-sans font-medium hover:underline inline-flex items-center">
                              Read More <ArrowRight className="ml-1 w-3 h-3" />
                            </Link>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </Card>
              )}

              {/* Related tools */}
              {suggestedTools.length > 0 && (
                <Card className="p-6">
                  <h3 className="text-base font-serif font-bold text-text-heading mb-4 border-l-4 border-accent pl-3">
                    Do more assessments
                  </h3>
                  <div className="space-y-4">
                    {suggestedTools.map((t) => (
                      <div key={t.id} className="pb-3 border-b border-gray-100 last:border-0 last:pb-0">
                        <h4 className="text-sm font-serif font-bold text-text-heading mb-1">{t.title}</h4>
                        {t.description && (
                          <p className="text-xs text-text-body font-sans leading-relaxed line-clamp-2 mb-1.5">{t.description}</p>
                        )}
                        {t.route && (
                          <Link to={t.route} className="text-xs text-accent font-sans font-medium hover:underline inline-flex items-center">
                            Start <ArrowRight className="ml-1 w-3 h-3" />
                          </Link>
                        )}
                      </div>
                    ))}
                  </div>
                </Card>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
