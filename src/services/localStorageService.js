/**
 * Local-First Storage Service
 * Encapsulates user profile, scan history, and real-time friction logs in localStorage.
 * Designed with clean method signatures so Step 2 (Firebase/Supabase) can replace
 * internals with cloud persistence without modifying UI components.
 */

const KEYS = {
  PROFILE: 'ag_user_profile_v1',
  HISTORY: 'ag_scan_history_v1',
  FRICTION: 'ag_friction_logs_v1',
  SETTINGS: 'ag_ui_settings_v1',
};

const DEFAULT_HISTORY = [
  {
    id: 'seed-1',
    kind: 'barcode',
    barcode: '6281007123456',
    title: 'Hazelnut Cocoa Spread',
    titleAr: 'شوكولاتة البندق القابلة للدهن',
    status: 'not_safe',
    flagged: ['Nuts'],
    summary: 'Contains Nuts & Dairy',
    summaryAr: 'يحتوي على المكسرات والألبان',
    timestamp: 'Today, 12:40',
  },
  {
    id: 'seed-2',
    kind: 'barcode',
    barcode: '6281007998877',
    title: 'Pure Oat Biscuits',
    titleAr: 'بسكويت الشوفان النقي',
    status: 'safe',
    flagged: [],
    summary: 'No allergens from your list',
    summaryAr: 'خالٍ من مسببات الحساسية المسجلة لديك',
    timestamp: 'Yesterday',
  },
  {
    id: 'seed-3',
    kind: 'menu',
    menuId: 'menu-1',
    title: 'Al-Nakheel Grill Menu',
    titleAr: 'منيو مشويات النخيل',
    status: 'menu_check',
    flagged: ['Nuts'],
    summary: '1 avoid, 1 careful, 2 safe',
    summaryAr: '1 تجنّب، 1 حذر، 2 آمن',
    timestamp: 'Mon, 19:15',
  },
];

export const storageService = {
  getProfile() {
    try {
      const raw = localStorage.getItem(KEYS.PROFILE);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  saveProfile(profile) {
    try {
      localStorage.setItem(KEYS.PROFILE, JSON.stringify(profile));
    } catch {
      // Ignore storage quota errors cleanly
    }
    return profile;
  },

  clearProfile() {
    try {
      localStorage.removeItem(KEYS.PROFILE);
    } catch {
      // Ignore
    }
  },

  getHistory() {
    try {
      const raw = localStorage.getItem(KEYS.HISTORY);
      if (!raw) {
        localStorage.setItem(KEYS.HISTORY, JSON.stringify(DEFAULT_HISTORY));
        return DEFAULT_HISTORY;
      }
      return JSON.parse(raw);
    } catch {
      return DEFAULT_HISTORY;
    }
  },

  addHistoryItem(item) {
    const current = this.getHistory();
    const next = [item, ...current].slice(0, 30);
    try {
      localStorage.setItem(KEYS.HISTORY, JSON.stringify(next));
    } catch {
      // Ignore
    }
    return next;
  },

  getSettings() {
    try {
      const raw = localStorage.getItem(KEYS.SETTINGS);
      return raw ? JSON.parse(raw) : { lang: 'en', highContrast: false };
    } catch {
      return { lang: 'en', highContrast: false };
    }
  },

  saveSettings(settings) {
    try {
      localStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
    } catch {
      // Ignore
    }
    return settings;
  },

  getFrictionLogs() {
    try {
      const raw = localStorage.getItem(KEYS.FRICTION);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  },

  saveFrictionLogs(logs) {
    try {
      localStorage.setItem(KEYS.FRICTION, JSON.stringify(logs.slice(0, 60)));
    } catch {
      // Ignore
    }
  },
};
