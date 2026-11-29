import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  FileSearch,
  Globe,
  Headphones,
  ListChecks,
  Mic,
  Play,
  ShieldCheck,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { LANGUAGES } from '../data/translations';
import { useSahayak } from '../context/SahayakContext';
import { BrandLogo } from '../components/BrandLogo';
import { LanguageCode } from '../types/sahayak';

export const LandingPage: React.FC = () => {
  const { t, language, setLanguage, setActiveDocumentId, setActiveCaseId } = useSahayak();
  const navigate = useNavigate();

  const handleTryDemo = () => {
    setActiveDocumentId('doc-electricity-01');
    setActiveCaseId('case-electricity-01');
    navigate('/upload?demo=electricity');
  };

  const features = [
    {
      title: 'Understand Documents',
      description:
        'Upload a government letter, electricity bill, or pension notice and read a calm, plain-language summary with exact amounts and dates.',
      icon: FileSearch,
      accent: 'bg-primary-container text-on-primary-container',
    },
    {
      title: 'Voice-First Assistance',
      description:
        'Speak naturally in Tamil, Hindi, Telugu, Kannada, Malayalam, or English. No confusing legal words or tiny menus.',
      icon: Mic,
      accent: 'bg-secondary-container text-on-secondary-container',
    },
    {
      title: 'Simple Action Plans',
      description:
        'Get a clear step-by-step checklist of what papers you need and one-tap complaint or clarification drafts.',
      icon: ListChecks,
      accent: 'bg-primary-container text-on-primary-container',
    },
    {
      title: 'Case Tracking',
      description:
        'Follow every stage from upload to department review and final resolution with a shareable case summary.',
      icon: CheckCircle2,
      accent: 'bg-secondary-container text-on-secondary-container',
    },
    {
      title: 'Deadline Reminders',
      description:
        'Never miss a payment or document deadline with clear day countdowns, snooze controls, and gentle alerts.',
      icon: Bell,
      accent: 'bg-tertiary-container text-on-tertiary-container',
    },
    {
      title: 'Human Help',
      description:
        'When a notice is urgent or needs official verification, hand off your clean case summary to a trained human advisor.',
      icon: Headphones,
      accent: 'bg-primary-container text-on-primary-container',
    },
  ];

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-outline-variant bg-surface-container-lowest/95 backdrop-blur">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <BrandLogo />
          <div className="flex items-center gap-3">
            <div className="relative flex items-center">
              <Globe
                className="pointer-events-none absolute left-3 h-4 w-4 text-primary"
                aria-hidden="true"
              />
              <label htmlFor="landing-lang" className="sr-only">
                Language
              </label>
              <select
                id="landing-lang"
                value={language}
                onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                className="h-12 rounded-xl border border-outline-variant bg-surface-container-lowest pl-9 pr-3 text-sm font-semibold text-on-surface cursor-pointer"
              >
                {LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.nativeLabel}
                  </option>
                ))}
              </select>
            </div>
            <Link
              to="/dashboard"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-on-primary shadow-sm hover:bg-primary/90 transition-colors"
            >
              <span>{t.getStarted}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary-container px-4 py-1.5 text-sm font-semibold text-on-secondary-container">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Voice-First Civic Companion for Every Indian Citizen</span>
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-on-surface leading-[1.12]">
                {t.heroTitle}
              </h1>
              <p className="font-display text-2xl sm:text-3xl font-bold text-primary leading-snug">
                {t.heroSubtitle}
              </p>
            </div>

            <p className="text-lg leading-relaxed text-on-surface-variant max-w-xl">
              {t.heroDescription}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Link
                to="/dashboard"
                className="inline-flex min-h-[56px] items-center justify-center gap-2.5 rounded-xl bg-primary px-7 py-3.5 text-base font-semibold text-on-primary shadow-md hover:bg-primary/90 transition-colors"
              >
                <span>{t.getStarted}</span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={handleTryDemo}
                className="inline-flex min-h-[56px] items-center justify-center gap-2.5 rounded-xl border-2 border-primary bg-surface-container-lowest px-7 py-3.5 text-base font-semibold text-primary hover:bg-primary-container/40 transition-colors cursor-pointer"
              >
                <Play className="h-5 w-5" aria-hidden="true" />
                <span>{t.tryDemo}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm font-medium text-on-surface-variant">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-secondary" aria-hidden="true" />
                6 Indian languages
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-secondary" aria-hidden="true" />
                Large accessible buttons
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-secondary" aria-hidden="true" />
                Voice & screen-reader ready
              </span>
            </div>
          </div>

          {/* Interactive Dashboard Visual Mockup */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-outline-variant bg-surface-container-lowest p-5 sm:p-6 shadow-xl">
              {/* Mockup Header */}
              <div className="flex items-center justify-between pb-4 border-b border-outline-variant/70">
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-xl bg-primary text-on-primary flex items-center justify-center">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-on-surface">
                      Sahayak Citizen Workspace
                    </p>
                    <p className="text-xs text-on-surface-variant">
                      Tamil • Hindi • English • Telugu
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary-container px-3 py-1 text-xs font-semibold text-on-secondary-container">
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Voice Ready
                </span>
              </div>

              {/* Mockup Extracted Notice Card */}
              <div className="mt-5 rounded-2xl border border-outline-variant bg-surface-container-low p-4 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                      Electricity Board • Ref EB-2026-45821
                    </span>
                    <h2 className="font-display text-lg font-bold text-on-surface mt-0.5">
                      Electricity Disconnection Notice
                    </h2>
                  </div>
                  <span className="rounded-full bg-tertiary-container px-3 py-1 text-xs font-semibold text-on-tertiary-container shrink-0">
                    Action Required
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="rounded-xl bg-surface-container-lowest p-3 border border-outline-variant/60">
                    <p className="text-xs text-on-surface-variant">Amount Due</p>
                    <p className="font-mono text-lg font-semibold text-on-surface tabular-nums mt-0.5">
                      ₹2,450
                    </p>
                  </div>
                  <div className="rounded-xl bg-surface-container-lowest p-3 border border-outline-variant/60">
                    <p className="text-xs text-on-surface-variant">Last Date</p>
                    <p className="font-mono text-base font-semibold text-tertiary tabular-nums mt-0.5">
                      12 Dec 2026
                    </p>
                  </div>
                </div>

                <div className="rounded-xl bg-secondary-container/70 p-3 text-xs font-medium text-on-secondary-container flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Plain guide: Keep your previous paid bill & ID proof ready to file a meter
                    dispute before 12 Dec.
                  </span>
                </div>
              </div>

              {/* Mockup Voice & Action Row */}
              <div className="mt-4 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/ask')}
                  className="flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-secondary text-on-secondary px-4 py-3 text-sm font-semibold hover:bg-secondary/90 transition-colors cursor-pointer"
                >
                  <Mic className="h-4 w-4" aria-hidden="true" />
                  <span>Ask Sahayak</span>
                </button>
                <button
                  type="button"
                  onClick={handleTryDemo}
                  className="flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-primary text-on-primary px-4 py-3 text-sm font-semibold hover:bg-primary/90 transition-colors cursor-pointer"
                >
                  <span>Run Live Demo</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="bg-surface-container-low border-y border-outline-variant/70 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-3xl font-bold text-on-surface">
              Everything you need to handle civic paperwork calmly
            </h2>
            <p className="mt-2 text-base text-on-surface-variant">
              Built for clarity, large touch targets, and step-by-step reassurance from start to
              resolution.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feat) => {
              const Icon = feat.icon;
              return (
                <article
                  key={feat.title}
                  className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-6 shadow-xs hover:border-primary/50 transition-colors"
                >
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${feat.accent}`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display mt-4 text-xl font-bold text-on-surface">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-on-surface-variant">
                    {feat.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trust & Accessibility Section */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-outline-variant bg-surface-container-lowest p-6 sm:p-10 shadow-sm">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary-container px-3.5 py-1 text-xs font-semibold text-on-primary-container">
                Inclusive & Accessible by Design
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-on-surface">
                Designed for multilingual & low-digital-confidence citizens
              </h2>
              <p className="text-base leading-relaxed text-on-surface-variant">
                Whether you are an elderly pensioner, a caregiver helping a parent, a migrant worker
                in a new state, or someone with low vision, Sahayak keeps every button large,
                every deadline clear, and voice guidance one tap away.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => {
                      setLanguage(lang.code);
                      navigate('/dashboard');
                    }}
                    className={`min-h-[44px] rounded-xl border px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                      language === lang.code
                        ? 'border-primary bg-primary text-on-primary'
                        : 'border-outline-variant bg-surface-container-low text-on-surface hover:border-primary'
                    }`}
                  >
                    {lang.nativeLabel}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-surface-container-low p-4 border border-outline-variant/60">
                <p className="font-display text-2xl font-extrabold text-primary">48–56px</p>
                <p className="mt-1 text-sm font-semibold text-on-surface">Minimum touch targets</p>
                <p className="mt-1 text-xs text-on-surface-variant">
                  Easy tapping for seniors and motor accessibility
                </p>
              </div>
              <div className="rounded-2xl bg-surface-container-low p-4 border border-outline-variant/60">
                <p className="font-display text-2xl font-extrabold text-secondary">6 Languages</p>
                <p className="mt-1 text-sm font-semibold text-on-surface">Voice & UI support</p>
                <p className="mt-1 text-xs text-on-surface-variant">
                  English, தமிழ், हिन्दी, తెలుగు, ಕನ್ನಡ, മലയാളം
                </p>
              </div>
              <div className="rounded-2xl bg-surface-container-low p-4 border border-outline-variant/60">
                <p className="font-display text-2xl font-extrabold text-primary">Plain Words</p>
                <p className="mt-1 text-sm font-semibold text-on-surface">Zero legal jargon</p>
                <p className="mt-1 text-xs text-on-surface-variant">
                  Exact source sentences highlighted side-by-side
                </p>
              </div>
              <div className="rounded-2xl bg-surface-container-low p-4 border border-outline-variant/60">
                <p className="font-display text-2xl font-extrabold text-tertiary">Human Help</p>
                <p className="mt-1 text-sm font-semibold text-on-surface">Safe escalation</p>
                <p className="mt-1 text-xs text-on-surface-variant">
                  Hand off urgent cases with one tap
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
