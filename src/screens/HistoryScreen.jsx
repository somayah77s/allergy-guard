import React, { useState } from 'react';
import { SlidersHorizontal, CheckCircle2, AlertOctagon, UtensilsCrossed, Lock } from 'lucide-react';
import { BottomSheet } from '../components/BottomSheet';

export function HistoryScreen({
  profile,
  history,
  onSignInPrompt,
  onOpenMenuReport,
  lang,
  t,
}) {
  const [filterMode, setFilterMode] = useState('all'); // 'all' | 'safe' | 'not_safe'
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  if (profile?.isGuest) {
    return (
      <div className="ag-mist-surface flex min-h-[760px] flex-col items-center justify-center px-6 pb-28 text-center text-[var(--ag-ink)]">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--ag-ink)] text-[var(--ag-gold)]">
          <Lock className="h-8 w-8" />
        </div>
        <h1 className="text-[26px] font-bold">{t.guestLockedTitle}</h1>
        <p className="mt-2 max-w-[290px] text-[16px] text-[var(--ag-secondary-text)]">
          {t.guestHistoryDesc}
        </p>
        <button
          type="button"
          onClick={onSignInPrompt}
          className="ag-focus-ring ag-dark-surface mt-6 flex min-h-[52px] items-center justify-center rounded-full bg-[var(--ag-ink)] px-7 text-[16px] font-semibold text-white"
        >
          {t.signInNow}
        </button>
      </div>
    );
  }

  const filtered = history.filter((item) => {
    if (filterMode === 'safe') return item.status === 'safe';
    if (filterMode === 'not_safe') return item.status === 'not_safe';
    return true;
  });

  return (
    <div className="ag-mist-surface flex flex-col px-6 pb-28 pt-6 text-[var(--ag-ink)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-[30px] font-bold leading-tight">{t.historyTitle}</h1>
          <p className="mt-1 text-[14px] text-[var(--ag-secondary-text)]">{t.historySubtitle}</p>
        </div>
        <button
          type="button"
          onClick={() => setFilterOpen(true)}
          className="ag-focus-ring flex min-h-[48px] shrink-0 items-center gap-1.5 rounded-full border border-[var(--ag-secondary-text)] bg-white px-4 text-[14px] font-semibold text-[var(--ag-ink)] hover:bg-black/5"
        >
          <SlidersHorizontal className="h-4 w-4" />
          <span>{t.filter}</span>
        </button>
      </div>

      <div className="mt-5 space-y-3">
        {filtered.length === 0 ? (
          <div className="ag-card rounded-[24px] border border-[var(--ag-secondary-text)] bg-white p-6 text-center text-[16px] text-[var(--ag-secondary-text)]">
            {t.noHistory}
          </div>
        ) : (
          filtered.map((item) => {
            const isSafe = item.status === 'safe';
            const isMenu = item.kind === 'menu';
            const badgeBg = isMenu
              ? 'bg-[var(--ag-teal)]'
              : isSafe
                ? 'bg-[var(--ag-safe)]'
                : 'bg-[var(--ag-danger)]';
            const badgeText = isMenu
              ? lang === 'ar'
                ? 'فحص منيو'
                : 'Menu check'
              : isSafe
                ? t.safe
                : t.notSafe;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (item.kind === 'menu' && item.menuId) {
                    onOpenMenuReport(item.menuId);
                  } else {
                    setSelectedItem(item);
                  }
                }}
                className="ag-focus-ring ag-card flex min-h-[76px] w-full items-center justify-between gap-3 rounded-[24px] border border-[var(--ag-secondary-text)] bg-[var(--ag-white)] p-4 text-start shadow-sm transition hover:border-[var(--ag-ink)]"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white ${badgeBg}`}
                  >
                    {isMenu ? (
                      <UtensilsCrossed className="h-5 w-5" />
                    ) : isSafe ? (
                      <CheckCircle2 className="h-5 w-5" />
                    ) : (
                      <AlertOctagon className="h-5 w-5" />
                    )}
                  </div>
                  <div>
                    <h2 className="text-[16px] font-semibold text-[var(--ag-ink)]">
                      {lang === 'ar' ? item.titleAr || item.title : item.title}
                    </h2>
                    <p className="text-[14px] text-[var(--ag-secondary-text)]">
                      {item.timestamp}
                    </p>
                  </div>
                </div>
                <span
                  className={`shrink-0 rounded-full px-3 py-1 text-[14px] font-semibold text-white ${badgeBg}`}
                >
                  {badgeText}
                </span>
              </button>
            );
          })
        )}
      </div>

      {/* Filter Bottom Sheet */}
      <BottomSheet isOpen={filterOpen} onClose={() => setFilterOpen(false)} title={t.filter}>
        <div className="space-y-2.5">
          {[
            { id: 'all', label: t.all },
            { id: 'safe', label: t.safe },
            { id: 'not_safe', label: t.notSafe },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                setFilterMode(opt.id);
                setFilterOpen(false);
              }}
              className={`ag-focus-ring flex min-h-[52px] w-full items-center justify-between rounded-full border px-5 text-[16px] font-semibold ${
                filterMode === opt.id
                  ? 'border-[var(--ag-ink)] bg-[var(--ag-ink)] text-white'
                  : 'border-[var(--ag-secondary-text)] bg-white text-[var(--ag-ink)]'
              }`}
            >
              <span>{opt.label}</span>
              {filterMode === opt.id && (
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--ag-gold)]" />
              )}
            </button>
          ))}
        </div>
      </BottomSheet>

      {/* Reopen Barcode Verdict Details */}
      <BottomSheet
        isOpen={Boolean(selectedItem)}
        onClose={() => setSelectedItem(null)}
        title={lang === 'ar' ? selectedItem?.titleAr || selectedItem?.title : selectedItem?.title}
      >
        {selectedItem && (
          <div
            className={`rounded-[24px] p-5 text-white ${
              selectedItem.status === 'safe' ? 'bg-[var(--ag-safe)]' : 'bg-[var(--ag-danger)]'
            }`}
          >
            <h3 className="text-[28px] font-bold">
              {selectedItem.status === 'safe' ? t.safeForYou : t.notSafeForYou}
            </h3>
            <p className="mt-2 text-[16px]">
              {lang === 'ar' ? selectedItem.summaryAr || selectedItem.summary : selectedItem.summary}
            </p>
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              className="ag-focus-ring mt-5 flex min-h-[52px] w-full items-center justify-center rounded-full bg-white text-[16px] font-bold text-[var(--ag-ink)]"
            >
              {t.done}
            </button>
          </div>
        )}
      </BottomSheet>
    </div>
  );
}
