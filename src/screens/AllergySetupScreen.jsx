import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AllergyTilesEditor } from '../components/AllergyTilesEditor';

export function AllergySetupScreen({
  initialProfile,
  onSaveProfile,
  onBack,
  isSimplifiedMode,
  onReportError,
  lang,
  t,
}) {
  const [selectedAllergens, setSelectedAllergens] = useState(
    initialProfile?.allergens?.length ? initialProfile.allergens : ['Nuts']
  );
  const [severity, setSeverity] = useState(initialProfile?.severity || 'Severe');
  const [validationMsg, setValidationMsg] = useState('');

  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;

  const handleSave = () => {
    if (selectedAllergens.length === 0) {
      setValidationMsg(t.selectOneError);
      onReportError(
        'setup',
        'Attempted to save profile with 0 allergens selected',
        t.selectOneError,
        t.selectOneError
      );
      return;
    }
    setValidationMsg('');
    onSaveProfile({
      id: initialProfile?.id || 'custom',
      name: initialProfile?.name || (lang === 'ar' ? 'ملفي الشخصي' : 'My Profile'),
      nameAr: initialProfile?.nameAr || 'ملفي الشخصي',
      email: initialProfile?.email || 'user@allergyguard.app',
      isGuest: Boolean(initialProfile?.isGuest),
      allergens: selectedAllergens,
      severity,
    });
  };

  return (
    <div className="ag-mist-surface flex min-h-[780px] flex-col bg-[var(--ag-mist)] px-6 py-6 text-[var(--ag-ink)]">
      <div className="mb-3 flex items-center">
        <button
          type="button"
          onClick={onBack}
          aria-label={t.back}
          className="ag-focus-ring flex min-h-[48px] min-w-[48px] items-center gap-1.5 rounded-full px-2 text-[16px] font-medium text-[var(--ag-ink)] hover:bg-black/5"
        >
          <BackIcon className="h-5 w-5" />
          <span>{t.back}</span>
        </button>
      </div>

      <h1 className="text-[30px] font-bold leading-tight text-[var(--ag-ink)]">{t.setupTitle}</h1>
      <p className="mt-1.5 text-[16px] text-[var(--ag-secondary-text)]">{t.setupSubtitle}</p>

      <div className="mt-5 flex-1">
        <AllergyTilesEditor
          selectedAllergens={selectedAllergens}
          onChangeAllergens={(next) => {
            setSelectedAllergens(next);
            if (next.length > 0) setValidationMsg('');
          }}
          severity={severity}
          onChangeSeverity={setSeverity}
          isSimplifiedMode={isSimplifiedMode}
          onReportError={onReportError}
          lang={lang}
          t={t}
        />

        {validationMsg && (
          <p role="alert" className="mt-3 text-[14px] font-semibold text-[var(--ag-danger)]">
            {validationMsg}
          </p>
        )}
      </div>

      <div className="pt-6">
        <button
          type="button"
          onClick={handleSave}
          className={`ag-focus-ring ag-dark-surface flex min-h-[52px] w-full items-center justify-center rounded-full bg-[var(--ag-ink)] px-6 text-[16px] font-semibold text-white shadow-md transition hover:opacity-95 ${
            isSimplifiedMode ? 'ag-adaptive-highlight' : ''
          }`}
        >
          {t.saveAndContinue}
        </button>
      </div>
    </div>
  );
}
