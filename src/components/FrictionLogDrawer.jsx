import React, { useEffect, useState } from 'react';
import {
  Activity,
  Eye,
  Trash2,
  X,
  AlertTriangle,
  Clock,
  MousePointerClick,
  Database,
  RefreshCw,
  BarChart3,
} from 'lucide-react';
import { dataService } from '../services/dataService';

export function FrictionLogDrawer({ sensing, activeScreen, onOpenDashboard, t }) {
  const [open, setOpen] = useState(false);
  const [syncState, setSyncState] = useState(() => dataService.getSyncState());

  useEffect(() => {
    return dataService.subscribeSyncState(setSyncState);
  }, []);

  const badgeColor =
    sensing.cognitiveState === 'high_friction'
      ? 'bg-[var(--ag-danger)] text-white'
      : sensing.cognitiveState === 'hesitating'
        ? 'bg-[var(--ag-caution)] text-white'
        : 'bg-[var(--ag-safe)] text-white';

  const stateLabel =
    sensing.cognitiveState === 'high_friction'
      ? 'High Friction'
      : sensing.cognitiveState === 'hesitating'
        ? 'Hesitation Detected'
        : 'Smooth Flow';

  return (
    <div data-friction-ui="true">
      {/* Compact Floating Trigger Pill (WCAG 2.5.3 Label in Name compliant) */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Friction Log / Debug - Open Telemetry"
        className="ag-focus-ring fixed bottom-4 right-4 z-50 flex min-h-[48px] items-center gap-2 rounded-full border-2 border-[var(--ag-gold)] bg-[var(--ag-ink)] px-4 py-2 text-[14px] font-semibold text-white shadow-2xl transition hover:scale-[1.02]"
      >
        <Activity className="h-4 w-4 text-[var(--ag-gold)]" aria-hidden="true" />
        <span>{t.frictionBtnLabel} / Debug</span>
        <span className={`rounded-full px-2 py-0.5 text-[14px] font-bold ${badgeColor}`}>
          {sensing.frictionLogs.length}
        </span>
      </button>

      {/* Telemetry & Real-time Friction Log Modal */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Human-Centric AI and Adaptive UX Friction Log"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="flex max-h-[88vh] w-full max-w-[460px] flex-col overflow-hidden rounded-[24px] border-2 border-[var(--ag-ink)] bg-white text-[var(--ag-ink)] shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between bg-[var(--ag-ink)] px-5 py-4 text-white">
              <div className="flex items-center gap-2.5">
                <Activity className="h-5 w-5 text-[var(--ag-gold)]" />
                <div>
                  <h2 className="text-[18px] font-bold leading-tight">
                    Adaptive UX & Friction Log
                  </h2>
                  <p className="text-[14px] text-[var(--ag-border-light)]">
                    Screen: <span className="font-semibold text-white">{activeScreen}</span> ·{' '}
                    {stateLabel}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Friction Log"
                className="ag-focus-ring flex min-h-[48px] min-w-[48px] items-center justify-center rounded-full hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-5">
              {/* Live Dwell Meter */}
              <div className="rounded-[18px] border border-[var(--ag-secondary-text)] bg-[var(--ag-mist)] p-3.5">
                <div className="mb-1.5 flex items-center justify-between text-[14px] font-semibold">
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-[var(--ag-teal)]" />
                    Live Dwell Time (Hesitation Sensor)
                  </span>
                  <span>
                    {sensing.dwellSeconds}s / {sensing.dwellThresholdSeconds}s
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-white border border-[var(--ag-secondary-text)]">
                  <div
                    className={`h-full transition-all duration-200 ${
                      sensing.isHesitating
                        ? 'bg-[var(--ag-caution)]'
                        : 'bg-[var(--ag-teal)]'
                    }`}
                    style={{ width: `${sensing.dwellProgressPct}%` }}
                  />
                </div>
                <p className="mt-1.5 text-[14px] text-[var(--ag-secondary-text)]">
                  {sensing.isHesitating
                    ? 'Threshold exceeded: Contextual Adaptation & Hick’s Law simplification active.'
                    : `Triggers contextual guidance automatically after ${sensing.dwellThresholdSeconds}s of inactivity.`}
                </p>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-3 gap-2.5 text-center">
                <div className="rounded-[16px] border border-[var(--ag-secondary-text)] bg-white p-2.5">
                  <div className="flex items-center justify-center gap-1 text-[14px] text-[var(--ag-secondary-text)]">
                    <AlertTriangle className="h-4 w-4 text-[var(--ag-danger)]" />
                    <span>Errors</span>
                  </div>
                  <p className="mt-0.5 text-[22px] font-bold">{sensing.errorCount}</p>
                </div>
                <div className="rounded-[16px] border border-[var(--ag-secondary-text)] bg-white p-2.5">
                  <div className="flex items-center justify-center gap-1 text-[14px] text-[var(--ag-secondary-text)]">
                    <MousePointerClick className="h-4 w-4 text-[var(--ag-caution)]" />
                    <span>Dead Taps</span>
                  </div>
                  <p className="mt-0.5 text-[22px] font-bold">{sensing.deadTapCount}</p>
                </div>
                <div className="rounded-[16px] border border-[var(--ag-secondary-text)] bg-white p-2.5">
                  <div className="flex items-center justify-center gap-1 text-[14px] text-[var(--ag-secondary-text)]">
                    <Clock className="h-4 w-4 text-[var(--ag-teal)]" />
                    <span>Dwells</span>
                  </div>
                  <p className="mt-0.5 text-[22px] font-bold">{sensing.dwellTriggerCount}</p>
                </div>
              </div>

              {/* Cloud Database Sync Status (Supabase PostgreSQL) */}
              <div className="flex items-center justify-between gap-2 rounded-[16px] border border-[var(--ag-secondary-text)] bg-white px-3.5 py-2.5 text-[14px]">
                <div className="flex items-center gap-2">
                  <Database
                    className={`h-4 w-4 shrink-0 ${
                      syncState.status === 'synced' || syncState.status === 'ready'
                        ? 'text-[var(--ag-safe)]'
                        : syncState.status === 'error'
                          ? 'text-[var(--ag-danger)]'
                          : 'text-[var(--ag-caution)]'
                    }`}
                  />
                  <div>
                    <p className="font-semibold leading-tight text-[var(--ag-ink)]">
                      {syncState.cloudConfigured
                        ? syncState.status === 'error'
                          ? 'Supabase Error'
                          : 'Supabase PostgreSQL'
                        : 'Local Storage Mode'}
                    </p>
                    <p className="text-[14px] text-[var(--ag-secondary-text)]">
                      {syncState.cloudConfigured
                        ? syncState.lastError ||
                          (syncState.lastSyncAt
                            ? `Synced at ${syncState.lastSyncAt}`
                            : 'Ready to sync')
                        : 'Add .env keys to sync cloud DB'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => dataService.testConnection()}
                  className="ag-focus-ring flex min-h-[48px] items-center gap-1.5 rounded-full border border-[var(--ag-secondary-text)] bg-[var(--ag-mist)] px-3 text-[14px] font-semibold text-[var(--ag-ink)] hover:bg-white"
                >
                  <RefreshCw
                    className={`h-4 w-4 ${syncState.status === 'syncing' ? 'animate-spin' : ''}`}
                  />
                  <span>Test DB</span>
                </button>
              </div>

              {/* Adaptive Status & Quick Actions */}
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => sensing.toggleHighContrast()}
                  className={`ag-focus-ring flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full border-2 px-4 text-[14px] font-semibold transition ${
                    sensing.highContrast
                      ? 'border-[var(--ag-ink)] bg-[var(--ag-gold)] text-[var(--ag-ink)]'
                      : 'border-[var(--ag-secondary-text)] bg-white text-[var(--ag-ink)] hover:bg-[var(--ag-mist)]'
                  }`}
                >
                  <Eye className="h-4 w-4" />
                  <span>Contrast: {sensing.highContrast ? 'HIGH' : 'Standard'}</span>
                </button>
                <button
                  type="button"
                  onClick={sensing.clearLogs}
                  className="ag-focus-ring flex min-h-[48px] items-center justify-center gap-1.5 rounded-full border-2 border-[var(--ag-secondary-text)] bg-white px-4 text-[14px] font-semibold text-[var(--ag-danger)] hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                  <span>Reset</span>
                </button>
              </div>

              {onOpenDashboard && (
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onOpenDashboard();
                  }}
                  className="ag-focus-ring flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[var(--ag-teal)] px-4 text-[14px] font-semibold text-white shadow-sm hover:brightness-105"
                >
                  <BarChart3 className="h-4 w-4 text-[var(--ag-gold)]" />
                  <span>{t.openDashboardBtn || 'Open Live UX Dashboard'}</span>
                </button>
              )}

              {/* Real-time Friction Log Stream */}
              <div>
                <h3 className="mb-2 text-[16px] font-semibold">
                  Real-Time Event Stream ({sensing.frictionLogs.length})
                </h3>
                {sensing.frictionLogs.length === 0 ? (
                  <div className="rounded-[16px] border border-dashed border-[var(--ag-secondary-text)] p-4 text-center text-[14px] text-[var(--ag-secondary-text)]">
                    No friction events logged yet. Wait 6s on a screen, tap an empty spot, or enter
                    an invalid barcode to test live sensing.
                  </div>
                ) : (
                  <ul className="space-y-2">
                    {sensing.frictionLogs.map((log) => (
                      <li
                        key={log.id}
                        className="rounded-[16px] border border-[var(--ag-secondary-text)] bg-[var(--ag-mist)] p-3 text-[14px]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full bg-[var(--ag-ink)] px-2.5 py-0.5 text-[14px] font-semibold text-white">
                            {log.type}
                          </span>
                          <span className="text-[14px] font-medium text-[var(--ag-secondary-text)]">
                            {log.timestamp} · {log.screen}
                          </span>
                        </div>
                        <p className="mt-1.5 font-medium text-[var(--ag-ink)]">{log.detail}</p>
                        <p className="mt-1 text-[14px] text-[var(--ag-teal)]">
                          <strong>HCI:</strong> {log.hciPrinciple}
                        </p>
                        <p className="text-[14px] text-[var(--ag-secondary-text)]">
                          <strong>Response:</strong> {log.adaptation}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
