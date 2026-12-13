import React, { useEffect, useState } from 'react';
import { TRANSLATIONS } from './data/translations';
import { PRESET_PERSONAS } from './data/mockDatabase';
import { storageService } from './services/localStorageService';
import { dataService } from './services/dataService';
import { authService } from './services/authService';
import { useAdaptiveSensing } from './hooks/useAdaptiveSensing';
import { FloatingNav } from './components/FloatingNav';
import { AdaptiveBanner } from './components/AdaptiveBanner';
import { FrictionLogDrawer } from './components/FrictionLogDrawer';
import { SplashScreen, GetStartedScreen, SignInScreen } from './screens/OnboardingScreens';
import { AllergySetupScreen } from './screens/AllergySetupScreen';
import { HomeScreen } from './screens/HomeScreen';
import { BarcodeScannerScreen } from './screens/BarcodeScannerScreen';
import { MenuScannerScreen } from './screens/MenuScannerScreen';
import { HistoryScreen } from './screens/HistoryScreen';
import { AdvisorScreen } from './screens/AdvisorScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { DashboardScreen } from './screens/DashboardScreen';
import { FutureConceptsScreen } from './screens/FutureConceptsScreen';

const NAV_SCREENS = new Set(['home', 'advisor', 'history', 'profile']);

function normalizeRoute(pathname) {
  const clean = (pathname || '/').replace(/\/+$/, '') || '/';
  if (clean === '/dashboard' || clean === '/future-concepts') return clean;
  return '/';
}

export default function App() {
  const savedSettings = storageService.getSettings();
  const [routePath, setRoutePath] = useState(() => normalizeRoute(window.location.pathname));
  const [lang, setLang] = useState(savedSettings.lang || 'en');
  const [profile, setProfile] = useState(() => storageService.getProfile());
  const [history, setHistory] = useState(() => storageService.getHistory());
  const [screen, setScreen] = useState(() => (storageService.getProfile() ? 'home' : 'splash'));
  const [subScreenOverride, setSubScreenOverride] = useState(null);
  const [reopenedMenuId, setReopenedMenuId] = useState(null);

  useEffect(() => {
    const onPopState = () => setRoutePath(normalizeRoute(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateRoute = (nextPath) => {
    const normalized = normalizeRoute(nextPath);
    if (window.location.pathname !== normalized) {
      window.history.pushState({}, '', normalized);
    }
    setRoutePath(normalized);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const t = TRANSLATIONS[lang];

  const sensingScreenKey = subScreenOverride || screen;

  const sensing = useAdaptiveSensing({
    activeScreen: routePath === '/' ? sensingScreenKey : 'splash',
    profileId: profile?.id || 'anonymous',
    lang,
    dwellThresholdMs: 6000, // 6 seconds for clear, visible adaptive demonstration
    autoContrastFrictionThreshold: 3,
    initialHighContrast: Boolean(savedSettings.highContrast),
  });

  // Sync profile and scan history from Supabase cloud when available
  useEffect(() => {
    let active = true;
    const activeId = profile?.id;
    if (!activeId) return undefined;

    dataService.fetchProfileFromCloud(activeId).then((cloudProfile) => {
      if (active && cloudProfile) {
        setProfile(cloudProfile);
      }
    });
    dataService.fetchHistory(activeId).then((cloudHistory) => {
      if (active && Array.isArray(cloudHistory)) {
        setHistory(cloudHistory);
      }
    });

    return () => {
      active = false;
    };
  }, [profile?.id]);

  useEffect(() => {
    const isEnglishStandalonePage =
      routePath === '/dashboard' || routePath === '/future-concepts';
    document.documentElement.lang = isEnglishStandalonePage ? 'en' : lang;
    document.documentElement.dir = isEnglishStandalonePage
      ? 'ltr'
      : lang === 'ar'
        ? 'rtl'
        : 'ltr';
    storageService.saveSettings({ lang, highContrast: sensing.highContrast });
  }, [lang, routePath, sensing.highContrast]);

  const navigateTo = (nextScreen) => {
    setSubScreenOverride(null);
    if (nextScreen !== 'menu') {
      setReopenedMenuId(null);
    }
    setScreen(nextScreen);
  };

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const handleSelectPersona = async (personaId) => {
    const chosen = PRESET_PERSONAS[personaId];
    setProfile(chosen);
    navigateTo('home');
    const cloudProfile = await dataService.fetchProfileFromCloud(chosen.id);
    if (cloudProfile) {
      setProfile(cloudProfile);
    } else {
      await dataService.saveProfile(chosen, { lang, highContrast: sensing.highContrast });
    }
  };

  const handleSkipGuest = () => {
    const guest = {
      id: 'guest',
      name: 'Guest',
      nameAr: 'ضيف',
      email: '',
      isGuest: true,
      allergens: ['Nuts'],
      severity: 'Moderate',
    };
    setProfile(guest);
    navigateTo('setup');
  };

  const handleSaveProfile = (nextProfile) => {
    setProfile(nextProfile);
    navigateTo('home');
    dataService.saveProfile(nextProfile, { lang, highContrast: sensing.highContrast });
  };

  const handleRecordScan = async (item) => {
    const optimistic = storageService.addHistoryItem(item);
    setHistory(optimistic);
    await dataService.addHistoryItem(profile?.id || 'anonymous', item);
  };

  const handleAuthSuccess = async (supabaseUser, options = {}) => {
    const displayName =
      options.fullName ||
      supabaseUser.user_metadata?.full_name ||
      supabaseUser.email?.split('@')[0] ||
      'User';

    const existing = await dataService.fetchProfileFromCloud(supabaseUser.id);
    if (options.stayOnSignIn) {
      if (!existing) {
        await dataService.saveProfile(
          {
            id: supabaseUser.id,
            name: displayName,
            nameAr: displayName,
            email: supabaseUser.email || '',
            isGuest: false,
            allergens: [],
            severity: 'Moderate',
          },
          { lang, highContrast: sensing.highContrast }
        );
      }
      return;
    }

    if (existing && existing.allergens && existing.allergens.length > 0) {
      setProfile(existing);
      navigateTo('home');
      return;
    }

    const freshProfile = {
      id: supabaseUser.id,
      name: displayName,
      nameAr: displayName,
      email: supabaseUser.email || '',
      isGuest: false,
      allergens: ['Nuts'],
      severity: 'Severe',
    };
    setProfile(freshProfile);
    await dataService.saveProfile(freshProfile, { lang, highContrast: sensing.highContrast });
    navigateTo('setup');
  };

  // Restore / handle OAuth callback session from Supabase Auth
  useEffect(() => {
    const unsubscribe = authService.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_IN' && session?.user && (!profile || profile.id !== session.user.id)) {
        handleAuthSuccess(session.user);
      }
    });
    return unsubscribe;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile?.id]);

  const handleSignOut = async () => {
    await authService.signOut();
    storageService.clearProfile();
    setProfile(null);
    navigateTo('signin');
  };

  const isDarkScreen =
    screen === 'splash' ||
    screen === 'getstarted' ||
    screen === 'barcode' ||
    screen === 'menu';

  if (routePath === '/dashboard') {
    return <DashboardScreen onNavigateRoute={navigateRoute} />;
  }

  if (routePath === '/future-concepts') {
    return <FutureConceptsScreen onNavigateRoute={navigateRoute} />;
  }

  return (
    <div
      className={`min-h-screen w-full transition-colors duration-200 ${
        sensing.highContrast ? 'high-contrast bg-neutral-900' : 'bg-[#D6E1DE]'
      } flex flex-col items-center justify-center sm:py-6`}
    >
      {/* Mobile-First 390px Figma Frame Container */}
      <div
        className={`relative w-full max-w-[390px] overflow-hidden shadow-2xl sm:min-h-[844px] sm:rounded-[38px] sm:border-[6px] sm:border-[#042123] ${
          isDarkScreen ? 'bg-[var(--ag-ink)]' : 'bg-[var(--ag-mist)]'
        }`}
      >
        {/* Contextual Adaptive Banner (only shown when hesitation or error occurs) */}
        {(sensing.activeGuidance || sensing.autoContrastNotice) && (
          <div className="px-4 pt-3">
            <AdaptiveBanner
              guidance={sensing.activeGuidance}
              isError={Boolean(sensing.lastErrorHint)}
              autoContrastNotice={sensing.autoContrastNotice}
              onDismissContrast={sensing.dismissAutoContrastNotice}
              onRevertContrast={() => sensing.toggleHighContrast(false)}
              t={t}
            />
          </div>
        )}

        {/* Active Screen */}
        <main>
          {screen === 'splash' && (
            <SplashScreen onDone={() => navigateTo('getstarted')} t={t} />
          )}

          {screen === 'getstarted' && (
            <GetStartedScreen
              onGetStarted={() => navigateTo('signin')}
              lang={lang}
              onToggleLang={handleToggleLang}
              isSimplifiedMode={sensing.isSimplifiedMode}
              t={t}
            />
          )}

          {screen === 'signin' && (
            <SignInScreen
              onBack={() => navigateTo('getstarted')}
              onSelectPersona={handleSelectPersona}
              onAuthSuccess={handleAuthSuccess}
              onSkipGuest={handleSkipGuest}
              onReportError={sensing.reportError}
              isSimplifiedMode={sensing.isSimplifiedMode}
              lang={lang}
              t={t}
            />
          )}

          {screen === 'setup' && (
            <AllergySetupScreen
              initialProfile={profile}
              onSaveProfile={handleSaveProfile}
              onBack={() => navigateTo('signin')}
              isSimplifiedMode={sensing.isSimplifiedMode}
              onReportError={sensing.reportError}
              lang={lang}
              t={t}
            />
          )}

          {screen === 'home' && (
            <HomeScreen
              profile={profile}
              onNavigate={navigateTo}
              highContrast={sensing.highContrast}
              onToggleContrast={() => sensing.toggleHighContrast()}
              isSimplifiedMode={sensing.isSimplifiedMode}
              lang={lang}
              t={t}
            />
          )}

          {screen === 'barcode' && (
            <BarcodeScannerScreen
              profile={profile}
              onBack={() => navigateTo('home')}
              onGoMenuScanner={() => navigateTo('menu')}
              onRecordScan={handleRecordScan}
              onReportError={sensing.reportError}
              onSetSubScreen={setSubScreenOverride}
              isSimplifiedMode={sensing.isSimplifiedMode}
              lang={lang}
              t={t}
            />
          )}

          {screen === 'menu' && (
            <MenuScannerScreen
              profile={profile}
              initialReportMenuId={reopenedMenuId}
              onBack={() => navigateTo('home')}
              onRecordScan={handleRecordScan}
              onSetSubScreen={setSubScreenOverride}
              isSimplifiedMode={sensing.isSimplifiedMode}
              lang={lang}
              t={t}
            />
          )}

          {screen === 'history' && (
            <HistoryScreen
              profile={profile}
              history={history}
              onSignInPrompt={() => navigateTo('signin')}
              onOpenMenuReport={(menuId) => {
                setReopenedMenuId(menuId);
                navigateTo('menu');
              }}
              lang={lang}
              t={t}
            />
          )}

          {screen === 'advisor' && (
            <AdvisorScreen isSimplifiedMode={sensing.isSimplifiedMode} lang={lang} t={t} />
          )}

          {screen === 'profile' && (
            <ProfileScreen
              profile={profile}
              onSaveProfile={(updated) => {
                setProfile(updated);
                dataService.saveProfile(updated, { lang, highContrast: sensing.highContrast });
              }}
              onSignOut={handleSignOut}
              onSignInPrompt={() => navigateTo('signin')}
              highContrast={sensing.highContrast}
              onToggleContrast={() => sensing.toggleHighContrast()}
              lang={lang}
              onToggleLang={handleToggleLang}
              isSimplifiedMode={sensing.isSimplifiedMode}
              onReportError={sensing.reportError}
              t={t}
            />
          )}
        </main>

        {/* Global Floating Navigation Bar (Home, Advisor, History, Profile) */}
        {NAV_SCREENS.has(screen) && (
          <div className="pointer-events-none absolute bottom-5 left-0 right-0 z-30">
            <FloatingNav activeTab={screen} onNavigate={navigateTo} t={t} />
          </div>
        )}
      </div>

      {/* Floating Real-time Friction Log / Debug Panel for Doctor Evaluation */}
      <FrictionLogDrawer
        sensing={sensing}
        activeScreen={sensingScreenKey}
        onOpenDashboard={() => navigateRoute('/dashboard')}
        t={t}
      />
    </div>
  );
}
