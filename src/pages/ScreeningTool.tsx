import { useState, useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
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
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Seo } from '../components/Seo';
import { submitAssessment } from '../services/content/assessmentService';
import { getArticlesByTags } from '../services/content/articlesService';
import { getToolBySlug, getToolsByTags } from '../services/content/toolsService';
import { totalScore, maxScore, resolveBand } from '../lib/screening';
import type { Article, Tool } from '../types/content';

export default function ScreeningTool() {
  const { slug } = useParams<{ slug: string }>();

  const [tool, setTool] = useState<Tool | null>(null);
  const [loadingTool, setLoadingTool] = useState(true);
  const [notFound, setNotFound] = useState(false);

  // step 0 = intro; 1..N = questions; N+1 = details; N+2 = results
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | null>>({}); // questionId → optionId

  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [consent, setConsent] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [suggestedArticles, setSuggestedArticles] = useState<Article[]>([]);
  const [suggestedTools, setSuggestedTools] = useState<Tool[]>([]);
  const [shareMsg, setShareMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    let cancelled = false;
    setLoadingTool(true);
    setNotFound(false);
    setStep(0);
    setAnswers({});
    getToolBySlug(slug).then((t) => {
      if (cancelled) return;
      if (!t || t.kind !== 'questionnaire' || !t.questions?.length) {
        setNotFound(true);
      } else {
        setTool(t);
      }
      setLoadingTool(false);
    });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (notFound) return <Navigate to="/selfhelp" replace />;

  if (loadingTool || !tool) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-cream">
        <Loader2 className="w-8 h-8 text-accent animate-spin mb-3" />
        <p className="text-sm text-text-body font-sans">Loading screening…</p>
      </div>
    );
  }

  const questions = tool.questions;
  const N = questions.length;
  const detailsStep = N + 1;
  const resultsStep = N + 2;
  const totalSteps = N + 2;

  const handleNext = () => setStep((s) => s + 1);
  const handleBack = () => setStep((s) => Math.max(0, s - 1));

  const handleSelect = (questionId: string, optionId: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
    setTimeout(handleNext, 300);
  };

  // Convert selected option ids → points, then score.
  const answerPoints: Record<string, number | null> = {};
  for (const q of questions) {
    const opt = q.options.find((o) => o.id === answers[q.id]);
    answerPoints[q.id] = opt ? opt.points : null;
  }
  const score = totalScore(answerPoints);
  const max = maxScore(questions);
  const band = resolveBand(tool.result_bands, score);
  // Heuristic: the lowest band is the "all clear" case; higher bands = caution.
  const isLowestBand = band ? tool.result_bands.indexOf(band) === 0 : false;

  const submitDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const ageNum = age ? parseInt(age, 10) : null;
    if (!ageNum || Number.isNaN(ageNum) || ageNum < 1 || ageNum > 120) {
      setFormError('Please enter a valid age.');
      return;
    }
    if (!gender) {
      setFormError('Please select your gender.');
      return;
    }
    // Email is optional — validate only if one was entered.
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormError('Please enter a valid email address, or leave it blank.');
      return;
    }
    if (!consent) {
      setFormError('Please provide consent to continue.');
      return;
    }

    setSubmitting(true);
    const [, articles, tools] = await Promise.all([
      submitAssessment({
        tool_slug: tool.slug,
        email: email || undefined,
        age: ageNum,
        gender,
        answers: answerPoints,
        score,
        risk_level: band?.label ?? 'Result',
        consent_given: consent,
      }),
      getArticlesByTags(tool.tags, 4),
      getToolsByTags(tool.tags, tool.slug, 4),
    ]);
    setSuggestedArticles(articles);
    setSuggestedTools(tools);
    setSubmitting(false);
    handleNext();
  };

  const handleShare = async () => {
    const shareData = {
      title: tool.title,
      text: `I found this quick, private screening helpful — you might too.`,
      url: `${window.location.origin}/selfhelp/${tool.slug}`,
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
      /* user cancelled — ignore */
    }
  };

  const toolLink = (t: Tool) => (t.kind === 'questionnaire' ? `/selfhelp/${t.slug}` : t.route || '#');

  const currentQuestion = step >= 1 && step <= N ? questions[step - 1] : null;

  return (
    <div className="bg-cream min-h-screen py-20">
      <Seo title={tool.title} path={`/selfhelp/${tool.slug}`} description={tool.description || undefined} />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-accent transition-all duration-500 ease-out"
                style={{ width: `${(step / totalSteps) * 100}%` }}
              ></div>
            </div>
            <p className="text-right text-xs text-text-light mt-2 font-sans">
              Step {step} of {totalSteps}
            </p>
          </div>

          <Card className="p-8 md:p-12 min-h-[400px] flex flex-col justify-center relative overflow-hidden">
            {/* Step 0: Intro */}
            {step === 0 && (
              <div className="text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6 text-accent">
                  <ClipboardCheck size={40} />
                </div>
                <h1 className="text-3xl font-serif font-bold text-text-heading mb-4">{tool.title}</h1>
                {tool.intro && (
                  <p className="text-base text-text-body mb-8 leading-relaxed font-sans">{tool.intro}</p>
                )}
                {tool.disclaimer && (
                  <p className="text-sm italic text-text-light bg-cream px-4 py-2 rounded-lg border border-gray-100 inline-block font-sans mb-8">
                    Disclaimer: {tool.disclaimer}
                  </p>
                )}
                <div>
                  <Button onClick={handleNext} className="text-base px-8 py-3">
                    Start <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </div>
            )}

            {/* Question steps */}
            {currentQuestion && (
              <div className="animate-in fade-in slide-in-from-right-8 duration-500">
                <span className="text-sage-dark font-sans font-bold uppercase tracking-wider text-xs">
                  Question {step} of {N}
                </span>
                <h2 className="text-xl md:text-2xl font-serif font-bold text-text-heading mt-2 mb-8">
                  {currentQuestion.text}
                </h2>
                <div className="space-y-3">
                  {currentQuestion.options.map((opt) => {
                    const selected = answers[currentQuestion.id] === opt.id;
                    return (
                      <button
                        key={opt.id}
                        onClick={() => handleSelect(currentQuestion.id, opt.id)}
                        className={clsx(
                          'w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-center group hover:border-accent hover:bg-accent/5',
                          selected ? 'border-accent bg-accent/5' : 'border-gray-100 bg-white'
                        )}
                      >
                        <div
                          className={clsx(
                            'w-5 h-5 rounded-full border-2 mr-4 flex items-center justify-center flex-shrink-0',
                            selected ? 'border-accent bg-accent' : 'border-gray-300 group-hover:border-accent'
                          )}
                        >
                          {selected && <div className="w-2 h-2 bg-white rounded-full" />}
                        </div>
                        <span className="text-sm font-sans font-medium text-text-body">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="mt-8 flex justify-start">
                  <button onClick={handleBack} className="text-text-light hover:text-accent flex items-center text-sm font-sans transition-colors">
                    <ArrowLeft className="mr-2 w-4 h-4" /> Back
                  </button>
                </div>
              </div>
            )}

            {/* Details step */}
            {step === detailsStep && (
              <form onSubmit={submitDetails} className="animate-in fade-in slide-in-from-right-8 duration-500">
                <h2 className="text-xl md:text-2xl font-serif font-bold text-text-heading mb-2">A few details</h2>
                <p className="text-sm text-text-body font-sans mb-6">
                  These help us interpret your result accurately. Your responses are confidential.
                </p>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-sans font-medium text-text-heading mb-1">Age <span className="text-accent">*</span></label>
                      <input
                        type="number"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        required
                        min={1}
                        max={120}
                        placeholder="e.g. 28"
                        className="w-full p-3 rounded-xl border-2 border-gray-100 focus:border-accent focus:outline-none font-sans text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-sans font-medium text-text-heading mb-1">Gender <span className="text-accent">*</span></label>
                      <select
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                        required
                        className="w-full p-3 rounded-xl border-2 border-gray-100 focus:border-accent focus:outline-none font-sans text-sm bg-white"
                      >
                        <option value="" disabled>Select…</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Others</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-sans font-medium text-text-heading mb-1">Email <span className="text-text-light font-normal">(optional)</span></label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full p-3 rounded-xl border-2 border-gray-100 focus:border-accent focus:outline-none font-sans text-sm"
                    />
                    <p className="text-xs text-text-light font-sans mt-1.5">
                      Add your email only if you'd like a copy of your result sent to you. You'll see your result either way.
                    </p>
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
                    I consent to my responses being stored securely and used to support my well-being.
                    If I provide an email, it may be used to send me my result and follow up. Results are
                    kept confidential and retained for up to 18 months. This screening is not a medical diagnosis.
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

            {/* Results step */}
            {step === resultsStep && (
              <div className="text-center animate-in zoom-in duration-500">
                {isLowestBand ? (
                  <div className="w-20 h-20 bg-svc-green rounded-full flex items-center justify-center mx-auto mb-6 text-[#5A8A5E]">
                    <CheckCircle2 size={40} />
                  </div>
                ) : (
                  <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6 text-amber-600">
                    <AlertCircle size={40} />
                  </div>
                )}
                <h2 className="text-2xl font-serif font-bold text-text-heading mb-4">{band?.label ?? 'Your result'}</h2>
                <p className="text-text-body text-base mb-3 leading-relaxed font-sans">
                  Your total score is <span className="font-bold text-accent">{score}/{max}</span>.
                </p>
                {band?.suggestion && (
                  <p className="text-text-body text-base mb-8 leading-relaxed font-sans">{band.suggestion}</p>
                )}
                <div className="bg-cream p-6 rounded-xl border border-gray-200 mb-6">
                  {isLowestBand ? (
                    <>
                      <p className="font-sans font-medium text-text-heading text-sm mb-3">Looking for tips?</p>
                      <Link to="/services">
                        <Button variant="outline" className="w-full sm:w-auto">Explore Wellness Services</Button>
                      </Link>
                    </>
                  ) : (
                    <>
                      <p className="font-sans font-medium text-text-heading text-sm mb-3">Recommended Next Step:</p>
                      <Link to="/contact">
                        <Button className="w-full sm:w-auto">Book Consultation with Dr. Ravi</Button>
                      </Link>
                    </>
                  )}
                </div>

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

          {/* Suggestions — only on results */}
          {step === resultsStep && (suggestedArticles.length > 0 || suggestedTools.length > 0) && (
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              {suggestedArticles.length > 0 && (
                <Card className="p-6">
                  <h3 className="text-base font-serif font-bold text-text-heading mb-4 border-l-4 border-sage pl-3">
                    Articles that may help
                  </h3>
                  <div className="space-y-4">
                    {suggestedArticles.map((a) => (
                      <div key={a.id} className="pb-3 border-b border-gray-100 last:border-0 last:pb-0">
                        <h4 className="text-sm font-serif font-bold text-text-heading mb-1 line-clamp-2">{a.title}</h4>
                        {a.type === 'blog' ? (
                          <Link to={`/blog/${a.slug}`} className="text-xs text-accent font-sans font-medium hover:underline inline-flex items-center">
                            Read More <ArrowRight className="ml-1 w-3 h-3" />
                          </Link>
                        ) : (
                          <a href={a.original_url ?? '#'} target="_blank" rel="noopener noreferrer" className="text-xs text-accent font-sans font-medium hover:underline inline-flex items-center">
                            Read More <ExternalLink className="ml-1 w-3 h-3" />
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </Card>
              )}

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
                        <Link to={toolLink(t)} className="text-xs text-accent font-sans font-medium hover:underline inline-flex items-center">
                          Start <ArrowRight className="ml-1 w-3 h-3" />
                        </Link>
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
