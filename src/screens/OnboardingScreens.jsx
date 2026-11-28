import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Globe, ShieldCheck, UserCheck, UserPlus, Sparkles } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';

export function SplashScreen({ onDone, t }) {
  useEffect(() => {
    const timer = setTimeout(onDone, 1100);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <div className="ag-dark-surface flex min-h-[780px] flex-col items-center justify-center bg-[var(--ag-ink)] px-6 text-center text-white">
      <div className="mb-5 animate-bounce">
        <BrandLogo size={88} />
      </div>
      <h1 className="text-[34px] font-bold tracking-tight text-white">{t.appName}</h1>
      <p className="mt-2 text-[16px] text-[var(--ag-border-light)]">{t.splashLoading}</p>
      <div className="mt-6 h-1.5 w-40 overflow-hidden rounded-full bg-white/15">
        <div className="h-full w-full origin-left animate-pulse rounded-full bg-[var(--ag-gold)]" />
      </div>
      <button
        type="button"
        onClick={onDone}
        className="ag-focus-ring mt-8 min-h-[48px] rounded-full border border-white/30 px-5 text-[14px] font-medium text-white/90 hover:bg-white/10"
      >
        {t.getStarted}
      </button>
    </div>
  );
}

export function GetStartedScreen({ onGetStarted, lang, onToggleLang, isSimplifiedMode, t }) {
  return (
    <div className="ag-dark-surface flex min-h-[780px] flex-col justify-between bg-[var(--ag-ink)] px-6 py-8 text-white">
      {/* Top Language Toggle */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={onToggleLang}
          aria-label="Switch language between English and Arabic"
          className="ag-focus-ring flex min-h-[48px] items-center gap-2 rounded-full border border-white/40 px-4 text-[14px] font-semibold text-white hover:bg-white/10"
        >
          <Globe className="h-4 w-4 text-[var(--ag-gold)]" aria-hidden="true" />
          <span>{lang === 'en' ? 'العربية' : 'English'}</span>
        </button>
      </div>

      {/* Center Brand Hero */}
      <div className="my-auto flex flex-col items-center text-center">
        <div className="mb-6 rounded-[28px] bg-[#0B6B6E]/30 p-5 ring-2 ring-[#C9A24B]/50">
          <BrandLogo size={84} />
        </div>
        <h1 className="text-[36px] font-bold leading-tight text-white">{t.appName}</h1>
        <p className="mt-3 text-[20px] font-medium text-[var(--ag-gold)]">{t.tagline}</p>
        <p className="mt-3 max-w-[290px] text-[16px] leading-relaxed text-[var(--ag-border-light)]">
          {lang === 'en'
            ? 'Instant barcode and restaurant menu checks tailored to your food allergies.'
            : 'فحص فوري للباركود وقوائم المطاعم مخصص تماماً لحساسيتك الغذائية.'}
        </p>
      </div>

      {/* Primary Accent CTA */}
      <div className="space-y-3">
        <button
          type="button"
          onClick={onGetStarted}
          className={`ag-focus-ring ag-accent-btn flex min-h-[52px] w-full items-center justify-center rounded-full bg-[var(--ag-gold)] px-6 text-[16px] font-bold text-[var(--ag-ink)] shadow-lg transition hover:brightness-105 ${
            isSimplifiedMode ? 'ag-adaptive-highlight' : ''
          }`}
        >
          {t.getStarted}
        </button>
      </div>
    </div>
  );
}

export function SignInScreen({
  onBack,
  onSelectPersona,
  onCreateCustom,
  onSkipGuest,
  isSimplifiedMode,
  lang,
  t,
}) {
  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;

  return (
    <div className="ag-mist-surface flex min-h-[780px] flex-col bg-[var(--ag-mist)] px-6 py-6 text-[var(--ag-ink)]">
      {/* Header Back */}
      <div className="mb-4 flex items-center">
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

      <h1 className="text-[30px] font-bold leading-tight text-[var(--ag-ink)]">{t.signInTitle}</h1>
      <p className="mt-2 text-[16px] text-[var(--ag-secondary-text)]">{t.signInSubtitle}</p>

      <div className="mt-6 space-y-3">
        {/* Preset Primary Persona: Omar */}
        <button
          type="button"
          onClick={() => onSelectPersona('omar')}
          className={`ag-focus-ring ag-card flex min-h-[68px] w-full items-center gap-3.5 rounded-[24px] border border-[var(--ag-secondary-text)] bg-[var(--ag-white)] px-4 py-3 text-start shadow-sm transition hover:border-[var(--ag-ink)] ${
            isSimplifiedMode ? 'ag-adaptive-highlight' : ''
          }`}
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--ag-teal)] text-white">
            <UserCheck className="h-6 w-6" />
          </div>
          <div className="flex-1">
            <span className="block text-[16px] font-semibold text-[var(--ag-ink)]">
              {t.continueAsOmar}
            </span>
            <span className="block text-[14px] text-[var(--ag-secondary-text)]">{t.omarMeta}</span>
          </div>
        </button>

        {/* Preset Secondary Persona: Sarah (hidden in simplified mode on hesitation to follow Hick's Law) */}
        {!isSimplifiedMode && (
          <button
            type="button"
            onClick={() => onSelectPersona('sarah')}
            className="ag-focus-ring ag-card flex min-h-[68px] w-full items-center gap-3.5 rounded-[24px] border border-[var(--ag-secondary-text)] bg-[var(--ag-white)] px-4 py-3 text-start shadow-sm transition hover:border-[var(--ag-ink)]"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--ag-ink)] text-[var(--ag-gold)]">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <span className="block text-[16px] font-semibold text-[var(--ag-ink)]">
                {t.continueAsSarah}
              </span>
              <span className="block text-[14px] text-[var(--ag-secondary-text)]">
                {t.sarahMeta}
              </span>
            </div>
          </button>
        )}

        {/* Create Custom Profile */}
        <button
          type="button"
          onClick={onCreateCustom}
          className="ag-focus-ring ag-dark-surface flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[var(--ag-ink)] px-5 text-[16px] font-semibold text-white shadow-sm hover:opacity-95"
        >
          <UserPlus className="h-5 w-5 text-[var(--ag-gold)]" />
          <span>{t.createProfile}</span>
        </button>
      </div>

      {/* Skip as Guest */}
      <div className="mt-auto pt-6">
        <button
          type="button"
          onClick={onSkipGuest}
          className="ag-focus-ring flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full border border-[var(--ag-secondary-text)] bg-white px-5 text-[16px] font-semibold text-[var(--ag-ink)] hover:bg-black/5"
        >
          <Sparkles className="h-4 w-4 text-[var(--ag-teal)]" />
          <span>{t.skipAsGuest}</span>
        </button>
      </div>
    </div>
  );
}
