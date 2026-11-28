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
        lastSyncAt: new Date().toLocaleTimeString(),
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
        lastSyncAt: new Date().toLocaleTimeString(),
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
        lastSyncAt: new Date().toLocaleTimeString(),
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
        lastSyncAt: new Date().toLocaleTimeString(),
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
        lastSyncAt: new Date().toLocaleTimeString(),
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
        lastSyncAt: new Date().toLocaleTimeString(),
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
        lastSyncAt: new Date().toLocaleTimeString(),
        lastError: null,
      });
    } catch (err) {
      notifyStatus({ status: 'error', lastError: err.message });
    }
  },
};
