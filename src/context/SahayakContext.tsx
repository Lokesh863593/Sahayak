import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_CASES,
  INITIAL_DOCUMENTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_REMINDERS,
  INITIAL_SETTINGS,
} from '../data/mockData';
import { TRANSLATIONS, UIStrings } from '../data/translations';
import {
  CivicCase,
  DocumentItem,
  LanguageCode,
  NotificationItem,
  ReminderItem,
  StepStatus,
  UserSettings,
} from '../types/sahayak';

const STORAGE_KEY = 'sahayak_civic_companion_v1';

export interface ToastMessage {
  id: string;
  message: string;
  tone: 'success' | 'info' | 'warning';
}

interface StoredState {
  documents: DocumentItem[];
  cases: CivicCase[];
  reminders: ReminderItem[];
  notifications: NotificationItem[];
  settings: UserSettings;
  activeDocumentId: string;
  activeCaseId: string;
}

interface SahayakContextValue extends StoredState {
  t: UIStrings;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  setActiveDocumentId: (id: string) => void;
  setActiveCaseId: (id: string) => void;
  activeDocument: DocumentItem;
  activeCase: CivicCase;
  addUploadedDocument: (doc: DocumentItem, linkedCase?: CivicCase) => void;
  deleteDocument: (id: string) => void;
  toggleChecklistItem: (caseId: string, itemId: string) => void;
  updateActionStepStatus: (caseId: string, stepId: number, status: StepStatus) => void;
  saveComplaintDraft: (caseId: string, draft: string) => void;
  submitCaseComplaint: (caseId: string) => void;
  advanceCaseTimeline: (caseId: string) => void;
  requestHumanHelp: (caseId: string) => void;
  addReminder: (reminder: Omit<ReminderItem, 'id'>) => void;
  toggleReminderCompleted: (id: string) => void;
  snoozeReminder: (id: string, days?: number) => void;
  deleteReminder: (id: string) => void;
  markAllNotificationsRead: () => void;
  updateSettings: (partial: Partial<UserSettings>) => void;
  resetDemoData: () => void;
  toasts: ToastMessage[];
  pushToast: (message: string, tone?: ToastMessage['tone']) => void;
  dismissToast: (id: string) => void;
}

const DEFAULT_STATE: StoredState = {
  documents: INITIAL_DOCUMENTS,
  cases: INITIAL_CASES,
  reminders: INITIAL_REMINDERS,
  notifications: INITIAL_NOTIFICATIONS,
  settings: INITIAL_SETTINGS,
  activeDocumentId: INITIAL_DOCUMENTS[0].id,
  activeCaseId: INITIAL_CASES[0].id,
};

function loadInitialState(): StoredState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StoredState>;
    return {
      documents: parsed.documents && parsed.documents.length > 0 ? parsed.documents : DEFAULT_STATE.documents,
      cases: parsed.cases && parsed.cases.length > 0 ? parsed.cases : DEFAULT_STATE.cases,
      reminders: parsed.reminders ?? DEFAULT_STATE.reminders,
      notifications: parsed.notifications ?? DEFAULT_STATE.notifications,
      settings: { ...DEFAULT_STATE.settings, ...(parsed.settings ?? {}) },
      activeDocumentId: parsed.activeDocumentId ?? DEFAULT_STATE.activeDocumentId,
      activeCaseId: parsed.activeCaseId ?? DEFAULT_STATE.activeCaseId,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

const SahayakContext = createContext<SahayakContextValue | undefined>(undefined);

export const SahayakProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<StoredState>(loadInitialState);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('a11y-large-text', state.settings.largeText);
    root.classList.toggle('a11y-high-contrast', state.settings.highContrast);
    root.classList.toggle('a11y-reduced-motion', state.settings.reducedAnimations);
    root.lang = state.settings.preferredLanguage;
  }, [
    state.settings.largeText,
    state.settings.highContrast,
    state.settings.reducedAnimations,
    state.settings.preferredLanguage,
  ]);

  const pushToast = (message: string, tone: ToastMessage['tone'] = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3800);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  };

  const setLanguage = (lang: LanguageCode) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, preferredLanguage: lang },
    }));
  };

  const setActiveDocumentId = (id: string) => {
    setState((prev) => ({ ...prev, activeDocumentId: id }));
  };

  const setActiveCaseId = (id: string) => {
    setState((prev) => ({ ...prev, activeCaseId: id }));
  };

  const addUploadedDocument = (doc: DocumentItem, linkedCase?: CivicCase) => {
    setState((prev) => {
      const existsDoc = prev.documents.some((d) => d.id === doc.id);
      const nextDocs = existsDoc
        ? prev.documents.map((d) => (d.id === doc.id ? doc : d))
        : [doc, ...prev.documents];

      let nextCases = prev.cases;
      let nextCaseId = doc.relatedCaseId || prev.activeCaseId;
      if (linkedCase) {
        const existsCase = prev.cases.some((c) => c.id === linkedCase.id);
        nextCases = existsCase
          ? prev.cases.map((c) => (c.id === linkedCase.id ? linkedCase : c))
          : [linkedCase, ...prev.cases];
        nextCaseId = linkedCase.id;
      }

      return {
        ...prev,
        documents: nextDocs,
        cases: nextCases,
        activeDocumentId: doc.id,
        activeCaseId: nextCaseId,
      };
    });
  };

  const deleteDocument = (id: string) => {
    setState((prev) => {
      const remaining = prev.documents.filter((d) => d.id !== id);
      return {
        ...prev,
        documents: remaining,
        activeDocumentId:
          prev.activeDocumentId === id ? remaining[0]?.id ?? '' : prev.activeDocumentId,
      };
    });
    pushToast('Document removed from your library.', 'info');
  };

  const toggleChecklistItem = (caseId: string, itemId: string) => {
    setState((prev) => ({
      ...prev,
      cases: prev.cases.map((c) => {
        if (c.id !== caseId) return c;
        const nextChecklist = c.checklist.map((item) =>
          item.id === itemId ? { ...item, checked: !item.checked } : item
        );
        const allChecked = nextChecklist.every((i) => i.checked);
        const nextSteps = c.actionSteps.map((step) => {
          if (step.id === 2) {
            return {
              ...step,
              status: (allChecked ? 'Completed' : 'In Progress') as StepStatus,
            };
          }
          if (step.id === 3 && allChecked && step.status === 'Not Started') {
            return { ...step, status: 'In Progress' as StepStatus };
          }
          return step;
        });
        return { ...c, checklist: nextChecklist, actionSteps: nextSteps };
      }),
    }));
  };

  const updateActionStepStatus = (caseId: string, stepId: number, status: StepStatus) => {
    setState((prev) => ({
      ...prev,
      cases: prev.cases.map((c) => {
        if (c.id !== caseId) return c;
        return {
          ...c,
          actionSteps: c.actionSteps.map((step) =>
            step.id === stepId ? { ...step, status } : step
          ),
        };
      }),
    }));
  };

  const saveComplaintDraft = (caseId: string, draft: string) => {
    setState((prev) => ({
      ...prev,
      cases: prev.cases.map((c) => {
        if (c.id !== caseId) return c;
        return {
          ...c,
          complaintDraft: draft,
          actionSteps: c.actionSteps.map((s) =>
            s.id <= 3 ? { ...s, status: 'Completed' } : s.id === 4 && s.status === 'Not Started' ? { ...s, status: 'In Progress' } : s
          ),
        };
      }),
    }));
    pushToast('Complaint draft saved to your action plan.', 'success');
  };

  const submitCaseComplaint = (caseId: string) => {
    setState((prev) => ({
      ...prev,
      cases: prev.cases.map((c) => {
        if (c.id !== caseId) return c;
        return {
          ...c,
          status: 'Under Review',
          currentStatusSummary: 'Submitted & Under Department Review',
          expectedNextStep: 'Department officer will inspect and respond within 4 working days.',
          actionSteps: c.actionSteps.map((s) =>
            s.id <= 4
              ? { ...s, status: 'Completed' }
              : { ...s, status: 'In Progress' }
          ),
          timeline: c.timeline.map((tl, idx) => {
            if (idx <= 3) return { ...tl, status: 'completed' };
            if (idx === 4) return { ...tl, status: 'in_progress' };
            return tl;
          }),
        };
      }),
    }));
    pushToast('Complaint submitted! Case timeline updated.', 'success');
  };

  const advanceCaseTimeline = (caseId: string) => {
    setState((prev) => ({
      ...prev,
      cases: prev.cases.map((c) => {
        if (c.id !== caseId) return c;
        const firstNonCompleted = c.timeline.findIndex((t) => t.status !== 'completed');
        if (firstNonCompleted === -1) return c;
        const nextTimeline = c.timeline.map((item, idx) => {
          if (idx === firstNonCompleted) {
            return {
              ...item,
              status: 'completed' as const,
              timestamp: 'Updated just now',
            };
          }
          if (idx === firstNonCompleted + 1) {
            return {
              ...item,
              status: 'in_progress' as const,
            };
          }
          return item;
        });
        const allDone = nextTimeline.every((t) => t.status === 'completed');
        return {
          ...c,
          status: allDone ? 'Resolved' : c.status,
          currentStatusSummary: allDone
            ? 'Case Resolved — Revised Confirmation Issued'
            : c.currentStatusSummary,
          expectedNextStep: allDone
            ? 'Download and keep your case summary for your records.'
            : c.expectedNextStep,
          timeline: nextTimeline,
        };
      }),
    }));
    pushToast('Case progress updated.', 'success');
  };

  const requestHumanHelp = (caseId: string) => {
    setState((prev) => ({
      ...prev,
      cases: prev.cases.map((c) =>
        c.id === caseId ? { ...c, humanHelpRequested: true } : c
      ),
    }));
    pushToast('Human Sahayak advisor request submitted! Callback scheduled within 30 mins.', 'success');
  };

  const addReminder = (reminder: Omit<ReminderItem, 'id'>) => {
    const newItem: ReminderItem = {
      ...reminder,
      id: `rem-${Date.now()}`,
    };
    setState((prev) => ({
      ...prev,
      reminders: [newItem, ...prev.reminders],
    }));
    pushToast(`Reminder set for ${reminder.dueDate}`, 'success');
  };

  const toggleReminderCompleted = (id: string) => {
    setState((prev) => ({
      ...prev,
      reminders: prev.reminders.map((r) =>
        r.id === id ? { ...r, completed: !r.completed } : r
      ),
    }));
  };

  const snoozeReminder = (id: string, days = 2) => {
    setState((prev) => ({
      ...prev,
      reminders: prev.reminders.map((r) =>
        r.id === id
          ? {
              ...r,
              daysRemaining: r.daysRemaining + days,
              snoozedUntil: `Snoozed +${days} days`,
            }
          : r
      ),
    }));
    pushToast(`Reminder snoozed by ${days} days.`, 'info');
  };

  const deleteReminder = (id: string) => {
    setState((prev) => ({
      ...prev,
      reminders: prev.reminders.filter((r) => r.id !== id),
    }));
    pushToast('Reminder deleted.', 'info');
  };

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, unread: false })),
    }));
  };

  const updateSettings = (partial: Partial<UserSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...partial },
    }));
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(DEFAULT_STATE);
    pushToast('Demo data restored to defaults.', 'info');
  };

  const activeDocument = useMemo(() => {
    return (
      state.documents.find((d) => d.id === state.activeDocumentId) ??
      state.documents[0] ??
      INITIAL_DOCUMENTS[0]
    );
  }, [state.documents, state.activeDocumentId]);

  const activeCase = useMemo(() => {
    return (
      state.cases.find((c) => c.id === state.activeCaseId) ??
      state.cases[0] ??
      INITIAL_CASES[0]
    );
  }, [state.cases, state.activeCaseId]);

  const value: SahayakContextValue = {
    ...state,
    t: TRANSLATIONS[state.settings.preferredLanguage] ?? TRANSLATIONS.en,
    language: state.settings.preferredLanguage,
    setLanguage,
    setActiveDocumentId,
    setActiveCaseId,
    activeDocument,
    activeCase,
    addUploadedDocument,
    deleteDocument,
    toggleChecklistItem,
    updateActionStepStatus,
    saveComplaintDraft,
    submitCaseComplaint,
    advanceCaseTimeline,
    requestHumanHelp,
    addReminder,
    toggleReminderCompleted,
    snoozeReminder,
    deleteReminder,
    markAllNotificationsRead,
    updateSettings,
    resetDemoData,
    toasts,
    pushToast,
    dismissToast,
  };

  return <SahayakContext.Provider value={value}>{children}</SahayakContext.Provider>;
};

export function useSahayak(): SahayakContextValue {
  const ctx = useContext(SahayakContext);
  if (!ctx) {
    throw new Error('useSahayak must be used within a SahayakProvider');
  }
  return ctx;
}
