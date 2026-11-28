import React, { useEffect, useState } from 'react';
import { Database, Edit3, Eye, Globe, Lock, LogOut, ShieldCheck } from 'lucide-react';
import { BottomSheet } from '../components/BottomSheet';
import { AllergyTilesEditor } from '../components/AllergyTilesEditor';
import { dataService } from '../services/dataService';

export function ProfileScreen({
  profile,
  onSaveProfile,
  onSignOut,
  onSignInPrompt,
  highContrast,
  onToggleContrast,
  lang,
  onToggleLang,
  isSimplifiedMode,
  onReportError,
  t,
}) {
  const [editOpen, setEditOpen] = useState(false);
  const [draftAllergens, setDraftAllergens] = useState(profile?.allergens || []);
  const [draftSeverity, setDraftSeverity] = useState(profile?.severity || 'Moderate');
  const [syncState, setSyncState] = useState(() => dataService.getSyncState());

  useEffect(() => {
    return dataService.subscribeSyncState(setSyncState);
  }, []);

  if (profile?.isGuest) {
    return (
      <div className="ag-mist-surface flex min-h-[760px] flex-col items-center justify-center px-6 pb-28 text-center text-[var(--ag-ink)]">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--ag-ink)] text-[var(--ag-gold)]">
          <Lock className="h-8 w-8" />
        </div>
        <h1 className="text-[26px] font-bold">{t.guestLockedTitle}</h1>
        <p className="mt-2 max-w-[290px] text-[16px] text-[var(--ag-secondary-text)]">
          {t.guestProfileDesc}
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

  const openEditSheet = () => {
    setDraftAllergens(profile?.allergens || []);
    setDraftSeverity(profile?.severity || 'Moderate');
    setEditOpen(true);
  };

  const handleSaveEdit = () => {
    if (draftAllergens.length === 0) {
      onReportError(
        'profile',
        'Attempted to remove all allergens during edit',
        t.selectOneError,
        t.selectOneError
      );
      return;
    }
    onSaveProfile({
      ...profile,
      allergens: draftAllergens,
      severity: draftSeverity,
    });
    setEditOpen(false);
  };

  return (
    <div className="ag-mist-surface flex flex-col px-6 pb-28 pt-6 text-[var(--ag-ink)]">
      <h1 className="text-[30px] font-bold leading-tight">{t.profileTitle}</h1>

      {/* Profile Identity Card */}
      <div className="ag-card mt-4 rounded-[24px] border border-[var(--ag-secondary-text)] bg-[var(--ag-white)] p-5 shadow-sm">
        <div className="flex items-center gap-3.5">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[var(--ag-teal)] text-white">
            <ShieldCheck className="h-7 w-7" />
          </div>
          <div>
            <h2 className="text-[20px] font-bold text-[var(--ag-ink)]">
              {lang === 'ar' ? profile?.nameAr || profile?.name : profile?.name}
            </h2>
            <p className="text-[14px] text-[var(--ag-secondary-text)]">{profile?.email}</p>
          </div>
        </div>

        <div className="mt-4 border-t border-[var(--ag-border-light)] pt-4">
          <p className="text-[14px] font-semibold text-[var(--ag-secondary-text)]">
            {t.guardingLabel} ({profile?.severity})
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {(profile?.allergens || []).map((a) => (
              <span
                key={a}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ag-ink)] px-3.5 py-1.5 text-[14px] font-medium text-white"
              >
                <span className="h-2 w-2 rounded-full bg-[var(--ag-gold)]" />
                {a}
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={openEditSheet}
          className={`ag-focus-ring ag-dark-surface mt-5 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[var(--ag-ink)] text-[16px] font-semibold text-white ${
            isSimplifiedMode ? 'ag-adaptive-highlight' : ''
          }`}
        >
          <Edit3 className="h-5 w-5 text-[var(--ag-gold)]" />
          <span>{t.makeChanges}</span>
        </button>
      </div>

      {/* Accessibility & Language Preferences */}
      <div className="ag-card mt-4 space-y-3 rounded-[24px] border border-[var(--ag-secondary-text)] bg-[var(--ag-white)] p-5 shadow-sm">
        <h2 className="text-[18px] font-semibold">{t.accessibilitySection}</h2>

        <button
          type="button"
          onClick={onToggleContrast}
          aria-pressed={highContrast}
          className="ag-focus-ring flex min-h-[52px] w-full items-center justify-between rounded-full border border-[var(--ag-secondary-text)] px-4 text-[16px] font-medium"
        >
          <span className="flex items-center gap-2">
            <Eye className="h-5 w-5 text-[var(--ag-teal)]" />
            <span>{t.highContrastLabel}</span>
          </span>
          <span
            className={`rounded-full px-3 py-1 text-[14px] font-bold ${
              highContrast
                ? 'bg-[var(--ag-ink)] text-[var(--ag-gold)]'
                : 'bg-[var(--ag-mist)] text-[var(--ag-ink)]'
            }`}
          >
            {highContrast ? 'ON' : 'OFF'}
          </span>
        </button>

        <button
          type="button"
          onClick={onToggleLang}
          className="ag-focus-ring flex min-h-[52px] w-full items-center justify-between rounded-full border border-[var(--ag-secondary-text)] px-4 text-[16px] font-medium"
        >
          <span className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-[var(--ag-teal)]" />
            <span>{t.languageLabel}</span>
          </span>
          <span className="rounded-full bg-[var(--ag-mist)] px-3 py-1 text-[14px] font-bold text-[var(--ag-ink)]">
            {lang === 'en' ? 'English → العربية' : 'العربية → English'}
          </span>
        </button>

        <div className="flex min-h-[52px] w-full items-center justify-between rounded-full border border-[var(--ag-secondary-text)] px-4 text-[14px]">
          <span className="flex items-center gap-2 font-medium text-[var(--ag-ink)]">
            <Database className="h-5 w-5 text-[var(--ag-teal)]" />
            <span>{lang === 'ar' ? 'المزامنة السحابية' : 'Cloud Sync'}</span>
          </span>
          <span
            className={`rounded-full px-3 py-1 font-bold ${
              syncState.cloudConfigured && syncState.status !== 'error'
                ? 'bg-[var(--ag-safe)] text-white'
                : 'bg-[var(--ag-mist)] text-[var(--ag-ink)]'
            }`}
          >
            {syncState.cloudConfigured
              ? syncState.status === 'error'
                ? 'Error'
                : 'Supabase Active'
              : 'Local Mode'}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onSignOut}
        className="ag-focus-ring mt-4 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full border border-[var(--ag-danger)] bg-white px-5 text-[16px] font-semibold text-[var(--ag-danger)] hover:bg-red-50"
      >
        <LogOut className="h-5 w-5" />
        <span>{t.signOut}</span>
      </button>

      {/* Edit Allergies Sheet */}
      <BottomSheet isOpen={editOpen} onClose={() => setEditOpen(false)} title={t.makeChanges}>
        <AllergyTilesEditor
          selectedAllergens={draftAllergens}
          onChangeAllergens={setDraftAllergens}
          severity={draftSeverity}
          onChangeSeverity={setDraftSeverity}
          isSimplifiedMode={false}
          onReportError={onReportError}
          lang={lang}
          t={t}
        />
        <button
          type="button"
          onClick={handleSaveEdit}
          className="ag-focus-ring ag-dark-surface mt-6 flex min-h-[52px] w-full items-center justify-center rounded-full bg-[var(--ag-ink)] text-[16px] font-semibold text-white"
        >
          {t.saveChanges}
        </button>
      </BottomSheet>
    </div>
  );
}
