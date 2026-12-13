import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Globe,
  Eye,
  EyeOff,
  Loader2,
  UserPlus,
  Sparkles,
  CheckCircle2,
  Mail,
  Lock,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { BottomSheet } from '../components/BottomSheet';
import { authService } from '../services/authService';
import { PRESET_PERSONAS } from '../data/mockDatabase';

function GoogleLogoIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3.01h3.88c2.27-2.09 3.54-5.17 3.54-8.88Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.96-1.07 7.95-2.9l-3.88-3.01c-1.07.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.26v3.11A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.37-2.28V6.61H1.26A12 12 0 0 0 0 12c0 1.94.46 3.77 1.26 5.39l4.01-3.11Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.23 0 12 0A12 12 0 0 0 1.26 6.61l4.01 3.11C6.22 6.87 8.87 4.76 12 4.76Z"
      />
    </svg>
  );
}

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
  onAuthSuccess,
  onSkipGuest,
  onReportError,
  isSimplifiedMode,
  lang,
  t,
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  // Modal states (matching Figma S2a Google Chooser & S2b Create Account)
  const [googleChooserOpen, setGoogleChooserOpen] = useState(false);
  const [googleOauthMsg, setGoogleOauthMsg] = useState('');
  const [googleOauthLoading, setGoogleOauthLoading] = useState(false);

  const [createOpen, setCreateOpen] = useState(false);
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupLoading, setSignupLoading] = useState(false);
  const [signupError, setSignupError] = useState('');
  const [signupVerifiedNotice, setSignupVerifiedNotice] = useState(false);

  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;
  const isValidEmail = (val) => /\S+@\S+\.\S+/.test(val.trim());

  const handleSignInSubmit = async (e) => {
    e.preventDefault();
    if (!isValidEmail(email) || password.length < 6) {
      setAuthError(t.invalidAuthInputError);
      onReportError?.(
        'signin',
        'Invalid email or password format on Sign In',
        t.invalidAuthInputError,
        t.invalidAuthInputError
      );
      return;
    }

    setAuthError('');
    setAuthLoading(true);
    const { user, error } = await authService.signInWithEmail(email, password);
    setAuthLoading(false);

    if (error || !user) {
      const msg = error || 'Authentication failed';
      setAuthError(msg);
      onReportError?.('signin', `Supabase Sign-In error: ${msg}`, msg, msg);
      return;
    }

    await onAuthSuccess(user, { isNewSignup: false });
  };

  const handleCreateAccountSubmit = async (e) => {
    e.preventDefault();
    if (!signupName.trim()) {
      setSignupError(t.invalidNameError);
      onReportError?.(
        'signin',
        'Empty full name on Create Account',
        t.invalidNameError,
        t.invalidNameError
      );
      return;
    }
    if (!isValidEmail(signupEmail) || signupPassword.length < 6) {
      setSignupError(t.invalidAuthInputError);
      onReportError?.(
        'signin',
        'Invalid signup email or short password',
        t.invalidAuthInputError,
        t.invalidAuthInputError
      );
      return;
    }

    setSignupError('');
    setSignupVerifiedNotice(false);
    setSignupLoading(true);

    const { user, session, error } = await authService.signUpWithEmail({
      fullName: signupName,
      email: signupEmail,
      password: signupPassword,
    });
    setSignupLoading(false);

    if (error || !user) {
      const msg = error || 'Could not register user';
      setSignupError(msg);
      onReportError?.('signin', `Supabase Sign-Up error: ${msg}`, msg, msg);
      return;
    }

    if (session) {
      setCreateOpen(false);
      await onAuthSuccess(user, { isNewSignup: true, fullName: signupName.trim() });
    } else {
      // Email confirmation enabled on Supabase: save initial user_profiles row & notify user
      await onAuthSuccess(user, {
        isNewSignup: true,
        fullName: signupName.trim(),
        stayOnSignIn: true,
      });
      setSignupVerifiedNotice(true);
    }
  };

  const handleGoogleOAuth = async () => {
    setGoogleOauthMsg('');
    setGoogleOauthLoading(true);
    const { error } = await authService.signInWithGoogleOAuth();
    setGoogleOauthLoading(false);
    if (error) {
      setGoogleOauthMsg(t.googleOauthNotice);
    }
  };

  const omar = PRESET_PERSONAS.omar;
  const sarah = PRESET_PERSONAS.sarah;

  return (
    <div className="ag-mist-surface flex min-h-[780px] flex-col bg-[var(--ag-mist)] px-6 py-6 text-[var(--ag-ink)]">
      {/* Header Back */}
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

      <h1 className="text-[30px] font-bold leading-tight text-[var(--ag-ink)]">{t.signInTitle}</h1>
      <p className="mt-1.5 text-[16px] text-[var(--ag-secondary-text)]">{t.signInSubtitle}</p>

      {/* Figma S2 Main Authentication Form (Saved accounts intentionally hidden here) */}
      <form onSubmit={handleSignInSubmit} className="mt-5 space-y-3.5" noValidate>
        <div>
          <label
            htmlFor="signin-email"
            className="mb-1.5 block text-[14px] font-semibold text-[var(--ag-ink)]"
          >
            {t.emailLabel}
          </label>
          <div className="relative">
            <Mail
              className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--ag-secondary-text)]"
              aria-hidden="true"
            />
            <input
              id="signin-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (authError) setAuthError('');
              }}
              placeholder={t.emailPlaceholder}
              className="ag-focus-ring h-[60px] w-full rounded-[20px] border-2 border-[var(--ag-secondary-text)] bg-[var(--ag-white)] pe-4 ps-11 text-[16px] text-[var(--ag-ink)] placeholder:text-[var(--ag-secondary-text)]"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="signin-password"
            className="mb-1.5 block text-[14px] font-semibold text-[var(--ag-ink)]"
          >
            {t.passwordLabel}
          </label>
          <div className="relative">
            <Lock
              className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--ag-secondary-text)]"
              aria-hidden="true"
            />
            <input
              id="signin-password"
              type={showPass ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (authError) setAuthError('');
              }}
              placeholder={t.passwordPlaceholder}
              className="ag-focus-ring h-[60px] w-full rounded-[20px] border-2 border-[var(--ag-secondary-text)] bg-[var(--ag-white)] pe-14 ps-11 text-[16px] text-[var(--ag-ink)] placeholder:text-[var(--ag-secondary-text)]"
            />
            <button
              type="button"
              onClick={() => setShowPass((v) => !v)}
              aria-label={showPass ? t.hidePassword : t.showPassword}
              className="ag-focus-ring absolute end-1.5 top-1/2 flex min-h-[48px] min-w-[48px] -translate-y-1/2 items-center justify-center rounded-full text-[var(--ag-secondary-text)] hover:bg-black/5"
            >
              {showPass ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {authError && (
          <p role="alert" className="text-[14px] font-semibold text-[var(--ag-danger)]">
            {authError}
          </p>
        )}

        <button
          type="submit"
          disabled={authLoading}
          className={`ag-focus-ring ag-dark-surface flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[var(--ag-ink)] px-6 text-[16px] font-semibold text-white shadow-sm transition hover:opacity-95 disabled:opacity-70 ${
            isSimplifiedMode ? 'ag-adaptive-highlight' : ''
          }`}
        >
          {authLoading && <Loader2 className="h-5 w-5 animate-spin" />}
          <span>{authLoading ? t.signingIn : t.signInButton}</span>
        </button>
      </form>

      {/* "or" Divider */}
      <div className="my-5 flex items-center gap-3" aria-hidden="true">
        <span className="h-[1px] flex-1 bg-[var(--ag-border-light)]" />
        <span className="text-[14px] font-medium text-[var(--ag-secondary-text)]">
          {t.orDivider}
        </span>
        <span className="h-[1px] flex-1 bg-[var(--ag-border-light)]" />
      </div>

      {/* Continue with Google & Create New Account */}
      <div className="space-y-3">
        <button
          type="button"
          onClick={() => {
            setGoogleOauthMsg('');
            setGoogleChooserOpen(true);
          }}
          className="ag-focus-ring ag-card flex min-h-[52px] w-full items-center justify-center gap-3 rounded-full border-2 border-[var(--ag-secondary-text)] bg-[var(--ag-white)] px-5 text-[16px] font-semibold text-[var(--ag-ink)] shadow-sm transition hover:bg-white/80"
        >
          <GoogleLogoIcon />
          <span>{t.continueWithGoogle}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setSignupError('');
            setSignupVerifiedNotice(false);
            setCreateOpen(true);
          }}
          className="ag-focus-ring flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full border-2 border-[var(--ag-ink)] bg-transparent px-5 text-[16px] font-semibold text-[var(--ag-ink)] transition hover:bg-black/5"
        >
          <UserPlus className="h-5 w-5 text-[var(--ag-teal)]" />
          <span>{t.createNewAccount}</span>
        </button>
      </div>

      {/* Skip & Continue as Guest */}
      <div className="mt-auto pt-4">
        <button
          type="button"
          onClick={onSkipGuest}
          className="ag-focus-ring flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full px-5 text-[16px] font-semibold text-[var(--ag-teal)] underline-offset-4 hover:underline"
        >
          <Sparkles className="h-4 w-4" />
          <span>{t.skipAsGuest}</span>
        </button>
        <p className="mt-1 px-2 text-center text-[14px] leading-snug text-[var(--ag-secondary-text)]">
          {t.guestHintNote}
        </p>
      </div>

      {/* S2a: Google Account Chooser Bottom Sheet (Saved accounts shown ONLY here) */}
      <BottomSheet
        isOpen={googleChooserOpen}
        onClose={() => setGoogleChooserOpen(false)}
        title={t.googleChooserTitle}
      >
        <div className="mb-4 flex items-center gap-2.5 text-[14px] text-[var(--ag-secondary-text)]">
          <GoogleLogoIcon />
          <span>{t.googleChooserSubtitle}</span>
        </div>

        <div className="space-y-2.5">
          {/* Saved Account 1: Omar Al-Ghamdi */}
          <button
            type="button"
            onClick={() => {
              setGoogleChooserOpen(false);
              onSelectPersona('omar');
            }}
            className="ag-focus-ring ag-card flex min-h-[68px] w-full items-center gap-3.5 rounded-[20px] border border-[var(--ag-secondary-text)] bg-[var(--ag-white)] px-4 py-3 text-start transition hover:bg-[var(--ag-mist)]"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--ag-teal)] text-[18px] font-bold text-white">
              O
            </div>
            <div className="min-w-0 flex-1">
              <span className="block truncate text-[16px] font-semibold text-[var(--ag-ink)]">
                {lang === 'ar' ? omar.nameAr : omar.name}
              </span>
              <span className="block truncate text-[14px] text-[var(--ag-secondary-text)]">
                {omar.email} · {t.omarMeta}
              </span>
            </div>
          </button>

          {/* Saved Account 2: Sarah */}
          <button
            type="button"
            onClick={() => {
              setGoogleChooserOpen(false);
              onSelectPersona('sarah');
            }}
            className="ag-focus-ring ag-card flex min-h-[68px] w-full items-center gap-3.5 rounded-[20px] border border-[var(--ag-secondary-text)] bg-[var(--ag-white)] px-4 py-3 text-start transition hover:bg-[var(--ag-mist)]"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--ag-ink)] text-[18px] font-bold text-[var(--ag-gold)]">
              S
            </div>
            <div className="min-w-0 flex-1">
              <span className="block truncate text-[16px] font-semibold text-[var(--ag-ink)]">
                {lang === 'ar' ? sarah.nameAr : sarah.name}
              </span>
              <span className="block truncate text-[14px] text-[var(--ag-secondary-text)]">
                {sarah.email} · {t.sarahMeta}
              </span>
            </div>
          </button>

          {/* Real Supabase Google OAuth Trigger */}
          <button
            type="button"
            onClick={handleGoogleOAuth}
            disabled={googleOauthLoading}
            className="ag-focus-ring flex min-h-[56px] w-full items-center justify-center gap-2.5 rounded-[20px] border border-dashed border-[var(--ag-secondary-text)] bg-[var(--ag-mist)] px-4 text-[14px] font-semibold text-[var(--ag-ink)] hover:bg-white"
          >
            {googleOauthLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <GoogleLogoIcon />
            )}
            <span>{t.useAnotherGoogle}</span>
          </button>

          {googleOauthMsg && (
            <p
              role="status"
              className="rounded-[16px] border border-[var(--ag-caution)] bg-[#FFF8EB] p-3 text-[14px] text-[var(--ag-ink)]"
            >
              {googleOauthMsg}
            </p>
          )}
        </div>
      </BottomSheet>

      {/* S2b: Create Account Bottom Sheet (Supabase Auth Sign-Up) */}
      <BottomSheet
        isOpen={createOpen}
        onClose={() => setCreateOpen(false)}
        title={t.createAccountTitle}
      >
        <p className="mb-4 text-[14px] text-[var(--ag-secondary-text)]">
          {t.createAccountSubtitle}
        </p>

        {signupVerifiedNotice ? (
          <div className="space-y-4 rounded-[20px] bg-[var(--ag-safe)] p-5 text-center text-white">
            <CheckCircle2 className="mx-auto h-10 w-10" />
            <p className="text-[16px] font-semibold">{t.accountCreatedVerifyMsg}</p>
            <button
              type="button"
              onClick={() => setCreateOpen(false)}
              className="ag-focus-ring flex min-h-[52px] w-full items-center justify-center rounded-full bg-white text-[16px] font-bold text-[var(--ag-safe)]"
            >
              {t.done}
            </button>
          </div>
        ) : (
          <form onSubmit={handleCreateAccountSubmit} className="space-y-3.5" noValidate>
            <div>
              <label
                htmlFor="signup-name"
                className="mb-1.5 block text-[14px] font-semibold text-[var(--ag-ink)]"
              >
                {t.fullNameLabel}
              </label>
              <input
                id="signup-name"
                type="text"
                value={signupName}
                onChange={(e) => setSignupName(e.target.value)}
                placeholder={t.fullNamePlaceholder}
                className="ag-focus-ring h-[60px] w-full rounded-[20px] border-2 border-[var(--ag-secondary-text)] bg-white px-4 text-[16px] text-[var(--ag-ink)]"
              />
            </div>

            <div>
              <label
                htmlFor="signup-email"
                className="mb-1.5 block text-[14px] font-semibold text-[var(--ag-ink)]"
              >
                {t.emailLabel}
              </label>
              <input
                id="signup-email"
                type="email"
                value={signupEmail}
                onChange={(e) => setSignupEmail(e.target.value)}
                placeholder={t.emailPlaceholder}
                className="ag-focus-ring h-[60px] w-full rounded-[20px] border-2 border-[var(--ag-secondary-text)] bg-white px-4 text-[16px] text-[var(--ag-ink)]"
              />
            </div>

            <div>
              <label
                htmlFor="signup-password"
                className="mb-1.5 block text-[14px] font-semibold text-[var(--ag-ink)]"
              >
                {t.passwordLabel}
              </label>
              <input
                id="signup-password"
                type="password"
                value={signupPassword}
                onChange={(e) => setSignupPassword(e.target.value)}
                placeholder={t.passwordPlaceholder}
                className="ag-focus-ring h-[60px] w-full rounded-[20px] border-2 border-[var(--ag-secondary-text)] bg-white px-4 text-[16px] text-[var(--ag-ink)]"
              />
              <span className="mt-1 block text-[14px] text-[var(--ag-secondary-text)]">
                {t.passwordMinHint}
              </span>
            </div>

            {signupError && (
              <p role="alert" className="text-[14px] font-semibold text-[var(--ag-danger)]">
                {signupError}
              </p>
            )}

            <button
              type="submit"
              disabled={signupLoading}
              className="ag-focus-ring ag-dark-surface flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[var(--ag-ink)] px-6 text-[16px] font-semibold text-white disabled:opacity-70"
            >
              {signupLoading && <Loader2 className="h-5 w-5 animate-spin" />}
              <span>{signupLoading ? t.creatingAccount : t.createNewAccount}</span>
            </button>
          </form>
        )}
      </BottomSheet>
    </div>
  );
}
