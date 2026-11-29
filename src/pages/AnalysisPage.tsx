import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  FileCheck2,
  FileText,
  Hash,
  IndianRupee,
  ListChecks,
  Mic,
  Quote,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { LANGUAGES } from '../data/translations';
import { useSahayak } from '../context/SahayakContext';
import { StatusBadge } from '../components/StatusBadge';

export const AnalysisPage: React.FC = () => {
  const { docId } = useParams();
  const navigate = useNavigate();
  const {
    t,
    language,
    documents,
    activeDocument,
    setActiveDocumentId,
    setActiveCaseId,
    settings,
  } = useSahayak();

  const [showExplanation, setShowExplanation] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const doc = (docId ? documents.find((d) => d.id === docId) : null) ?? activeDocument;

  useEffect(() => {
    if (doc) {
      setActiveDocumentId(doc.id);
      setActiveCaseId(doc.relatedCaseId);
    }
  }, [doc, setActiveCaseId, setActiveDocumentId]);

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleExplainAndSpeak = () => {
    setShowExplanation(true);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(
        `${doc.docType}. ${doc.plainExplanation} ${doc.nextStepsSummary}`
      );
      const langConfig = LANGUAGES.find((l) => l.code === language);
      utterance.lang = langConfig?.speechLocale ?? 'en-IN';
      utterance.rate =
        settings.voiceSpeed === 'slow' ? 0.82 : settings.voiceSpeed === 'fast' ? 1.12 : 0.95;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-on-surface">
              {t.analysis.title}
            </h1>
            <StatusBadge status={doc.status} />
          </div>
          <p className="mt-1 text-sm text-on-surface-variant">
            Every key detail is extracted directly from your uploaded notice so nothing is missed.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleExplainAndSpeak}
            className="inline-flex min-h-[50px] items-center gap-2 rounded-xl bg-secondary px-5 py-3 text-sm font-semibold text-on-secondary shadow-sm hover:bg-secondary/90 transition-colors cursor-pointer"
          >
            <Volume2 className="h-5 w-5" aria-hidden="true" />
            <span>{t.analysis.explainButton}</span>
          </button>
          <button
            type="button"
            onClick={() => navigate(`/action-plan/${doc.relatedCaseId}`)}
            className="inline-flex min-h-[50px] items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-on-primary shadow-sm hover:bg-primary/90 transition-colors cursor-pointer"
          >
            <ListChecks className="h-5 w-5" aria-hidden="true" />
            <span>{t.analysis.openActionPlan}</span>
          </button>
        </div>
      </div>

      {/* Plain Language Explanation Drawer (appears on Explain This to Me) */}
      {showExplanation && (
        <section
          aria-live="polite"
          className="rounded-2xl border-2 border-secondary/40 bg-secondary-container/55 p-6 space-y-3 animate-surface-enter"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-on-secondary-container">
              <Sparkles className="h-5 w-5 text-secondary" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold">Simple Explanation for You</h2>
            </div>
            {isSpeaking ? (
              <button
                type="button"
                onClick={stopSpeaking}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-on-secondary-container px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                <VolumeX className="h-4 w-4" aria-hidden="true" />
                <span>Stop Voice Reading</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleExplainAndSpeak}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-secondary px-4 py-2 text-xs font-semibold text-on-secondary cursor-pointer"
              >
                <Volume2 className="h-4 w-4" aria-hidden="true" />
                <span>Read Aloud Again</span>
              </button>
            )}
          </div>
          <p className="text-base leading-relaxed text-on-secondary-container font-medium">
            {doc.plainExplanation}
          </p>
          <div className="rounded-xl bg-white/80 p-4 border border-secondary/20 text-sm text-on-surface">
            <strong className="font-semibold">What Sahayak recommends next:</strong>{' '}
            {doc.nextStepsSummary}
          </div>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              to="/ask"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-on-primary"
            >
              <Mic className="h-4 w-4" aria-hidden="true" />
              <span>{t.analysis.askAboutDoc}</span>
            </Link>
            <Link
              to={`/action-plan/${doc.relatedCaseId}`}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-primary bg-white px-5 py-2.5 text-sm font-semibold text-primary"
            >
              <span>Go to Action Plan</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      )}

      {/* Two-Column Analysis Layout */}
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Left: Document Preview */}
        <section
          aria-label={t.analysis.docPreview}
          className="lg:col-span-5 rounded-2xl border border-outline-variant bg-surface-container-lowest p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-on-surface flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" aria-hidden="true" />
              <span>{t.analysis.docPreview}</span>
            </h2>
            <span className="font-mono text-xs font-semibold text-outline">
              {doc.uploadedAt}
            </span>
          </div>

          <div className="rounded-xl border border-outline-variant bg-surface-container-low p-4 sm:p-5 space-y-3">
            {doc.fullDocumentLines.map((line, index) => {
              const isSource = line.trim() === doc.sourceSentence.trim();
              return (
                <p
                  key={index}
                  className={`text-xs sm:text-[13px] leading-relaxed font-mono ${
                    index <= 1
                      ? 'font-bold text-on-surface text-center border-b border-outline-variant/60 pb-2'
                      : isSource
                      ? 'rounded-lg border-2 border-tertiary bg-tertiary-container p-3 font-semibold text-on-tertiary-container'
                      : 'text-on-surface-variant'
                  }`}
                >
                  {line}
                </p>
              );
            })}
          </div>

          {/* Source from document card */}
          <div className="rounded-xl border border-primary/30 bg-primary-container/35 p-4 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
              <Quote className="h-4 w-4" aria-hidden="true" />
              <span>{t.analysis.sourceLabel}</span>
            </div>
            <p className="text-sm leading-relaxed text-on-surface font-medium italic">
              “{doc.sourceSentence}”
            </p>
          </div>
        </section>

        {/* Right: Structured Information Cards */}
        <section aria-label="Extracted information" className="lg:col-span-7 space-y-4">
          {/* Confidence Banner */}
          <div className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-5 w-5 text-secondary" aria-hidden="true" />
              <span className="text-sm font-semibold text-on-surface">
                {t.analysis.confidenceLabel}:{' '}
                <span className="font-mono text-secondary tabular-nums">{doc.confidence}%</span>
              </span>
            </div>
            <div className="w-40 h-2.5 rounded-full bg-surface-container overflow-hidden">
              <div
                className="h-full rounded-full bg-secondary"
                style={{ width: `${doc.confidence}%` }}
              />
            </div>
          </div>

          {/* Key Metadata Grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
                <FileCheck2 className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>{t.analysis.docType}</span>
              </div>
              <p className="font-display mt-2 text-lg font-bold text-on-surface">{doc.docType}</p>
            </div>

            <div className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
                <Building2 className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>{t.analysis.department}</span>
              </div>
              <p className="font-display mt-2 text-lg font-bold text-on-surface">
                {doc.department}
              </p>
            </div>

            <div className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
                <Hash className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>{t.analysis.refNumber}</span>
              </div>
              <p className="font-mono mt-2 text-lg font-semibold text-on-surface tabular-nums">
                {doc.referenceNumber}
              </p>
            </div>

            <div className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
                <IndianRupee className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>{t.analysis.amountDue}</span>
              </div>
              <p className="font-mono mt-2 text-2xl font-bold text-primary tabular-nums">
                {doc.amountDue}
              </p>
            </div>
          </div>

          {/* Due Date + Important Warning */}
          <div className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-tertiary-container text-on-tertiary-container">
                <Calendar className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
                  {t.analysis.dueDate}
                </p>
                <p className="font-mono text-lg font-bold text-on-surface tabular-nums">
                  {doc.dueDate}
                </p>
              </div>
            </div>
            <Link
              to="/reminders"
              className="min-h-[44px] inline-flex items-center rounded-xl border border-outline-variant px-4 py-2 text-sm font-semibold text-primary hover:border-primary"
            >
              Set Reminder
            </Link>
          </div>

          {/* Important Warning */}
          <div
            role="alert"
            className="rounded-2xl border border-tertiary/40 bg-tertiary-container p-5 flex items-start gap-3.5 text-on-tertiary-container"
          >
            <AlertTriangle className="h-6 w-6 shrink-0 mt-0.5 text-tertiary" aria-hidden="true" />
            <div>
              <h3 className="font-display text-base font-bold">{t.analysis.importantWarning}</h3>
              <p className="mt-1 text-[15px] font-medium">{doc.warning}</p>
            </div>
          </div>

          {/* Required Documents */}
          <div className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-5 space-y-3">
            <h3 className="font-display text-lg font-bold text-on-surface">
              {t.analysis.requiredDocs}
            </h3>
            <ul className="grid gap-2.5 sm:grid-cols-3">
              {doc.requiredDocuments.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 rounded-xl border border-outline-variant/70 bg-surface-container-low px-3.5 py-3 text-sm font-semibold text-on-surface"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
};
