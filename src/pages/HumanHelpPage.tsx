import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  FileText,
  Headphones,
  PhoneCall,
  ShieldCheck,
} from 'lucide-react';
import { useSahayak } from '../context/SahayakContext';
import { StatusBadge } from '../components/StatusBadge';

export const HumanHelpPage: React.FC = () => {
  const { t, activeCase, activeDocument, requestHumanHelp, settings } = useSahayak();
  const navigate = useNavigate();

  const [notes, setNotes] = useState(
    'Please help me verify the meter reading spike and submit my billing dispute before 12 Dec 2026.'
  );
  const [showCallModal, setShowCallModal] = useState(false);

  const handleRequestHelp = (e: React.FormEvent) => {
    e.preventDefault();
    requestHumanHelp(activeCase.id);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="space-y-2">
        <h1 className="font-display text-3xl font-extrabold text-on-surface">{t.help.title}</h1>
        <div className="rounded-2xl border border-tertiary/35 bg-tertiary-container/60 p-5 flex items-start gap-3.5 text-on-tertiary-container">
          <AlertCircle className="h-6 w-6 shrink-0 mt-0.5 text-tertiary" aria-hidden="true" />
          <p className="text-base font-medium leading-relaxed">{t.help.explanation}</p>
        </div>
      </div>

      {activeCase.humanHelpRequested && (
        <div
          role="status"
          className="rounded-2xl border-2 border-secondary/40 bg-secondary-container/60 p-5 flex items-start gap-3 text-on-secondary-container"
        >
          <CheckCircle2 className="h-6 w-6 shrink-0 mt-0.5 text-secondary" aria-hidden="true" />
          <div>
            <h2 className="font-display text-lg font-bold">Human Assistance Request Confirmed</h2>
            <p className="text-sm mt-1">
              A trained Sahayak Civic Advisor speaking your preferred language will call{' '}
              <span className="font-mono font-semibold">{settings.phone}</span> within 30 minutes
              with your case bundle <span className="font-mono">{activeCase.referenceNumber}</span>.
            </p>
          </div>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Left: Case Summary & Document Handoff Bundle */}
        <section className="lg:col-span-7 space-y-5">
          {/* Case Summary */}
          <div className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-on-surface">
                {t.help.caseSummary}
              </h2>
              <StatusBadge status={activeCase.status} />
            </div>
            <p className="text-base font-bold text-primary">{activeCase.title}</p>
            <p className="text-sm text-on-surface-variant">{activeCase.currentStatusSummary}</p>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="rounded-xl bg-surface-container-low p-3">
                <p className="text-xs text-on-surface-variant">Case Reference</p>
                <p className="font-mono text-sm font-bold text-on-surface">
                  {activeCase.referenceNumber}
                </p>
              </div>
              <div className="rounded-xl bg-surface-container-low p-3">
                <p className="text-xs text-on-surface-variant">Deadline</p>
                <p className="font-mono text-sm font-bold text-tertiary">{activeCase.dueDate}</p>
              </div>
            </div>
          </div>

          {/* Uploaded Document & Extracted Information */}
          <div className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-on-surface">
              {t.help.uploadedDoc} & {t.help.extractedInfo}
            </h2>

            <div className="flex items-center gap-3 rounded-xl border border-outline-variant/70 bg-surface-container-low p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-container text-on-primary-container">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-display text-base font-bold text-on-surface">
                  {activeDocument.docType}
                </p>
                <p className="text-xs text-on-surface-variant">
                  {activeDocument.department} • Ref {activeDocument.referenceNumber}
                </p>
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-surface-container-low p-3">
                <dt className="text-xs text-on-surface-variant">Amount Due</dt>
                <dd className="font-mono font-bold text-on-surface mt-0.5">
                  {activeDocument.amountDue}
                </dd>
              </div>
              <div className="rounded-xl bg-surface-container-low p-3">
                <dt className="text-xs text-on-surface-variant">Due Date</dt>
                <dd className="font-mono font-bold text-on-surface mt-0.5">
                  {activeDocument.dueDate}
                </dd>
              </div>
            </dl>

            <div className="rounded-xl bg-surface-container-low p-3.5 text-sm text-on-surface-variant">
              <strong className="text-on-surface">Key Note:</strong> {activeDocument.warning}
            </div>
          </div>
        </section>

        {/* Right: Request Human Assistance Form & Actions */}
        <aside className="lg:col-span-5 rounded-2xl border border-outline-variant bg-surface-container-lowest p-6 space-y-5">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-container text-on-primary-container">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-on-surface">
                Sahayak Civic Desk
              </h2>
              <p className="text-xs text-on-surface-variant">
                Verified volunteer & legal-aid escalation
              </p>
            </div>
          </div>

          <form onSubmit={handleRequestHelp} className="space-y-4">
            <div>
              <label
                htmlFor="help-notes"
                className="block text-xs font-semibold text-on-surface-variant mb-1.5"
              >
                Anything you want the advisor to know?
              </label>
              <textarea
                id="help-notes"
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full rounded-xl border border-outline-variant bg-surface-container-low p-3.5 text-sm text-on-surface focus:border-primary focus:bg-white focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="flex min-h-[54px] w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-[15px] font-semibold text-on-primary shadow-sm hover:bg-primary/90 cursor-pointer"
            >
              <Headphones className="h-5 w-5" aria-hidden="true" />
              <span>{t.help.requestHuman}</span>
            </button>
          </form>

          <button
            type="button"
            onClick={() => setShowCallModal((v) => !v)}
            className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-secondary px-5 py-3 text-[15px] font-semibold text-on-secondary hover:bg-secondary/90 cursor-pointer"
          >
            <PhoneCall className="h-5 w-5" aria-hidden="true" />
            <span>{t.help.callSupport}</span>
          </button>

          {showCallModal && (
            <div className="rounded-xl border border-secondary/35 bg-secondary-container/45 p-4 text-sm text-on-secondary-container space-y-1.5">
              <p className="font-bold">Toll-Free Civic Helpline: 1800-425-7242</p>
              <p className="text-xs">
                Available 8 AM – 8 PM daily in Tamil, Hindi, Telugu, Kannada, Malayalam & English.
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={() => navigate('/action-plan')}
            className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl border border-outline-variant bg-surface-container-low px-5 py-2.5 text-sm font-semibold text-on-surface hover:border-primary cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.help.continueSahayak}</span>
          </button>
        </aside>
      </div>
    </div>
  );
};
