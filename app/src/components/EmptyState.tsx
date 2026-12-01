import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { PlusCircle, RefreshCw } from 'lucide-react';

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description: string;
  primaryCtaText?: string;
  onPrimaryCta?: () => void;
  secondaryCtaText?: string;
  onSecondaryCta?: () => void;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon: Icon,
  title,
  description,
  primaryCtaText,
  onPrimaryCta,
  secondaryCtaText,
  onSecondaryCta,
  className = '',
}) => {
  return (
    <div
      className={`p-8 bg-[#f8f9ff] border border-dashed border-[#cbd5e1] rounded-lg text-center flex flex-col items-center justify-center gap-3 ${className}`}
    >
      {Icon && (
        <div className="p-3 bg-[#e0e7ff] text-[#1d4ed8] rounded-full">
          <Icon className="w-6 h-6" />
        </div>
      )}
      <div className="max-w-md">
        <h4 className="font-display text-sm font-bold text-[#00236f]">{title}</h4>
        <p className="text-xs text-[#64748b] mt-1 leading-relaxed">{description}</p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2 mt-2">
        {primaryCtaText && onPrimaryCta && (
          <button
            type="button"
            onClick={onPrimaryCta}
            className="flex items-center gap-1.5 px-4 py-2 bg-[#1d4ed8] hover:bg-[#00236f] text-white font-mono-code text-xs font-semibold rounded shadow-xs transition-all active:translate-y-0.5"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>{primaryCtaText}</span>
          </button>
        )}

        {secondaryCtaText && onSecondaryCta && (
          <button
            type="button"
            onClick={onSecondaryCta}
            className="flex items-center gap-1.5 px-3 py-2 bg-white hover:bg-[#f1f5f9] text-[#475569] border border-[#cbd5e1] font-mono-code text-xs font-semibold rounded transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>{secondaryCtaText}</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default EmptyState;
