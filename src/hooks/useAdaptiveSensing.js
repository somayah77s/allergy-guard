import { useCallback, useEffect, useRef, useState } from 'react';
import { storageService } from '../services/localStorageService';
import { dataService } from '../services/dataService';

/**
 * Context-specific guidance displayed automatically when dwell time exceeds threshold
 * or repeated errors occur (Hick's Law & Nielsen Error Prevention/Recovery).
 */
const SCREEN_GUIDANCE = {
  signin: {
    en: 'Enter your email & password, tap "Continue with Google" for saved accounts, or tap "Skip & continue as guest".',
    ar: 'أدخل بريدك وكلمة المرور، أو اضغط "المتابعة عبر Google" للحسابات المحفوظة، أو "تخطي كضيف".',
  },
  setup: {
    en: 'Tip: Just tap one allergen tile (like Nuts), choose severity, then tap "Save and continue".',
    ar: 'تلميح: اضغط على حساسية واحدة فقط (مثل المكسرات) واختر الشدة ثم اضغط "حفظ ومتابعة".',
  },
  home: {
    en: 'Tap the green "Scan a product" card for grocery barcodes, or the dark card for restaurant menus.',
    ar: 'اضغط البطاقة الخضراء لفحص باركود المنتج، أو البطاقة الداكنة لفحص قائمة المطعم.',
  },
  barcode: {
    en: 'Tap directly inside the glowing rectangle frame to scan, or tap "Type the number instead" below.',
    ar: 'اضغط داخل إطار المسح المتوهج مباشرة للفحص، أو استخدم خيار الإدخال اليدوي بالأسفل.',
  },
  manual: {
    en: 'Type 8 to 13 digits (e.g. 6281007123456), or tap a quick sample pill below to avoid typing.',
    ar: 'أدخل من 8 إلى 13 رقماً، أو اضغط على أحد الأرقام التجريبية الجاهزة لتفادي الكتابة.',
  },
  menu: {
    en: 'Select a sample menu if needed, then tap the gold "Capture" button at the bottom to analyze.',
    ar: 'اختر قائمة مطعم ثم اضغط الزر الذهبي "التقاط" في الأسفل لبدء التحليل الفوري.',
  },
  history: {
    en: 'Tap any past item row to reopen its full safety verdict, or tap Filter to view Unsafe items only.',
    ar: 'اضغط على أي عنصر في السجل لإعادة عرض نتيجته، أو استخدم التصفية لعرض غير الآمن فقط.',
  },
  advisor: {
    en: 'Tap "Swelling / trouble breathing" or Call 997 immediately for urgent allergic reactions.',
    ar: 'اضغط "تورم الوجه أو الحلق / صعوبة التنفس" بالأعلى أو اتصل بالطوارئ (997) فوراً.',
  },
  profile: {
    en: 'Tap "Make Changes" to update your allergens or switch to High-Contrast display.',
    ar: 'اضغط "تعديل الحساسيات" لتحديث مسبباتك أو تفعيل وضع التباين العالي.',
  },
};

const PASSIVE_SCREENS = new Set(['splash', 'analyzing']);

/**
 * Custom Hook: useAdaptiveSensing
 * Implements Phase 3 Human-Centric AI & Context-Aware Adaptive UX:
 * 1. Cognitive Load & Hesitation Sensing (DOM event listeners + dwell timer, default 6s)
 * 2. Contextual Adaptation (Hick's Law simplification & adaptive guidance banner)
 * 3. Dynamic Error Adaptation (tracks validation & interaction errors, enables recovery)
 * 4. Real-time Friction Log (timestamped event telemetry)
 * 5. Accessibility Auto-Contrast Toggle (activates High-Contrast Mode at >= 3 friction events)
 */
export function useAdaptiveSensing({
  activeScreen,
  profileId = 'anonymous',
  lang = 'en',
  dwellThresholdMs = 6000,
  autoContrastFrictionThreshold = 3,
  initialHighContrast = false,
}) {
  const [dwellMs, setDwellMs] = useState(0);
  const [isHesitating, setIsHesitating] = useState(false);
  const [isSimplifiedMode, setIsSimplifiedMode] = useState(false);
  const [errorCount, setErrorCount] = useState(0);
  const [deadTapCount, setDeadTapCount] = useState(0);
  const [dwellTriggerCount, setDwellTriggerCount] = useState(0);
  const [highContrast, setHighContrast] = useState(initialHighContrast);
  const [autoContrastNotice, setAutoContrastNotice] = useState(false);
  const [lastErrorHint, setLastErrorHint] = useState(null);
  const [frictionLogs, setFrictionLogs] = useState(() => storageService.getFrictionLogs());

  const lastActivityRef = useRef(Date.now());
  const dwellLoggedForWindowRef = useRef(false);
  const autoContrastActivatedOnceRef = useRef(initialHighContrast);
  const totalFrictionRef = useRef(0);

  const appendLog = useCallback(
    (entry) => {
      const newEntry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        timestamp: new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }),
        ...entry,
      };
      setFrictionLogs((prev) => {
        const next = [newEntry, ...prev].slice(0, 50);
        storageService.saveFrictionLogs(next);
        return next;
      });
      dataService.addFrictionLog(profileId, newEntry);
    },
    [profileId]
  );

  // Sync existing cloud friction logs when switching user profile
  useEffect(() => {
    let active = true;
    dataService.fetchFrictionLogs(profileId).then((logs) => {
      if (active && Array.isArray(logs)) {
        setFrictionLogs(logs);
      }
    });
    return () => {
      active = false;
    };
  }, [profileId]);

  const maybeTriggerAutoContrast = useCallback(
    (screenName) => {
      totalFrictionRef.current += 1;
      if (
        totalFrictionRef.current >= autoContrastFrictionThreshold &&
        !autoContrastActivatedOnceRef.current
      ) {
        autoContrastActivatedOnceRef.current = true;
        setHighContrast(true);
        setAutoContrastNotice(true);
        appendLog({
          type: 'AUTO_CONTRAST',
          screen: screenName,
          detail: `Cumulative friction (${totalFrictionRef.current}) reached threshold -> High-Contrast Mode enabled`,
          hciPrinciple: 'Universal Design / Inclusive Design',
          adaptation: 'CSS High-Contrast theme activated',
        });
      }
    },
    [appendLog, autoContrastFrictionThreshold]
  );

  // Reset hesitation window when user performs meaningful interaction or switches screen
  const resetActivity = useCallback((clearError = false) => {
    lastActivityRef.current = Date.now();
    dwellLoggedForWindowRef.current = false;
    setDwellMs(0);
    setIsHesitating(false);
    if (clearError) {
      setLastErrorHint(null);
    }
  }, []);

  // Reset dwell clock on screen change
  useEffect(() => {
    lastActivityRef.current = Date.now();
    dwellLoggedForWindowRef.current = false;
    setDwellMs(0);
    setIsHesitating(false);
    setIsSimplifiedMode(false);
    setLastErrorHint(null);
  }, [activeScreen]);

  // Attach global DOM listeners for real cognitive load & dead-tap sensing
  useEffect(() => {
    const handlePointerDown = (e) => {
      // Ignore interactions inside the Friction Debug drawer itself so inspecting logs doesn't distort app sensors
      if (e.target.closest('[data-friction-ui="true"]')) return;

      const interactiveEl = e.target.closest(
        'button, a, input, select, textarea, label, [role="button"], [data-interactive="true"]'
      );

      if (!interactiveEl && !PASSIVE_SCREENS.has(activeScreen)) {
        // Dead tap: user tapped non-interactive element (possible confusion/affordance mismatch)
        setDeadTapCount((c) => c + 1);
        appendLog({
          type: 'DEAD_TAP',
          screen: activeScreen,
          detail: `Tapped non-interactive area (${e.target.tagName.toLowerCase()})`,
          hciPrinciple: 'Signifiers & Affordance / Nielsen #1',
          adaptation: 'Primary CTA highlight reinforced',
        });
        setIsSimplifiedMode(true);
        maybeTriggerAutoContrast(activeScreen);
      }

      lastActivityRef.current = Date.now();
      dwellLoggedForWindowRef.current = false;
      setDwellMs(0);
      setIsHesitating(false);
    };

    const handleKeyOrInput = (e) => {
      if (e.target.closest('[data-friction-ui="true"]')) return;
      lastActivityRef.current = Date.now();
      dwellLoggedForWindowRef.current = false;
      setDwellMs(0);
      setIsHesitating(false);
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('keydown', handleKeyOrInput, { passive: true });
    window.addEventListener('input', handleKeyOrInput, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyOrInput);
      window.removeEventListener('input', handleKeyOrInput);
    };
  }, [activeScreen, appendLog, maybeTriggerAutoContrast]);

  // Real-time dwell timer checking every 250ms
  useEffect(() => {
    if (PASSIVE_SCREENS.has(activeScreen)) {
      setDwellMs(0);
      return undefined;
    }

    const interval = setInterval(() => {
      const elapsed = Date.now() - lastActivityRef.current;
      setDwellMs(elapsed);

      if (elapsed >= dwellThresholdMs && !dwellLoggedForWindowRef.current) {
        dwellLoggedForWindowRef.current = true;
        setIsHesitating(true);
        setIsSimplifiedMode(true);
        setDwellTriggerCount((c) => c + 1);
        appendLog({
          type: 'DWELL_EXCEEDED',
          screen: activeScreen,
          detail: `Hesitation detected: ${(elapsed / 1000).toFixed(1)}s without action on "${activeScreen}"`,
          hciPrinciple: "Hick's Law (Cognitive Load Reduction)",
          adaptation: 'Simplified UI & surfaced contextual step guidance',
        });
        maybeTriggerAutoContrast(activeScreen);
      }
    }, 250);

    return () => clearInterval(interval);
  }, [activeScreen, appendLog, dwellThresholdMs, maybeTriggerAutoContrast]);

  // Explicit error reporter called by form validators / scanner fallbacks
  const reportError = useCallback(
    (screenName, detail, recoveryHintEn, recoveryHintAr) => {
      setErrorCount((c) => c + 1);
      setIsSimplifiedMode(true);
      setLastErrorHint({
        en: recoveryHintEn || detail,
        ar: recoveryHintAr || detail,
      });
      appendLog({
        type: 'INPUT_ERROR',
        screen: screenName,
        detail,
        hciPrinciple: 'Nielsen #5 & #9 (Error Prevention & Recovery)',
        adaptation: 'Proactive inline error recovery hint displayed',
      });
      maybeTriggerAutoContrast(screenName);
    },
    [appendLog, maybeTriggerAutoContrast]
  );

  const toggleHighContrast = useCallback(
    (forceValue) => {
      setHighContrast((prev) => {
        const next = typeof forceValue === 'boolean' ? forceValue : !prev;
        if (!next) {
          setAutoContrastNotice(false);
        }
        appendLog({
          type: 'CONTRAST_TOGGLE',
          screen: activeScreen,
          detail: `User switched High-Contrast Mode ${next ? 'ON' : 'OFF'}`,
          hciPrinciple: 'User Control & Freedom / Universal Design',
          adaptation: next ? 'High-Contrast theme active' : 'Standard theme restored',
        });
        return next;
      });
    },
    [activeScreen, appendLog]
  );

  const clearLogs = useCallback(() => {
    setFrictionLogs([]);
    setErrorCount(0);
    setDeadTapCount(0);
    setDwellTriggerCount(0);
    totalFrictionRef.current = 0;
    autoContrastActivatedOnceRef.current = false;
    setAutoContrastNotice(false);
    setIsHesitating(false);
    setIsSimplifiedMode(false);
    setLastErrorHint(null);
    dataService.clearFrictionLogs(profileId);
  }, [profileId]);

  const guidanceObj = SCREEN_GUIDANCE[activeScreen];
  const activeGuidance =
    lastErrorHint?.[lang] || (isHesitating && guidanceObj ? guidanceObj[lang] : null);

  const cognitiveState =
    errorCount >= 2 || totalFrictionRef.current >= 3
      ? 'high_friction'
      : isHesitating || isSimplifiedMode
        ? 'hesitating'
        : 'normal';

  return {
    dwellSeconds: Number((dwellMs / 1000).toFixed(1)),
    dwellThresholdSeconds: Number((dwellThresholdMs / 1000).toFixed(1)),
    dwellProgressPct: Math.min(100, Math.round((dwellMs / dwellThresholdMs) * 100)),
    isHesitating,
    isSimplifiedMode,
    activeGuidance,
    lastErrorHint,
    errorCount,
    deadTapCount,
    dwellTriggerCount,
    highContrast,
    autoContrastNotice,
    cognitiveState,
    frictionLogs,
    reportError,
    resetActivity,
    toggleHighContrast,
    dismissAutoContrastNotice: () => setAutoContrastNotice(false),
    clearLogs,
  };
}
