import React from 'react';
import { ScanBarcode, UtensilsCrossed, HeartPulse, ShieldAlert, Eye } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';

export function HomeScreen({
  profile,
  onNavigate,
  highContrast,
  onToggleContrast,
  isSimplifiedMode,
  lang,
  t,
}) {
  const displayName =
    lang === 'ar' ? profile?.nameAr || profile?.name : profile?.name || 'Guest';

  const allergensText =
    profile?.allergens?.length > 0 ? profile.allergens.join(', ') : t.noAllergensSaved;

  return (
    <div className="ag-mist-surface flex flex-col px-6 pb-28 pt-5 text-[var(--ag-ink)]">
      {/* Top Status Bar */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <BrandLogo size={40} />
          <div>
            <p className="text-[14px] font-medium text-[var(--ag-secondary-text)]">
              {profile?.isGuest ? t.guestBadge : displayName}
            </p>
            <h1 className="text-[22px] font-bold leading-tight text-[var(--ag-ink)]">
              {t.homeGreeting}
            </h1>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleContrast}
          aria-pressed={highContrast}
          aria-label={t.highContrastLabel}
          title={t.highContrastLabel}
          className={`ag-focus-ring flex min-h-[48px] shrink-0 items-center gap-1.5 rounded-full border border-[var(--ag-secondary-text)] px-3.5 text-[14px] font-semibold transition ${
            highContrast
              ? 'bg-[var(--ag-gold)] text-[var(--ag-ink)]'
              : 'bg-[var(--ag-white)] text-[var(--ag-ink)] hover:bg-black/5'
          }`}
        >
          <Eye className="h-5 w-5 shrink-0" />
          <span>{t.contrastShortLabel}</span>
        </button>
      </div>

      {/* Active Allergen Summary Pill */}
      <button
        type="button"
        onClick={() => onNavigate('profile')}
        className="ag-focus-ring ag-card mt-4 flex min-h-[52px] w-full items-center justify-between gap-2 rounded-[20px] border border-[var(--ag-secondary-text)] bg-[var(--ag-white)] px-4 py-2.5 text-start"
      >
        <div className="flex items-center gap-2.5">
          <ShieldAlert className="h-5 w-5 shrink-0 text-[var(--ag-teal)]" />
          <div className="text-[14px]">
            <span className="font-semibold text-[var(--ag-ink)]">{t.guardingLabel} </span>
            <span className="font-medium text-[var(--ag-secondary-text)]">
              {allergensText} ({profile?.severity || 'Moderate'})
            </span>
          </div>
        </div>
      </button>

      {/* Primary Action Card 1: Scan a product (Teal #0B6B6E) */}
      <div className="mt-4 space-y-3">
        <button
          type="button"
          onClick={() => onNavigate('barcode')}
          className={`ag-focus-ring ag-card flex min-h-[144px] w-full flex-col justify-between rounded-[24px] bg-[var(--ag-teal)] p-5 text-start text-white shadow-md transition hover:brightness-105 ${
            isSimplifiedMode ? 'ag-adaptive-highlight' : ''
          }`}
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--ag-gold)] text-[var(--ag-ink)]">
            <ScanBarcode className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-[22px] font-bold leading-snug text-white">
              {t.scanProductTitle}
            </h2>
            <p className="mt-0.5 text-[16px] text-white">
              {t.scanProductDesc}
            </p>
          </div>
        </button>

        {/* Primary Action Card 2: Scan a menu or dish (Ink #062F32) */}
        <button
          type="button"
          onClick={() => onNavigate('menu')}
          className="ag-focus-ring ag-dark-surface ag-card flex min-h-[144px] w-full flex-col justify-between rounded-[24px] bg-[var(--ag-ink)] p-5 text-start text-white shadow-md transition hover:opacity-95"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--ag-gold)] text-[var(--ag-ink)]">
            <UtensilsCrossed className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-[22px] font-bold leading-snug text-white">{t.scanMenuTitle}</h2>
            <p className="mt-0.5 text-[16px] text-[var(--ag-border-light)]">{t.scanMenuDesc}</p>
          </div>
        </button>

        {/* Secondary Action Card: AI Medical Advisor */}
        <button
          type="button"
          onClick={() => onNavigate('advisor')}
          className="ag-focus-ring ag-card flex min-h-[88px] w-full items-center gap-4 rounded-[24px] border border-[var(--ag-secondary-text)] bg-[var(--ag-white)] p-4 text-start shadow-sm transition hover:bg-white/80"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#FDECEC] text-[var(--ag-danger)]">
            <HeartPulse className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-[18px] font-semibold text-[var(--ag-ink)]">
              {t.advisorCardTitle}
            </h2>
            <p className="text-[14px] text-[var(--ag-secondary-text)]">{t.advisorCardDesc}</p>
          </div>
        </button>
      </div>
    </div>
  );
}
