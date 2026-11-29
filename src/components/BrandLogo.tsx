import React from 'react';
import { ShieldCheck } from 'lucide-react';

interface BrandLogoProps {
  compact?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ compact = false }) => {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-on-primary shadow-sm">
        <ShieldCheck className="h-6 w-6" aria-hidden="true" />
      </div>
      {!compact && (
        <div className="leading-tight">
          <span className="font-display block text-lg font-extrabold tracking-tight text-on-surface">
            Sahayak
          </span>
          <span className="block text-xs font-semibold text-on-surface-variant">
            Civic Companion
          </span>
        </div>
      )}
    </div>
  );
};
