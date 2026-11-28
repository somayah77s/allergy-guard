import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export function BottomSheet({ isOpen, onClose, title, children, darkHeader = false }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-end justify-center bg-black/50 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="ag-card w-full max-w-[390px] rounded-t-[28px] border-t-2 border-[var(--ag-secondary-text)] bg-[var(--ag-white)] px-6 pb-7 pt-3 text-[var(--ag-ink)] shadow-2xl animate-in">
        {/* Drag Handle */}
        <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-[var(--ag-border-light)]" />

        <div className="mb-4 flex items-center justify-between gap-2">
          <h2
            className={`text-[20px] font-semibold leading-tight ${
              darkHeader ? 'text-[var(--ag-ink)]' : 'text-[var(--ag-ink)]'
            }`}
          >
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="ag-focus-ring flex min-h-[48px] min-w-[48px] items-center justify-center rounded-full border border-[var(--ag-secondary-text)] text-[var(--ag-ink)] hover:bg-[var(--ag-mist)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[70vh] overflow-y-auto ag-scroll pr-0.5">{children}</div>
      </div>
    </div>
  );
}
