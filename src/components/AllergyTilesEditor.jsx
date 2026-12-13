import React, { useState } from 'react';
import { CORE_ALLERGENS, OTHER_ALLERGEN_SUGGESTIONS } from '../data/mockDatabase';

export function AllergyTilesEditor({
  selectedAllergens,
  onChangeAllergens,
  severity,
  onChangeSeverity,
  isSimplifiedMode,
  onReportError,
  lang,
  t,
}) {
  const [otherText, setOtherText] = useState('');

  const toggleAllergen = (id) => {
    if (selectedAllergens.includes(id)) {
      onChangeAllergens(selectedAllergens.filter((item) => item !== id));
    } else {
      onChangeAllergens([...selectedAllergens, id]);
    }
  };

  const addCustomAllergen = (value) => {
    const clean = value.trim();
    if (!clean) {
      onReportError?.(
        'setup',
        'Attempted to add an empty custom allergen',
        t.emptyOtherError,
        t.emptyOtherError
      );
      return;
    }
    const exists = selectedAllergens.some((a) => a.toLowerCase() === clean.toLowerCase());
    if (!exists) {
      onChangeAllergens([...selectedAllergens, clean]);
    }
    setOtherText('');
  };

  const customAllergens = selectedAllergens.filter(
    (a) => !CORE_ALLERGENS.some((core) => core.id === a)
  );

  const severities = [
    { id: 'Mild', label: t.mild },
    { id: 'Moderate', label: t.moderate },
    { id: 'Severe', label: t.severe },
  ];

  return (
    <div className="space-y-5">
      {/* Core Allergy Tiles */}
      <div>
        <p className="mb-2.5 text-[16px] font-semibold text-[var(--ag-ink)]">
          {t.selectAllergens}
        </p>
        <div className="flex flex-wrap gap-2.5">
          {CORE_ALLERGENS.map((item) => {
            const isSelected = selectedAllergens.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleAllergen(item.id)}
                aria-pressed={isSelected}
                className={`ag-focus-ring ag-card flex min-h-[48px] items-center gap-2 rounded-full border px-4 py-2 text-[16px] font-medium transition ${
                  isSelected
                    ? 'border-[var(--ag-ink)] bg-[var(--ag-ink)] text-white ag-dark-surface'
                    : 'border-[var(--ag-secondary-text)] bg-[var(--ag-white)] text-[var(--ag-ink)] hover:bg-[var(--ag-mist)]'
                }`}
              >
                {isSelected && (
                  <span
                    className="h-2.5 w-2.5 rounded-full bg-[var(--ag-gold)]"
                    aria-hidden="true"
                  />
                )}
                <span>{lang === 'ar' ? item.ar : item.en}</span>
              </button>
            );
          })}

          {customAllergens.map((custom) => (
            <button
              key={custom}
              type="button"
              onClick={() => toggleAllergen(custom)}
              aria-pressed="true"
              className="ag-focus-ring ag-card flex min-h-[48px] items-center gap-2 rounded-full border border-[var(--ag-ink)] bg-[var(--ag-ink)] px-4 py-2 text-[16px] font-medium text-white ag-dark-surface"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--ag-gold)]" aria-hidden="true" />
              <span>{custom}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Optional "Other" input — hidden under Contextual Simplification (Hick's Law) when user hesitates */}
      {!isSimplifiedMode && (
        <div>
          <label
            htmlFor="other-allergen-input"
            className="mb-2 block text-[14px] font-medium text-[var(--ag-secondary-text)]"
          >
            {t.otherAllergenLabel}
          </label>
          <div className="flex gap-2">
            <input
              id="other-allergen-input"
              type="text"
              value={otherText}
              onChange={(e) => setOtherText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addCustomAllergen(otherText);
                }
              }}
              placeholder={t.otherPlaceholder}
              className="ag-focus-ring h-[60px] flex-1 rounded-[20px] border border-[var(--ag-secondary-text)] bg-[var(--ag-white)] px-4 text-[16px] text-[var(--ag-ink)] placeholder:text-[var(--ag-secondary-text)]"
            />
            <button
              type="button"
              onClick={() => addCustomAllergen(otherText)}
              className="ag-focus-ring min-h-[60px] min-w-[76px] rounded-[20px] border border-[var(--ag-secondary-text)] bg-[var(--ag-white)] px-4 text-[16px] font-semibold text-[var(--ag-ink)] hover:bg-[var(--ag-mist)]"
            >
              {t.add}
            </button>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {OTHER_ALLERGEN_SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => addCustomAllergen(s)}
                className="ag-focus-ring min-h-[48px] rounded-full border border-[var(--ag-secondary-text)] bg-[var(--ag-mist)] px-3.5 text-[14px] font-medium text-[var(--ag-ink)] hover:bg-white"
              >
                + {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Severity Selector (Component Set: 52px high segments, 14px Medium minimum) */}
      <div>
        <p className="mb-2.5 text-[16px] font-semibold text-[var(--ag-ink)]">{t.severityLabel}</p>
        <div
          role="radiogroup"
          aria-label={t.severityLabel}
          className="grid grid-cols-3 gap-1.5 rounded-full border-2 border-[var(--ag-secondary-text)] bg-[var(--ag-white)] p-1.5 shadow-sm"
        >
          {severities.map((seg) => {
            const active = severity === seg.id;
            return (
              <button
                key={seg.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onChangeSeverity(seg.id)}
                className={`ag-focus-ring min-h-[52px] rounded-full px-2 text-[14px] transition ${
                  active
                    ? 'border-2 border-[var(--ag-gold)] bg-[var(--ag-ink)] font-bold text-white shadow-md ag-dark-surface'
                    : 'font-medium text-[var(--ag-ink)] hover:bg-[var(--ag-mist)]'
                }`}
              >
                {seg.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
