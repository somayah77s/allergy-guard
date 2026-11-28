import React from 'react';
import { Sparkles, Eye, X } from 'lucide-react';

export function AdaptiveBanner({
  guidance,
  isError,
  autoContrastNotice,
  onDismissContrast,
  onRevertContrast,
  t,
}) {
  if (!guidance && !autoContrastNotice) return null;

  return (
    <div className="space-y-2" role="status" aria-live="polite">
      {autoContrastNotice && (
        <div
          style={{ backgroundColor: 'rgba(201, 162, 75, 0.2)' }}
          className="ag-card flex items-start justify-between gap-2 rounded-[20px] border-2 border-[var(--ag-ink)] px-3.5 py-2.5 text-[var(--ag-ink)]"
        >
          <div className="flex items-start gap-2.5">
            <Eye className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <div className="text-[14px] font-medium leading-snug">
              <p>{t.highContrastToast}</p>
              <button
                type="button"
                onClick={onRevertContrast}
                className="ag-focus-ring mt-1 inline-flex min-h-[48px] items-center underline font-semibold"
              >
                {t.keepNormal}
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={onDismissContrast}
            aria-label={t.dismiss}
            className="ag-focus-ring flex min-h-[48px] min-w-[48px] shrink-0 items-center justify-center rounded-full hover:bg-black/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      )}

      {guidance && (
        <div
          className={`ag-card flex items-start gap-2.5 rounded-[20px] border-2 px-3.5 py-3 shadow-sm transition-all ${
            isError
              ? 'border-[var(--ag-danger)] bg-[#FFF4F4] text-[var(--ag-ink)]'
              : 'border-[var(--ag-gold)] bg-[#FFFBEB] text-[var(--ag-ink)]'
          }`}
        >
          <Sparkles
            className={`mt-0.5 h-5 w-5 shrink-0 ${
              isError ? 'text-[var(--ag-danger)]' : 'text-[var(--ag-caution)]'
            }`}
            aria-hidden="true"
          />
          <div className="flex-1 text-[14px] leading-snug">
            <span className="block font-bold">
              {t.adaptiveTitle} {isError ? '· Error Recovery' : '· Smart Hint'}
            </span>
            <span className="mt-0.5 block font-normal text-[var(--ag-ink)]">{guidance}</span>
          </div>
        </div>
      )}
    </div>
  );
}
