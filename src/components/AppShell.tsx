import React, { useMemo, useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Bell,
  CheckCircle2,
  FileText,
  FolderKanban,
  Globe,
  HelpCircle,
  LayoutDashboard,
  ListChecks,
  Mic,
  Search,
  Settings,
  Upload,
  User,
  X,
} from 'lucide-react';
import { LANGUAGES } from '../data/translations';
import { useSahayak } from '../context/SahayakContext';
import { BrandLogo } from './BrandLogo';
import { LanguageCode } from '../types/sahayak';

export const AppShell: React.FC = () => {
  const {
    t,
    language,
    setLanguage,
    notifications,
    markAllNotificationsRead,
    settings,
    documents,
    cases,
    toasts,
    dismissToast,
    setActiveDocumentId,
    setActiveCaseId,
  } = useSahayak();

  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifs, setShowNotifs] = useState(false);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const docMatches = documents
      .filter(
        (d) =>
          d.title.toLowerCase().includes(q) ||
          d.referenceNumber.toLowerCase().includes(q) ||
          d.department.toLowerCase().includes(q)
      )
      .map((d) => ({
        id: d.id,
        label: d.title,
        sub: `${d.department} • ${d.referenceNumber}`,
        kind: 'Document' as const,
        onClick: () => {
          setActiveDocumentId(d.id);
          setSearchQuery('');
          navigate(`/analysis/${d.id}`);
        },
      }));

    const caseMatches = cases
      .filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.referenceNumber.toLowerCase().includes(q) ||
          c.department.toLowerCase().includes(q)
      )
      .map((c) => ({
        id: c.id,
        label: c.title,
        sub: `${c.status} • ${c.referenceNumber}`,
        kind: 'Case' as const,
        onClick: () => {
          setActiveCaseId(c.id);
          setSearchQuery('');
          navigate(`/cases/${c.id}`);
        },
      }));

    return [...docMatches, ...caseMatches].slice(0, 5);
  }, [searchQuery, documents, cases, navigate, setActiveCaseId, setActiveDocumentId]);

  const sidebarItems = [
    { to: '/dashboard', label: t.nav.dashboard, icon: LayoutDashboard },
    { to: '/documents', label: t.nav.documents, icon: FileText },
    { to: '/ask', label: t.nav.ask, icon: Mic },
    { to: '/action-plan', label: t.nav.actionPlans, icon: ListChecks },
    { to: '/cases', label: t.nav.cases, icon: FolderKanban },
    { to: '/reminders', label: t.nav.reminders, icon: Bell },
    { to: '/help', label: t.nav.help, icon: HelpCircle },
  ];

  const mobileItems = [
    { to: '/dashboard', label: 'Home', icon: LayoutDashboard },
    { to: '/upload', label: 'Upload', icon: Upload },
    { to: '/ask', label: 'Ask', icon: Mic, featured: true },
    { to: '/cases', label: 'Cases', icon: FolderKanban },
    { to: '/reminders', label: 'Alerts', icon: Bell },
  ];

  return (
    <div className="min-h-screen bg-surface text-on-surface flex">
      {/* Skip to main content link for keyboard and screen-reader users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-3 focus:text-on-primary focus:font-semibold"
      >
        Skip to main content
      </a>

      {/* Desktop Sidebar */}
      <aside
        aria-label="Primary Sidebar"
        className="hidden lg:flex lg:w-72 lg:flex-col lg:fixed lg:inset-y-0 bg-surface-container-lowest border-r border-outline-variant z-30"
      >
        <div className="flex h-20 items-center px-6 border-b border-outline-variant/70">
          <Link to="/" className="rounded-lg focus-visible:outline-primary">
            <BrandLogo />
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-5 space-y-1.5" aria-label="Main navigation">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3.5 min-h-[50px] px-4 py-3 rounded-xl text-[15px] font-semibold transition-colors duration-150 ${
                    isActive
                      ? 'bg-primary-container text-on-primary-container shadow-xs'
                      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                  }`
                }
              >
                <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}

          <div className="pt-4 mt-4 border-t border-outline-variant/70">
            <Link
              to="/upload"
              className="flex items-center justify-center gap-2.5 min-h-[52px] w-full rounded-xl bg-primary px-4 py-3 text-[15px] font-semibold text-on-primary shadow-sm hover:bg-primary/90 transition-colors"
            >
              <Upload className="h-5 w-5" aria-hidden="true" />
              <span>{t.dashboard.uploadTitle}</span>
            </Link>
          </div>
        </nav>

        <div className="p-4 border-t border-outline-variant/70">
          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `flex items-center gap-3 min-h-[50px] px-4 py-3 rounded-xl text-[15px] font-semibold transition-colors ${
                isActive
                  ? 'bg-primary-container text-on-primary-container'
                  : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
              }`
            }
          >
            <Settings className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{t.nav.settings}</span>
          </NavLink>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:pl-72 min-w-0">
        {/* Top Header */}
        <header className="sticky top-0 z-20 bg-surface-container-lowest/95 backdrop-blur border-b border-outline-variant">
          <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            {/* Mobile Logo */}
            <Link to="/" className="lg:hidden shrink-0">
              <BrandLogo compact />
            </Link>

            {/* Search Bar */}
            <div className="relative flex-1 max-w-md">
              <label htmlFor="global-search" className="sr-only">
                {t.common.searchPlaceholder}
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-outline"
                aria-hidden="true"
              />
              <input
                id="global-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.common.searchPlaceholder}
                className="h-12 w-full rounded-xl border border-outline-variant bg-surface-container-low pl-11 pr-4 text-[15px] text-on-surface placeholder:text-outline focus:border-primary focus:bg-surface-container-lowest focus:outline-none"
              />
              {searchResults.length > 0 && (
                <div
                  role="listbox"
                  aria-label="Search suggestions"
                  className="absolute left-0 right-0 top-14 rounded-2xl border border-outline-variant bg-surface-container-lowest p-2 shadow-lg z-40"
                >
                  {searchResults.map((res) => (
                    <button
                      key={`${res.kind}-${res.id}`}
                      type="button"
                      onClick={res.onClick}
                      className="flex w-full items-center justify-between rounded-xl px-3.5 py-3 text-left hover:bg-surface-container-low transition-colors"
                    >
                      <div>
                        <p className="text-sm font-semibold text-on-surface">{res.label}</p>
                        <p className="text-xs text-on-surface-variant">{res.sub}</p>
                      </div>
                      <span className="rounded-full bg-primary-container px-2.5 py-1 text-xs font-semibold text-on-primary-container">
                        {res.kind}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Language Selector */}
              <div className="relative flex items-center">
                <Globe
                  className="pointer-events-none absolute left-3 h-4 w-4 text-primary"
                  aria-hidden="true"
                />
                <label htmlFor="header-language" className="sr-only">
                  Select language
                </label>
                <select
                  id="header-language"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                  className="h-12 rounded-xl border border-outline-variant bg-surface-container-lowest pl-9 pr-3 text-sm font-semibold text-on-surface hover:border-primary cursor-pointer"
                >
                  {LANGUAGES.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.nativeLabel}
                    </option>
                  ))}
                </select>
              </div>

              {/* Notifications */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowNotifs((v) => !v)}
                  aria-label={`Notifications (${unreadCount} unread)`}
                  aria-expanded={showNotifs}
                  className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low transition-colors"
                >
                  <Bell className="h-5 w-5" aria-hidden="true" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-error px-1 text-[11px] font-bold text-on-error tabular-nums">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {showNotifs && (
                  <div className="absolute right-0 top-14 w-80 sm:w-96 rounded-2xl border border-outline-variant bg-surface-container-lowest p-4 shadow-xl z-40">
                    <div className="flex items-center justify-between pb-3 border-b border-outline-variant/70">
                      <h2 className="font-display text-base font-bold text-on-surface">
                        Notifications
                      </h2>
                      <button
                        type="button"
                        onClick={markAllNotificationsRead}
                        className="text-xs font-semibold text-primary hover:underline"
                      >
                        Mark all read
                      </button>
                    </div>
                    <div className="mt-2 space-y-2 max-h-72 overflow-y-auto">
                      {notifications.map((n) => (
                        <button
                          key={n.id}
                          type="button"
                          onClick={() => {
                            setShowNotifs(false);
                            navigate(n.route);
                          }}
                          className={`w-full rounded-xl p-3 text-left transition-colors ${
                            n.unread
                              ? 'bg-primary-container/45 hover:bg-primary-container/70'
                              : 'hover:bg-surface-container-low'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-sm font-semibold text-on-surface">{n.title}</p>
                            {n.unread && (
                              <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />
                            )}
                          </div>
                          <p className="mt-1 text-xs text-on-surface-variant">{n.detail}</p>
                          <p className="mt-1.5 text-[11px] font-medium text-outline">{n.time}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Profile */}
              <Link
                to="/settings"
                aria-label="User profile and accessibility settings"
                className="flex h-12 items-center gap-2.5 rounded-xl border border-outline-variant bg-surface-container-lowest px-3 hover:bg-surface-container-low transition-colors"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-container text-on-primary-container">
                  <User className="h-4 w-4" aria-hidden="true" />
                </div>
                <span className="hidden md:inline text-sm font-semibold text-on-surface">
                  {settings.name}
                </span>
              </Link>
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main
          id="main-content"
          className="flex-1 mx-auto w-full max-w-6xl px-4 py-6 pb-28 sm:px-6 lg:px-8 lg:pb-12 animate-surface-enter"
        >
          <Outlet />
        </main>
      </div>

      {/* Floating Voice-First Quick Trigger if Voice-First mode is enabled */}
      {settings.voiceFirstMode && (
        <Link
          to="/ask"
          aria-label="Quick Voice Assistant"
          className="fixed bottom-24 right-5 lg:bottom-8 lg:right-8 z-30 flex items-center gap-2.5 rounded-full bg-secondary px-5 py-3.5 text-on-secondary font-semibold shadow-lg hover:bg-secondary/90 transition-transform active:scale-95"
        >
          <Mic className="h-5 w-5" aria-hidden="true" />
          <span>Ask Sahayak</span>
        </Link>
      )}

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile bottom navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 border-t border-outline-variant bg-surface-container-lowest/95 backdrop-blur"
      >
        <div className="grid grid-cols-5 h-20 px-1">
          {mobileItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center gap-1 rounded-xl text-xs font-semibold transition-colors ${
                    item.featured
                      ? isActive
                        ? 'text-secondary'
                        : 'text-primary'
                      : isActive
                      ? 'text-primary bg-primary-container/40'
                      : 'text-on-surface-variant'
                  }`
                }
              >
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-full ${
                    item.featured ? 'bg-primary text-on-primary shadow-sm' : ''
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>

      {/* Live Toast Region */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="fixed top-24 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            role="status"
            className={`pointer-events-auto flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 shadow-lg animate-surface-enter ${
              toast.tone === 'success'
                ? 'bg-secondary-container text-on-secondary-container border-secondary/30'
                : toast.tone === 'warning'
                ? 'bg-tertiary-container text-on-tertiary-container border-tertiary/30'
                : 'bg-primary-container text-on-primary-container border-primary/30'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
              <p className="text-sm font-semibold">{toast.message}</p>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="rounded-lg p-1 hover:bg-black/10"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
