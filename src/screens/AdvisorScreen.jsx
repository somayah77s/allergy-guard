import React, { useState } from 'react';
import { PhoneCall, ShieldAlert } from 'lucide-react';
import { ADVISOR_SYMPTOMS } from '../data/mockDatabase';
import { BottomSheet } from '../components/BottomSheet';

export function AdvisorScreen({ isSimplifiedMode, lang, t }) {
  const [activeSymptom, setActiveSymptom] = useState(null);

  return (
    <div className="ag-mist-surface flex flex-col px-6 pb-28 pt-6 text-[var(--ag-ink)]">
      <h1 className="text-[30px] font-bold leading-tight">{t.advisorTitle}</h1>
      <p className="mt-1.5 text-[16px] text-[var(--ag-secondary-text)]">{t.advisorSubtitle}</p>

      <div className="mt-5 space-y-3">
        {ADVISOR_SYMPTOMS.map((symp) => {
          const highlightEmergency = isSimplifiedMode && symp.isEmergency;
          return (
            <button
              key={symp.id}
              type="button"
              onClick={() => setActiveSymptom(symp)}
              className={`ag-focus-ring ag-card flex min-h-[76px] w-full items-center gap-3.5 rounded-[24px] bg-[var(--ag-white)] p-4 text-start shadow-sm transition ${
                symp.isEmergency
                  ? 'border-2 border-[var(--ag-danger)] hover:bg-[#FFF5F5]'
                  : 'border border-[var(--ag-secondary-text)] hover:border-[var(--ag-ink)]'
              } ${highlightEmergency ? 'ag-adaptive-highlight' : ''}`}
            >
              <span
                className="h-4 w-4 shrink-0 rounded-full"
                style={{ backgroundColor: symp.dotColor }}
                aria-hidden="true"
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-[16px] font-semibold text-[var(--ag-ink)]">
                    {lang === 'ar' ? symp.titleAr : symp.title}
                  </h2>
                  {symp.isEmergency && (
                    <span className="rounded-full bg-[var(--ag-danger)] px-2.5 py-0.5 text-[14px] font-bold text-white">
                      {t.emergencyBadge}
                    </span>
                  )}
                </div>
                <span className="text-[14px] font-medium text-[var(--ag-secondary-text)]">
                  {lang === 'ar' ? symp.severityAr : symp.severity}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Direct Quick Emergency Shortcut Card */}
      <a
        href="tel:997"
        className="ag-focus-ring mt-5 flex min-h-[56px] w-full items-center justify-center gap-2 rounded-full bg-[var(--ag-danger)] px-6 text-[16px] font-bold text-white shadow-md hover:brightness-105"
      >
        <PhoneCall className="h-5 w-5" />
        <span>{t.callEmergency}</span>
      </a>

      {/* Symptom Bottom Sheet */}
      <BottomSheet
        isOpen={Boolean(activeSymptom)}
        onClose={() => setActiveSymptom(null)}
        title={
          activeSymptom
            ? lang === 'ar'
              ? activeSymptom.titleAr
              : activeSymptom.title
            : ''
        }
      >
        {activeSymptom && (
          <div className="space-y-4">
            <span
              className={`inline-block rounded-full px-3.5 py-1 text-[14px] font-bold text-white ${
                activeSymptom.isEmergency ? 'bg-[var(--ag-danger)]' : 'bg-[var(--ag-caution)]'
              }`}
            >
              {lang === 'ar' ? activeSymptom.severityAr : activeSymptom.severity}
            </span>

            <ol className="space-y-3">
              {(lang === 'ar' ? activeSymptom.stepsAr : activeSymptom.steps).map((step, i) => (
                <li
                  key={step}
                  className="flex items-start gap-3 rounded-[18px] bg-[var(--ag-mist)] p-3.5 text-[16px] text-[var(--ag-ink)]"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--ag-ink)] text-[14px] font-bold text-white">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            {/* Phase 2 Accessibility Issue 2 Fix: Disclaimer strictly >= 14px */}
            <div className="flex items-start gap-2 rounded-[16px] border border-[var(--ag-secondary-text)] bg-white p-3 text-[14px] text-[var(--ag-secondary-text)]">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[var(--ag-caution)]" />
              <p>{t.advisorDisclaimer}</p>
            </div>

            {activeSymptom.isEmergency && (
              <a
                href="tel:997"
                className="ag-focus-ring flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[var(--ag-danger)] px-6 text-[16px] font-bold text-white shadow-md"
              >
                <PhoneCall className="h-5 w-5" />
                <span>{t.callEmergency}</span>
              </a>
            )}
          </div>
        )}
      </BottomSheet>
    </div>
  );
}
