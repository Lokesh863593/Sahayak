import React from 'react';
import { AlertTriangle, CheckCircle2, Clock, FileWarning } from 'lucide-react';
import { CaseStatus } from '../types/sahayak';

interface StatusBadgeProps {
  status: CaseStatus;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const config: Record<
    CaseStatus,
    { bg: string; text: string; border: string; Icon: React.ElementType }
  > = {
    'Action Required': {
      bg: 'bg-tertiary-container',
      text: 'text-on-tertiary-container',
      border: 'border-tertiary/25',
      Icon: AlertTriangle,
    },
    'Documents Needed': {
      bg: 'bg-error-container',
      text: 'text-on-error-container',
      border: 'border-error/25',
      Icon: FileWarning,
    },
    'Under Review': {
      bg: 'bg-primary-container',
      text: 'text-on-primary-container',
      border: 'border-primary/25',
      Icon: Clock,
    },
    Resolved: {
      bg: 'bg-secondary-container',
      text: 'text-on-secondary-container',
      border: 'border-secondary/25',
      Icon: CheckCircle2,
    },
  };

  const { bg, text, border, Icon } = config[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide ${bg} ${text} ${border}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
};
