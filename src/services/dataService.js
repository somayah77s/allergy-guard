import { supabase, isCloudConfigured } from '../lib/supabaseClient';
import { storageService } from './localStorageService';

/**
 * Hybrid Local-First + Cloud (Supabase PostgreSQL) Data Service.
 * - Immediately updates localStorage for zero-latency UI responsiveness.
 * - Dynamically syncs user profiles, scan history, and real-time friction logs
 *   to Supabase PostgreSQL whenever VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY are configured.
 */

const syncListeners = new Set();
let syncState = {
  cloudConfigured: isCloudConfigured,
  status: isCloudConfigured ? 'ready' : 'local_only', // 'ready' | 'syncing' | 'synced' | 'error' | 'local_only'
  lastSyncAt: null,
  lastError: null,
};

const TIME_OPTS = { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true };
const nowEnUs = () => new Date().toLocaleTimeString('en-US', TIME_OPTS);

function notifyStatus(patch) {
  syncState = { ...syncState, ...patch };
  syncListeners.forEach((cb) => cb(syncState));
}

export const dataService = {
  getSyncState() {
    return syncState;
  },

  subscribeSyncState(callback) {
    syncListeners.add(callback);
    callback(syncState);
    return () => syncListeners.delete(callback);
  },

  async testConnection() {
    if (!supabase) {
      notifyStatus({
        cloudConfigured: false,
        status: 'local_only',
        lastError: 'Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY in .env',
      });
      return { ok: false, reason: 'not_configured' };
    }

    notifyStatus({ status: 'syncing', lastError: null });
    try {
      const { error } = await supabase.from('user_profiles').select('id').limit(1);
      if (error) throw error;
      notifyStatus({
        cloudConfigured: true,
        status: 'synced',
        lastSyncAt: nowEnUs(),
        lastError: null,
      });
      return { ok: true };
    } catch (err) {
      notifyStatus({
        cloudConfigured: true,
        status: 'error',
        lastError: err.message || 'Database connection failed',
      });
      return { ok: false, reason: err.message };
    }
  },

  async fetchProfileFromCloud(profileId) {
    if (!supabase || !profileId) return null;
    try {
      notifyStatus({ status: 'syncing', lastError: null });
      const { data, error } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', profileId)
        .maybeSingle();

      if (error) throw error;
      notifyStatus({
        status: 'synced',
        lastSyncAt: nowEnUs(),
        lastError: null,
      });
      if (!data) return null;
      const mapped = {
        id: data.id,
        name: data.name,
        nameAr: data.name_ar,
        email: data.email,
        isGuest: data.is_guest,
        allergens: data.allergens || [],
        severity: data.severity || 'Moderate',
      };
      storageService.saveProfile(mapped);
      return mapped;
    } catch (err) {
      notifyStatus({ status: 'error', lastError: err.message });
      return null;
    }
  },

  async saveProfile(profile, extraPrefs = {}) {
    storageService.saveProfile(profile);
    if (!supabase || !profile?.id) return profile;

    try {
      notifyStatus({ status: 'syncing', lastError: null });
      const { error } = await supabase.from('user_profiles').upsert(
        {
          id: profile.id,
          name: profile.name || 'User',
          name_ar: profile.nameAr || 'مستخدم',
          email: profile.email || '',
          is_guest: Boolean(profile.isGuest),
          allergens: profile.allergens || [],
          severity: profile.severity || 'Moderate',
          high_contrast: Boolean(extraPrefs.highContrast),
          lang: extraPrefs.lang || 'en',
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'id' }
      );
      if (error) throw error;
      notifyStatus({
        status: 'synced',
        lastSyncAt: nowEnUs(),
        lastError: null,
      });
    } catch (err) {
      notifyStatus({ status: 'error', lastError: err.message });
    }
    return profile;
  },

  async fetchHistory(profileId) {
    const local = storageService.getHistory();
    if (!supabase || !profileId) return local;

    try {
      notifyStatus({ status: 'syncing', lastError: null });
      const { data, error } = await supabase
        .from('scan_history')
        .select('*')
        .eq('profile_id', profileId)
        .order('created_at', { ascending: false })
        .limit(30);

      if (error) throw error;
      notifyStatus({
        status: 'synced',
        lastSyncAt: nowEnUs(),
        lastError: null,
      });

      if (data && data.length > 0) {
        const mapped = data.map((row) => ({
          id: row.id,
          kind: row.kind,
          barcode: row.barcode,
          menuId: row.menu_id,
          title: row.title,
          titleAr: row.title_ar,
          status: row.status,
          flagged: row.flagged || [],
          summary: row.summary,
          summaryAr: row.summary_ar,
          timestamp: row.display_time || 'Saved',
        }));
        localStorage.setItem('ag_scan_history_v1', JSON.stringify(mapped));
        return mapped;
      }
      return local;
    } catch (err) {
      notifyStatus({ status: 'error', lastError: err.message });
      return local;
    }
  },

  async addHistoryItem(profileId, item) {
    const nextLocal = storageService.addHistoryItem(item);
    if (!supabase) return nextLocal;

    try {
      notifyStatus({ status: 'syncing', lastError: null });
      const { error } = await supabase.from('scan_history').insert({
        id: item.id,
        profile_id: profileId || 'anonymous',
        kind: item.kind,
        barcode: item.barcode || null,
        menu_id: item.menuId || null,
        title: item.title,
        title_ar: item.titleAr || null,
        status: item.status,
        flagged: item.flagged || [],
        summary: item.summary || '',
        summary_ar: item.summaryAr || '',
        display_time: item.timestamp || 'Just now',
      });
      if (error) throw error;
      notifyStatus({
        status: 'synced',
        lastSyncAt: nowEnUs(),
        lastError: null,
      });
    } catch (err) {
      notifyStatus({ status: 'error', lastError: err.message });
    }
    return nextLocal;
  },

  async fetchFrictionLogs(profileId) {
    const local = storageService.getFrictionLogs();
    if (!supabase) return local;

    try {
      const { data, error } = await supabase
        .from('friction_logs')
        .select('*')
        .eq('profile_id', profileId || 'anonymous')
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) throw error;
      if (data && data.length > 0) {
        const mapped = data.map((row) => ({
          id: row.id,
          timestamp: row.display_time || '',
          type: row.event_type,
          screen: row.screen,
          detail: row.detail,
          hciPrinciple: row.hci_principle,
          adaptation: row.adaptation,
        }));
        storageService.saveFrictionLogs(mapped);
        return mapped;
      }
      return local;
    } catch {
      return local;
    }
  },

  async addFrictionLog(profileId, logEntry) {
    if (!supabase) return;
    try {
      notifyStatus({ status: 'syncing', lastError: null });
      const { error } = await supabase.from('friction_logs').insert({
        id: logEntry.id,
        profile_id: profileId || 'anonymous',
        event_type: logEntry.type,
        screen: logEntry.screen,
        detail: logEntry.detail,
        hci_principle: logEntry.hciPrinciple,
        adaptation: logEntry.adaptation,
        display_time: logEntry.timestamp,
      });
      if (error) throw error;
      notifyStatus({
        status: 'synced',
        lastSyncAt: nowEnUs(),
        lastError: null,
      });
    } catch (err) {
      notifyStatus({ status: 'error', lastError: err.message });
    }
  },

  async clearFrictionLogs(profileId) {
    storageService.saveFrictionLogs([]);
    if (!supabase) return;
    try {
      notifyStatus({ status: 'syncing', lastError: null });
      const { error } = await supabase
        .from('friction_logs')
        .delete()
        .eq('profile_id', profileId || 'anonymous');
      if (error) throw error;
      notifyStatus({
        status: 'synced',
        lastSyncAt: nowEnUs(),
        lastError: null,
      });
    } catch (err) {
      notifyStatus({ status: 'error', lastError: err.message });
    }
  },

  async fetchDashboardMetrics() {
    const localHistory = storageService.getHistory();
    const localLogs = storageService.getFrictionLogs();
    const localProfile = storageService.getProfile();

    const buildMetrics = (profiles, scans, logs, isLiveCloud, cloudError = null) => {
      const safeScans = scans.filter((s) => s.status === 'safe').length;
      const notSafeScans = scans.filter((s) => s.status === 'not_safe').length;
      const menuScans = scans.filter((s) => s.status === 'menu_check').length;

      const inputErrors = logs.filter((l) => (l.event_type || l.type) === 'INPUT_ERROR').length;
      const dwellAlerts = logs.filter((l) => (l.event_type || l.type) === 'DWELL_EXCEEDED').length;
      const deadTaps = logs.filter((l) => (l.event_type || l.type) === 'DEAD_TAP').length;
      const autoContrastTriggers = logs.filter((l) => {
        const t = l.event_type || l.type;
        return t === 'AUTO_CONTRAST' || t === 'CONTRAST_TOGGLE';
      }).length;

      // Calculate drop-off / highest-friction screens dynamically from friction_logs
      const screenMap = {};
      logs.forEach((l) => {
        const scr = l.screen || 'unknown';
        screenMap[scr] = (screenMap[scr] || 0) + 1;
      });
      const totalLogCount = logs.length || 1;
      const dropOffScreens = Object.entries(screenMap)
        .map(([screen, count]) => ({
          screen,
          count,
          pct: Math.round((count / totalLogCount) * 100),
        }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 6);

      const formatEnTime = (row) => {
        if (row.created_at) {
          const d = new Date(row.created_at);
          if (!Number.isNaN(d.getTime())) {
            return d.toLocaleTimeString('en-US', TIME_OPTS);
          }
        }
        return row.display_time || row.timestamp || 'Live';
      };

      const recentLogs = logs.slice(0, 10).map((row) => ({
        id: row.id,
        timestamp: formatEnTime(row),
        type: row.event_type || row.type,
        screen: row.screen,
        detail: row.detail,
        hciPrinciple: row.hci_principle || row.hciPrinciple,
        adaptation: row.adaptation,
      }));

      return {
        isLiveCloud,
        cloudError,
        cloudRowTotal: profiles.length + scans.length + logs.length,
        fetchedAt: nowEnUs(),
        totalUsers: profiles.length,
        registeredUsers: profiles.filter((p) => !p.is_guest).length,
        guestUsers: profiles.filter((p) => p.is_guest).length,
        totalScans: scans.length,
        safeScans,
        notSafeScans,
        menuScans,
        totalFrictionEvents: logs.length,
        inputErrors,
        dwellAlerts,
        deadTaps,
        adaptiveTriggers: autoContrastTriggers + dwellAlerts,
        dropOffScreens,
        recentLogs,
      };
    };

    if (!supabase) {
      return buildMetrics(
        localProfile ? [localProfile] : [],
        localHistory,
        localLogs,
        false,
        'Supabase client not configured'
      );
    }

    try {
      notifyStatus({ status: 'syncing', lastError: null });
      const [profilesRes, scansRes, logsRes] = await Promise.all([
        supabase.from('user_profiles').select('id, is_guest, severity'),
        supabase.from('scan_history').select('id, status, kind'),
        supabase
          .from('friction_logs')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(500),
      ]);

      if (profilesRes.error) throw profilesRes.error;
      if (scansRes.error) throw scansRes.error;
      if (logsRes.error) throw logsRes.error;

      notifyStatus({
        status: 'synced',
        lastSyncAt: new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }),
        lastError: null,
      });

      return buildMetrics(
        profilesRes.data || [],
        scansRes.data || [],
        logsRes.data || [],
        true,
        null
      );
    } catch (err) {
      notifyStatus({ status: 'error', lastError: err.message });
      return buildMetrics(
        localProfile ? [localProfile] : [],
        localHistory,
        localLogs,
        false,
        err.message || 'Network unavailable'
      );
    }
  },
};
