import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Building2,
  Calendar,
  CheckCircle2,
  Circle,
  Clock,
  Download,
  Hash,
  Headphones,
  RefreshCw,
} from 'lucide-react';
import { useSahayak } from '../context/SahayakContext';
import { StatusBadge } from '../components/StatusBadge';

export const CaseTrackingPage: React.FC = () => {
  const { caseId } = useParams();
  const {
    t,
    cases,
    activeCase,
    setActiveCaseId,
    advanceCaseTimeline,
    pushToast,
  } = useSahayak();

  const currentCase = (caseId ? cases.find((c) => c.id === caseId) : null) ?? activeCase;

  useEffect(() => {
    if (currentCase) {
      setActiveCaseId(currentCase.id);
    }
  }, [currentCase, setActiveCaseId]);

  const handleDownloadSummary = () => {
    const lines = [
      'SAHAYAK CIVIC COMPANION — CASE SUMMARY',
      '=======================================',
      `Case Title: ${currentCase.title}`,
      `Reference Number: ${currentCase.referenceNumber}`,
      `Department: ${currentCase.department}`,
      `Current Status: ${currentCase.currentStatusSummary}`,
      `Deadline: ${currentCase.dueDate}`,
      `Expected Next Step: ${currentCase.expectedNextStep}`,
      '',
      'TIMELINE:',
      ...currentCase.timeline.map(
        (tl, i) =>
          `${i + 1}. [${tl.status.toUpperCase()}] ${tl.title} — ${tl.detail} (${tl.timestamp})`
      ),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentCase.referenceNumber}-Case-Summary.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    pushToast(`Downloaded ${currentCase.referenceNumber}-Case-Summary.txt`, 'success');
  };

  const allCompleted = currentCase.timeline.every((tl) => tl.status === 'completed');

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="font-display text-3xl font-extrabold text-on-surface">
              {currentCase.title}
            </h1>
            <StatusBadge status={currentCase.status} />
          </div>
          <p className="mt-1 text-sm text-on-surface-variant">
            {t.tracking.referenceNumber}:{' '}
            <span className="font-mono font-bold text-on-surface">
              {currentCase.referenceNumber}
            </span>
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {!allCompleted && (
            <button
              type="button"
              onClick={() => advanceCaseTimeline(currentCase.id)}
              className="inline-flex min-h-[50px] items-center gap-2 rounded-xl border-2 border-primary bg-surface-container-lowest px-4 py-2.5 text-sm font-semibold text-primary hover:bg-primary-container/30 transition-colors cursor-pointer"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span>Simulate Department Update</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleDownloadSummary}
            className="inline-flex min-h-[50px] items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-on-primary shadow-sm hover:bg-primary/90 transition-colors cursor-pointer"
          >
            <Download className="h-5 w-5" aria-hidden="true" />
            <span>{t.tracking.downloadSummary}</span>
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Left: Case Timeline */}
        <section
          aria-label="Case progress timeline"
          className="lg:col-span-7 rounded-2xl border border-outline-variant bg-surface-container-lowest p-6 sm:p-7"
        >
          <h2 className="font-display text-xl font-bold text-on-surface mb-6">
            {t.tracking.title} Timeline
          </h2>

          <ol className="relative space-y-6">
            {currentCase.timeline.map((item, idx) => {
              const isLast = idx === currentCase.timeline.length - 1;
              return (
                <li key={item.id} className="relative flex gap-4">
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className={`absolute left-[17px] top-9 h-[calc(100%-8px)] w-0.5 ${
                        item.status === 'completed' ? 'bg-secondary' : 'bg-outline-variant'
                      }`}
                    />
                  )}

                  <div className="relative z-10 mt-0.5 shrink-0">
                    {item.status === 'completed' ? (
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-on-secondary">
                        <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                      </div>
                    ) : item.status === 'in_progress' ? (
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-on-primary ring-4 ring-primary-container">
                        <Clock className="h-5 w-5" aria-hidden="true" />
                      </div>
                    ) : (
                      <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-outline-variant bg-surface-container-lowest text-outline">
                        <Circle className="h-4 w-4" aria-hidden="true" />
                      </div>
                    )}
                  </div>

                  <div className="flex-1 pb-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-on-surface">
                        {item.title}
                      </h3>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          item.status === 'completed'
                            ? 'bg-secondary-container text-on-secondary-container'
                            : item.status === 'in_progress'
                            ? 'bg-primary-container text-on-primary-container'
                            : 'bg-surface-container text-on-surface-variant'
                        }`}
                      >
                        {item.status === 'completed'
                          ? '✓ Completed'
                          : item.status === 'in_progress'
                          ? '● In Progress'
                          : '○ Pending'}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-on-surface-variant">{item.detail}</p>
                    <p className="mt-1 font-mono text-xs text-outline">{item.timestamp}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Right: Key Case Metadata Cards */}
        <aside className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-5 space-y-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-outline">
                {t.tracking.currentStatus}
              </p>
              <p className="font-display text-lg font-bold text-primary mt-1">
                {currentCase.currentStatusSummary}
              </p>
            </div>

            <div className="rounded-xl bg-surface-container-low p-4 border border-outline-variant/60">
              <p className="text-xs font-bold uppercase tracking-wider text-outline">
                {t.tracking.expectedNextStep}
              </p>
              <p className="mt-1 text-sm font-medium text-on-surface">
                {currentCase.expectedNextStep}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 pt-1">
              <div className="flex items-center gap-3 rounded-xl border border-outline-variant/70 p-3.5">
                <Calendar className="h-5 w-5 text-tertiary shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-on-surface-variant">{t.tracking.deadline}</p>
                  <p className="font-mono text-sm font-bold text-on-surface tabular-nums">
                    {currentCase.dueDate}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-outline-variant/70 p-3.5">
                <Building2 className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-on-surface-variant">{t.tracking.department}</p>
                  <p className="text-sm font-bold text-on-surface">{currentCase.department}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-outline-variant/70 p-3.5">
                <Hash className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-on-surface-variant">{t.tracking.referenceNumber}</p>
                  <p className="font-mono text-sm font-bold text-on-surface tabular-nums">
                    {currentCase.referenceNumber}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-outline-variant bg-surface-container-low p-5 flex items-center justify-between gap-3">
            <div>
              <p className="font-display text-base font-bold text-on-surface">
                Need official verification?
              </p>
              <p className="text-xs text-on-surface-variant mt-0.5">
                Share this case directly with a human Sahayak advisor.
              </p>
            </div>
            <Link
              to="/help"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl bg-surface-container-lowest border border-outline-variant px-4 py-2 text-sm font-semibold text-primary hover:border-primary"
            >
              <Headphones className="h-4 w-4" aria-hidden="true" />
              <span>Help</span>
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
};
