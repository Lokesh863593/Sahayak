export type LanguageCode = 'en' | 'ta' | 'hi' | 'te' | 'kn' | 'ml';

export type CaseStatus =
  | 'Action Required'
  | 'Documents Needed'
  | 'Under Review'
  | 'Resolved';

export type StepStatus = 'Completed' | 'In Progress' | 'Not Started';

export type TimelineStatus = 'completed' | 'in_progress' | 'pending';

export interface DocumentItem {
  id: string;
  title: string;
  docType: string;
  category: 'electricity' | 'pension' | 'property' | 'notice';
  department: string;
  referenceNumber: string;
  amountDue: string;
  dueDate: string;
  uploadedAt: string;
  status: CaseStatus;
  relatedCaseId: string;
  confidence: number;
  warning: string;
  requiredDocuments: string[];
  sourceSentence: string;
  fullDocumentLines: string[];
  plainExplanation: string;
  nextStepsSummary: string;
}

export interface ActionStep {
  id: number;
  title: string;
  description: string;
  status: StepStatus;
}

export interface ChecklistItem {
  id: string;
  label: string;
  checked: boolean;
}

export interface TimelineEvent {
  id: string;
  title: string;
  detail: string;
  timestamp: string;
  status: TimelineStatus;
}

export interface CivicCase {
  id: string;
  title: string;
  referenceNumber: string;
  department: string;
  status: CaseStatus;
  dueDate: string;
  daysLeft: number;
  currentStatusSummary: string;
  expectedNextStep: string;
  documentId: string;
  actionSteps: ActionStep[];
  checklist: ChecklistItem[];
  timeline: TimelineEvent[];
  complaintDraft?: string;
  humanHelpRequested?: boolean;
}

export interface ReminderItem {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  daysRemaining: number;
  category: 'electricity' | 'pension' | 'property' | 'general';
  completed: boolean;
  snoozedUntil?: string;
  relatedCaseId?: string;
}

export interface UserSettings {
  name: string;
  phone: string;
  location: string;
  preferredLanguage: LanguageCode;
  voiceSpeed: 'slow' | 'normal' | 'fast';
  autoSpeakResponses: boolean;
  notificationsEnabled: boolean;
  smsAlertsEnabled: boolean;
  largeText: boolean;
  highContrast: boolean;
  voiceFirstMode: boolean;
  reducedAnimations: boolean;
  saveDocumentHistory: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  unread: boolean;
  route: string;
}
