import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Bell,
  Calendar,
  CheckCircle2,
  Circle,
  Clock,
  Copy,
  FileEdit,
  Headphones,
  Send,
  X,
} from 'lucide-react';
import { useSahayak } from '../context/SahayakContext';
import { StepStatus } from '../types/sahayak';

export const ActionPlanPage: React.FC = () => {
  const { caseId } = useParams();
  const navigate = useNavigate();
  const {
    t,
    cases,
    activeCase,
    setActiveCaseId,
    toggleChecklistItem,
    updateActionStepStatus,
    saveComplaintDraft,
    submitCaseComplaint,
    addReminder,
    pushToast,
  } = useSahayak();

  const currentCase = (caseId ? cases.find((c) => c.id === caseId) : null) ?? activeCase;

  const [draftOpen, setDraftOpen] = useState(false);
  const [draftText, setDraftText] = useState(currentCase.complaintDraft ?? '');

  useEffect(() => {
    if (currentCase) {
      setActiveCaseId(currentCase.id);
      setDraftText(
        currentCase.complaintDraft ??
          `To,\nThe Officer In-Charge,\n${currentCase.department}\n\nSubject: Clarification / Request regarding ${currentCase.title} (${currentCase.referenceNumber})\n\nRespected Sir/Madam,\n\nKindly review my case before the deadline ${currentCase.dueDate}. All required supporting documents are ready for verification.\n\nThank you.`
      );
    }
  }, [currentCase, setActiveCaseId]);

  const cycleStatus = (stepId: number, current: StepStatus) => {
    const next: StepStatus =
      current === 'Not Started'
        ? 'In Progress'
        : current === 'In Progress'
        ? 'Completed'
        : 'Not Started';
    updateActionStepStatus(currentCase.id, stepId, next);
  };

  const handleSetReminder = () => {
    addReminder({
      title: currentCase.title,
      description: 'Payment/complaint deadline',
      dueDate: currentCase.dueDate,
      daysRemaining: currentCase.daysLeft,
      category: currentCase.id.includes('pension') ? 'pension' : 'electricity',
      completed: false,
      relatedCaseId: currentCase.id,
    });
  };

  const handleSubmit = () => {
    submitCaseComplaint(currentCase.id);
    navigate(`/cases/${currentCase.id}`);
  };

  const completedSteps = currentCase.actionSteps.filter((s) => s.status === 'Completed').length;

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            {currentCase.department} • Ref {currentCase.referenceNumber}
          </span>
          <h1 className="font-display text-3xl font-extrabold text-on-surface mt-1">
            {t.actionPlan.title}
          </h1>
          <p className="text-base text-on-surface-variant mt-1">{currentCase.title}</p>
        </div>

        {/* Deadline Badge */}
        <div className="inline-flex items-center gap-3 rounded-2xl border border-tertiary/40 bg-tertiary-container px-5 py-3.5 text-on-tertiary-container">
          <Calendar className="h-6 w-6 text-tertiary shrink-0" aria-hidden="true" />
          <div>
            <p className="text-xs font-bold uppercase tracking-wider">{t.actionPlan.deadline}</p>
            <p className="font-mono text-lg font-bold tabular-nums">
              {currentCase.id === 'case-electricity-01' ? '12 December 2026' : currentCase.dueDate}
            </p>
          </div>
        </div>
      </div>

      {/* Progress Summary */}
      <div className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-on-surface">
            Step Progress: {completedSteps} of {currentCase.actionSteps.length} completed
          </p>
          <p className="text-xs text-on-surface-variant mt-0.5">
            Tap any step status pill to mark progress as you go.
          </p>
        </div>
        <div className="w-full sm:w-64 h-3 rounded-full bg-surface-container overflow-hidden">
          <div
            className="h-full rounded-full bg-secondary transition-all duration-300"
            style={{
              width: `${Math.round((completedSteps / currentCase.actionSteps.length) * 100)}%`,
            }}
          />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Left: 5-Step Plan */}
        <section aria-label="Action steps" className="lg:col-span-7 space-y-3.5">
          {currentCase.actionSteps.map((step) => {
            const isCompleted = step.status === 'Completed';
            const isInProgress = step.status === 'In Progress';
            return (
              <div
                key={step.id}
                className={`rounded-2xl border p-5 transition-colors ${
                  isCompleted
                    ? 'border-secondary/40 bg-secondary-container/35'
                    : isInProgress
                    ? 'border-primary/50 bg-primary-container/25'
                    : 'border-outline-variant bg-surface-container-lowest'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-sm font-extrabold ${
                        isCompleted
                          ? 'bg-secondary text-on-secondary'
                          : isInProgress
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface-container text-on-surface-variant'
                      }`}
                    >
                      {isCompleted ? <CheckCircle2 className="h-5 w-5" /> : step.id}
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-outline">
                        STEP {step.id}
                      </p>
                      <h2 className="font-display text-lg font-bold text-on-surface">
                        {step.title}
                      </h2>
                      <p className="mt-1 text-sm text-on-surface-variant">{step.description}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => cycleStatus(step.id, step.status)}
                    className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                      isCompleted
                        ? 'bg-secondary-container text-on-secondary-container'
                        : isInProgress
                        ? 'bg-primary-container text-on-primary-container'
                        : 'bg-surface-container text-on-surface-variant'
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : isInProgress ? (
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Circle className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>Status: {step.status}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </section>

        {/* Right: Checklist + Action Buttons */}
        <aside className="lg:col-span-5 space-y-5">
          {/* Interactive Required Documents Checklist */}
          <section className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-on-surface">
              {t.actionPlan.checklistTitle}
            </h2>
            <div className="space-y-2.5">
              {currentCase.checklist.map((item) => (
                <label
                  key={item.id}
                  className={`flex min-h-[52px] items-center gap-3.5 rounded-xl border px-4 py-3 cursor-pointer transition-colors ${
                    item.checked
                      ? 'border-secondary/40 bg-secondary-container/35'
                      : 'border-outline-variant bg-surface-container-low hover:border-primary'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={item.checked}
                    onChange={() => toggleChecklistItem(currentCase.id, item.id)}
                    className="h-5 w-5 accent-secondary rounded cursor-pointer"
                  />
                  <span
                    className={`text-[15px] font-semibold ${
                      item.checked ? 'line-through text-on-surface-variant' : 'text-on-surface'
                    }`}
                  >
                    {item.label}
                  </span>
                </label>
              ))}
            </div>
          </section>

          {/* Action Buttons */}
          <section className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-6 space-y-3">
            <h2 className="font-display text-lg font-bold text-on-surface mb-1">
              Take Action Now
            </h2>
            <button
              type="button"
              onClick={() => setDraftOpen(true)}
              className="flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-primary px-5 py-3 text-[15px] font-semibold text-on-primary hover:bg-primary/90 transition-colors cursor-pointer"
            >
              <FileEdit className="h-5 w-5" aria-hidden="true" />
              <span>{t.actionPlan.createDraft}</span>
            </button>

            <button
              type="button"
              onClick={handleSetReminder}
              className="flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl border-2 border-primary bg-surface-container-lowest px-5 py-3 text-[15px] font-semibold text-primary hover:bg-primary-container/30 transition-colors cursor-pointer"
            >
              <Bell className="h-5 w-5" aria-hidden="true" />
              <span>{t.actionPlan.setReminder}</span>
            </button>

            <button
              type="button"
              onClick={handleSubmit}
              className="flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-secondary px-5 py-3 text-[15px] font-semibold text-on-secondary hover:bg-secondary/90 transition-colors cursor-pointer"
            >
              <Send className="h-5 w-5" aria-hidden="true" />
              <span>{t.actionPlan.submit}</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('/help')}
              className="flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl border border-outline-variant bg-surface-container-low px-5 py-3 text-[15px] font-semibold text-on-surface hover:border-primary transition-colors cursor-pointer"
            >
              <Headphones className="h-5 w-5 text-primary" aria-hidden="true" />
              <span>{t.actionPlan.getHumanHelp}</span>
            </button>
          </section>
        </aside>
      </div>

      {/* Complaint Draft Modal */}
      {draftOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="draft-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
        >
          <div className="w-full max-w-2xl rounded-3xl border border-outline-variant bg-surface-container-lowest p-6 shadow-2xl space-y-4 animate-surface-enter">
            <div className="flex items-center justify-between">
              <h2 id="draft-modal-title" className="font-display text-xl font-bold text-on-surface">
                Complaint & Clarification Draft
              </h2>
              <button
                type="button"
                onClick={() => setDraftOpen(false)}
                aria-label="Close draft modal"
                className="flex h-10 w-10 items-center justify-center rounded-xl hover:bg-surface-container-low cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <textarea
              rows={10}
              value={draftText}
              onChange={(e) => setDraftText(e.target.value)}
              className="w-full rounded-2xl border border-outline-variant bg-surface-container-low p-4 font-mono text-sm text-on-surface focus:border-primary focus:bg-white focus:outline-none"
            />

            <div className="flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(draftText);
                  pushToast('Draft copied to clipboard.', 'info');
                }}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-outline-variant px-4 py-2.5 text-sm font-semibold text-on-surface hover:border-primary cursor-pointer"
              >
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy Text</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  saveComplaintDraft(currentCase.id, draftText);
                  setDraftOpen(false);
                }}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-on-primary cursor-pointer"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Save Draft to Plan</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
