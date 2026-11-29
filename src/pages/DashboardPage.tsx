import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Bell,
  CalendarClock,
  CheckCircle2,
  FileSearch,
  FileText,
  FolderKanban,
  Mic,
  Upload,
} from 'lucide-react';
import { useSahayak } from '../context/SahayakContext';
import { StatusBadge } from '../components/StatusBadge';

export const DashboardPage: React.FC = () => {
  const { t, cases, reminders, documents, setActiveCaseId, setActiveDocumentId } = useSahayak();
  const navigate = useNavigate();

  const activeReminders = reminders.filter((r) => !r.completed);

  const quickActions = [
    {
      label: t.dashboard.understandNotice,
      sub: `${documents.length} saved notices`,
      icon: FileSearch,
      to: '/upload',
      color: 'bg-primary-container text-on-primary-container',
    },
    {
      label: t.dashboard.checkDocuments,
      sub: 'View library & status',
      icon: FileText,
      to: '/documents',
      color: 'bg-secondary-container text-on-secondary-container',
    },
    {
      label: t.dashboard.trackCase,
      sub: `${cases.length} active cases`,
      icon: FolderKanban,
      to: '/cases',
      color: 'bg-primary-container text-on-primary-container',
    },
    {
      label: t.dashboard.setReminder,
      sub: `${activeReminders.length} upcoming alerts`,
      icon: Bell,
      to: '/reminders',
      color: 'bg-tertiary-container text-on-tertiary-container',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Greeting Banner */}
      <section className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-2">
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
              {t.dashboard.greeting}
            </h1>
            <p className="text-base text-on-surface-variant max-w-2xl">
              {t.dashboard.greetingSub}
            </p>
          </div>
          <Link
            to="/analysis"
            className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-xl border border-outline-variant bg-surface-container-low px-4 py-2.5 text-sm font-semibold text-primary hover:border-primary transition-colors"
          >
            <span>Resume Electricity Notice</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Primary Voice & Upload Action Cards */}
      <section aria-label="Primary actions" className="grid gap-5 md:grid-cols-2">
        <Link
          to="/upload"
          className="group relative flex flex-col justify-between rounded-2xl bg-primary p-6 sm:p-7 text-on-primary shadow-md hover:bg-primary/95 transition-all min-h-[168px]"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
              <Upload className="h-7 w-7" aria-hidden="true" />
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
              PDF • Photo • Camera
            </span>
          </div>
          <div className="mt-5 flex items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold">{t.dashboard.uploadTitle}</h2>
              <p className="mt-1 text-[15px] text-white/90">{t.dashboard.uploadSubtitle}</p>
            </div>
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-primary group-hover:translate-x-0.5 transition-transform">
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </div>
          </div>
        </Link>

        <Link
          to="/ask"
          className="group relative flex flex-col justify-between rounded-2xl bg-secondary p-6 sm:p-7 text-on-secondary shadow-md hover:bg-secondary/95 transition-all min-h-[168px]"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
              <Mic className="h-7 w-7" aria-hidden="true" />
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
              <span className="h-2 w-2 rounded-full bg-secondary-container" />
              6 Languages Ready
            </span>
          </div>
          <div className="mt-5 flex items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold">{t.dashboard.askTitle}</h2>
              <p className="mt-1 text-[15px] text-white/90">{t.dashboard.askSubtitle}</p>
            </div>
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-secondary group-hover:translate-x-0.5 transition-transform">
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </div>
          </div>
        </Link>
      </section>

      {/* Quick Actions */}
      <section aria-labelledby="quick-actions-heading">
        <h2
          id="quick-actions-heading"
          className="font-display text-xl font-bold text-on-surface mb-4"
        >
          {t.dashboard.quickActions}
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.label}
                to={action.to}
                className="flex flex-col justify-between min-h-[124px] rounded-2xl border border-outline-variant bg-surface-container-lowest p-5 hover:border-primary hover:shadow-sm transition-all"
              >
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${action.color}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="mt-3">
                  <p className="text-[15px] font-bold text-on-surface">{action.label}</p>
                  <p className="text-xs text-on-surface-variant mt-0.5">{action.sub}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Recent Cases + Upcoming Deadlines */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Recent Cases */}
        <section
          aria-labelledby="recent-cases-heading"
          className="lg:col-span-7 rounded-2xl border border-outline-variant bg-surface-container-lowest p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2
              id="recent-cases-heading"
              className="font-display text-xl font-bold text-on-surface"
            >
              {t.dashboard.recentCases}
            </h2>
            <Link to="/cases" className="text-sm font-semibold text-primary hover:underline">
              {t.dashboard.viewAll}
            </Link>
          </div>

          <div className="space-y-3">
            {cases.map((c) => {
              const displayTitle =
                c.id === 'case-electricity-01'
                  ? 'Electricity Disconnection Notice'
                  : c.title;
              return (
                <div
                  key={c.id}
                  className="rounded-xl border border-outline-variant/80 bg-surface-container-low/60 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-primary/50 transition-colors"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-base font-bold text-on-surface">
                        {displayTitle}
                      </h3>
                      <StatusBadge status={c.status} />
                    </div>
                    <p className="text-xs text-on-surface-variant font-medium">
                      {c.department} • Ref{' '}
                      <span className="font-mono text-on-surface">{c.referenceNumber}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-left sm:text-right">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-outline">
                        Due Date
                      </p>
                      <p className="font-mono text-sm font-semibold text-on-surface tabular-nums">
                        {c.dueDate}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveCaseId(c.id);
                        setActiveDocumentId(c.documentId);
                        navigate(`/cases/${c.id}`);
                      }}
                      className="min-h-[44px] rounded-xl bg-primary-container px-4 py-2 text-sm font-semibold text-on-primary-container hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
                    >
                      Open
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Upcoming Deadlines */}
        <section
          aria-labelledby="deadlines-heading"
          className="lg:col-span-5 rounded-2xl border border-outline-variant bg-surface-container-lowest p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2
              id="deadlines-heading"
              className="font-display text-xl font-bold text-on-surface"
            >
              {t.dashboard.upcomingDeadlines}
            </h2>
            <Link to="/reminders" className="text-sm font-semibold text-primary hover:underline">
              {t.dashboard.viewAll}
            </Link>
          </div>

          {activeReminders.length === 0 ? (
            <div className="rounded-xl border border-outline-variant/70 bg-surface-container-low p-6 text-center space-y-2">
              <CheckCircle2 className="h-8 w-8 text-secondary mx-auto" aria-hidden="true" />
              <p className="text-sm font-semibold text-on-surface">All deadlines completed!</p>
              <Link
                to="/reminders"
                className="inline-block text-xs font-semibold text-primary hover:underline"
              >
                Add a new reminder
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {activeReminders.map((rem) => {
                const urgent = rem.daysRemaining <= 4;
                return (
                  <div
                    key={rem.id}
                    className={`rounded-xl border p-4 space-y-2 ${
                      urgent
                        ? 'border-tertiary/40 bg-tertiary-container/50'
                        : 'border-outline-variant/80 bg-surface-container-low/70'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-base font-bold text-on-surface">
                          {rem.title}
                        </h3>
                        <p className="text-sm text-on-surface-variant">{rem.description}</p>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold tabular-nums shrink-0 ${
                          urgent
                            ? 'bg-tertiary text-on-tertiary'
                            : 'bg-primary-container text-on-primary-container'
                        }`}
                      >
                        <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
                        {rem.daysRemaining} days left
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-1 text-xs">
                      <span className="font-mono font-semibold text-on-surface tabular-nums">
                        Due: {rem.dueDate}
                      </span>
                      <Link
                        to="/reminders"
                        className="font-semibold text-primary hover:underline"
                      >
                        Manage
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
