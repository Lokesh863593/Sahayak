import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Calendar, FolderKanban, ListChecks } from 'lucide-react';
import { useSahayak } from '../context/SahayakContext';
import { StatusBadge } from '../components/StatusBadge';
import { CaseStatus } from '../types/sahayak';

export const CasesListPage: React.FC = () => {
  const { t, cases, setActiveCaseId, setActiveDocumentId } = useSahayak();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'All' | CaseStatus>('All');

  const filtered = filter === 'All' ? cases : cases.filter((c) => c.status === filter);

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-on-surface">
            {t.nav.cases}
          </h1>
          <p className="text-base text-on-surface-variant mt-1">
            Track your ongoing civic notices, submitted complaints, and department reviews.
          </p>
        </div>
        <Link
          to="/upload"
          className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-on-primary"
        >
          + New Notice
        </Link>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter cases by status">
        {(['All', 'Action Required', 'Documents Needed', 'Under Review', 'Resolved'] as const).map(
          (status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(status)}
              className={`min-h-[42px] rounded-full px-4 py-1.5 text-sm font-semibold border transition-colors cursor-pointer ${
                filter === status
                  ? 'bg-primary text-on-primary border-primary'
                  : 'bg-surface-container-lowest text-on-surface border-outline-variant hover:border-primary'
              }`}
            >
              {status}
            </button>
          )
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-10 text-center space-y-2">
          <FolderKanban className="h-10 w-10 text-outline mx-auto" aria-hidden="true" />
          <p className="font-display text-lg font-bold text-on-surface">
            No cases with status “{filter}”
          </p>
          <button
            type="button"
            onClick={() => setFilter('All')}
            className="text-sm font-semibold text-primary hover:underline cursor-pointer"
          >
            Show all cases
          </button>
        </div>
      ) : (
        <div className="grid gap-4">
          {filtered.map((c) => (
            <article
              key={c.id}
              className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-primary/50 transition-colors"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="font-display text-xl font-bold text-on-surface">{c.title}</h2>
                  <StatusBadge status={c.status} />
                </div>
                <p className="text-sm text-on-surface-variant">
                  {c.department} • Reference:{' '}
                  <span className="font-mono font-semibold text-on-surface">
                    {c.referenceNumber}
                  </span>
                </p>
                <p className="text-sm text-on-surface">{c.currentStatusSummary}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <div className="inline-flex items-center gap-1.5 rounded-xl bg-surface-container-low px-3.5 py-2 text-xs font-semibold text-on-surface tabular-nums">
                  <Calendar className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>Due {c.dueDate}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCaseId(c.id);
                    setActiveDocumentId(c.documentId);
                    navigate(`/action-plan/${c.id}`);
                  }}
                  className="inline-flex min-h-[46px] items-center gap-1.5 rounded-xl border border-outline-variant px-4 py-2 text-sm font-semibold text-on-surface hover:border-primary cursor-pointer"
                >
                  <ListChecks className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>Action Plan</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCaseId(c.id);
                    setActiveDocumentId(c.documentId);
                    navigate(`/cases/${c.id}`);
                  }}
                  className="inline-flex min-h-[46px] items-center gap-1.5 rounded-xl bg-primary px-5 py-2 text-sm font-semibold text-on-primary hover:bg-primary/90 cursor-pointer"
                >
                  <span>Track Case</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
