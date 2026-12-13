import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  Award,
  BarChart3,
  CheckCircle2,
  Clock,
  Cpu,
  Database,
  MessageSquareHeart,
  MousePointerClick,
  RefreshCw,
  ScanBarcode,
  ShieldAlert,
  Sparkles,
  Users,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { dataService } from '../services/dataService';

export function DashboardScreen({ onNavigateRoute }) {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadMetrics = useCallback(async () => {
    setLoading(true);
    const data = await dataService.fetchDashboardMetrics();
    setMetrics(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadMetrics();
  }, [loadMetrics]);

  const safePct =
    metrics && metrics.totalScans > 0
      ? Math.round((metrics.safeScans / metrics.totalScans) * 100)
      : 0;
  const notSafePct =
    metrics && metrics.totalScans > 0
      ? Math.round((metrics.notSafeScans / metrics.totalScans) * 100)
      : 0;
  const menuPct = Math.max(0, 100 - safePct - notSafePct);

  return (
    <div dir="ltr" lang="en" className="min-h-screen bg-[var(--ag-mist)] text-left text-[var(--ag-ink)]">
      {/* Top Executive Header */}
      <header className="border-b-4 border-[var(--ag-gold)] bg-[var(--ag-ink)] px-6 py-4 text-white shadow-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <BrandLogo size={44} />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-[22px] font-bold leading-tight text-white">
                  Allergy Guard · Post-Launch UX &amp; AI Monitoring Dashboard
                </h1>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-[14px] font-semibold ${
                    metrics?.isLiveCloud
                      ? 'bg-[var(--ag-safe)] text-white'
                      : 'bg-[var(--ag-caution)] text-white'
                  }`}
                >
                  <Database className="h-3.5 w-3.5" />
                  {metrics?.isLiveCloud
                    ? `Supabase Cloud Live (${metrics.cloudRowTotal} records)`
                    : 'Local Telemetry (Offline Fallback)'}
                </span>
              </div>
              <p className="text-[14px] text-[var(--ag-border-light)]">
                HCI-2011 Group 2 · Real-Time Cloud Usability &amp; Adaptive AI Telemetry
                {metrics?.fetchedAt ? ` · Updated ${metrics.fetchedAt}` : ''}
                {!metrics?.isLiveCloud && metrics?.cloudError ? ` · (${metrics.cloudError})` : ''}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigateRoute('/')}
              className="ag-focus-ring flex min-h-[48px] items-center gap-1.5 rounded-full border border-white/40 px-4 text-[14px] font-semibold text-white hover:bg-white/10"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to App</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateRoute('/future-concepts')}
              className="ag-focus-ring flex min-h-[48px] items-center gap-1.5 rounded-full border border-[var(--ag-gold)] px-4 text-[14px] font-semibold text-[var(--ag-gold)] hover:bg-white/10"
            >
              <Sparkles className="h-4 w-4" />
              <span>Future AI/ML Concepts</span>
            </button>
            <button
              type="button"
              onClick={loadMetrics}
              disabled={loading}
              className="ag-focus-ring flex min-h-[48px] items-center gap-2 rounded-full bg-[var(--ag-gold)] px-5 text-[14px] font-bold text-[var(--ag-ink)] shadow hover:brightness-105 disabled:opacity-70"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh Live Data</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-6 py-6">
        {/* SECTION 1: CORE USABILITY KPIs (Lab 7 + Live Drop-off Analysis) */}
        <section aria-labelledby="kpi-section-title">
          <div className="mb-3 flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-[var(--ag-teal)]" />
            <h2 id="kpi-section-title" className="text-[20px] font-bold text-[var(--ag-ink)]">
              1. Core Usability KPIs (Lab 7 Human Study &amp; Live Drop-Off Analysis)
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            {/* KPI 1: Task Completion Rate */}
            <div className="rounded-[24px] border border-[var(--ag-secondary-text)] bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-[14px] font-semibold text-[var(--ag-secondary-text)]">
                  Task Completion Rate
                </span>
                <CheckCircle2 className="h-5 w-5 text-[var(--ag-safe)]" />
              </div>
              <p className="mt-2 text-[34px] font-bold leading-none text-[var(--ag-safe)]">100%</p>
              <p className="mt-2 text-[14px] text-[var(--ag-secondary-text)]">
                7 / 7 Think-Aloud participants completed all 3 core safety journeys
              </p>
            </div>

            {/* KPI 2: Average Time-on-Task */}
            <div className="rounded-[24px] border border-[var(--ag-secondary-text)] bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-[14px] font-semibold text-[var(--ag-secondary-text)]">
                  Average Time-on-Task
                </span>
                <Clock className="h-5 w-5 text-[var(--ag-teal)]" />
              </div>
              <p className="mt-2 text-[34px] font-bold leading-none text-[var(--ag-ink)]">57s</p>
              <p className="mt-2 text-[14px] text-[var(--ag-secondary-text)]">
                Lab 7 task average across profile setup, scan &amp; emergency flows
              </p>
            </div>

            {/* KPI 3: Rolling SUS Score */}
            <div className="rounded-[24px] border-2 border-[var(--ag-gold)] bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-[14px] font-semibold text-[var(--ag-secondary-text)]">
                  Rolling SUS Score
                </span>
                <Award className="h-5 w-5 text-[var(--ag-caution)]" />
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <p className="text-[34px] font-bold leading-none text-[var(--ag-ink)]">92.1</p>
                <span className="rounded-full bg-[var(--ag-gold)] px-2.5 py-0.5 text-[14px] font-bold text-[var(--ag-ink)]">
                  Grade A+
                </span>
              </div>
              <p className="mt-2 text-[14px] text-[var(--ag-secondary-text)]">
                Out of 100 across n = 7 external participants (Range: 82.5–100)
              </p>
            </div>

            {/* KPI 4: Drop-off / Highest-Friction Screens (Computed live from Supabase friction_logs) */}
            <div className="rounded-[24px] border border-[var(--ag-secondary-text)] bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-[14px] font-semibold text-[var(--ag-secondary-text)]">
                  Highest-Friction Screens (Live DB)
                </span>
                <ShieldAlert className="h-5 w-5 text-[var(--ag-danger)]" />
              </div>
              <div className="mt-3 space-y-2">
                {(metrics?.dropOffScreens || []).slice(0, 3).map((item) => (
                  <div key={item.screen}>
                    <div className="flex items-center justify-between text-[14px]">
                      <span className="font-semibold capitalize text-[var(--ag-ink)]">
                        {item.screen}
                      </span>
                      <span className="font-medium text-[var(--ag-secondary-text)]">
                        {item.count} ({item.pct}%)
                      </span>
                    </div>
                    <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[var(--ag-mist)]">
                      <div
                        className="h-full rounded-full bg-[var(--ag-teal)]"
                        style={{ width: `${Math.max(8, item.pct)}%` }}
                      />
                    </div>
                  </div>
                ))}
                {(!metrics?.dropOffScreens || metrics.dropOffScreens.length === 0) && (
                  <p className="text-[14px] text-[var(--ag-secondary-text)]">
                    No friction rows recorded yet.
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: LIVE CLOUD & ADAPTIVE AI METRICS (Directly from Supabase) */}
        <section aria-labelledby="cloud-section-title">
          <div className="mb-3 flex items-center gap-2">
            <Cpu className="h-5 w-5 text-[var(--ag-teal)]" />
            <h2 id="cloud-section-title" className="text-[20px] font-bold text-[var(--ag-ink)]">
              2. Live Cloud &amp; Adaptive AI Metrics (Direct Supabase Queries)
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {/* Card A: Users & Scans Distribution */}
            <div className="space-y-4 rounded-[24px] border border-[var(--ag-secondary-text)] bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[14px] font-semibold text-[var(--ag-secondary-text)]">
                    Saved Profiles (user_profiles)
                  </p>
                  <p className="mt-1 text-[30px] font-bold leading-none text-[var(--ag-ink)]">
                    {metrics ? metrics.totalUsers : '—'}
                  </p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--ag-teal)] text-white">
                  <Users className="h-6 w-6" />
                </div>
              </div>
              <p className="text-[14px] text-[var(--ag-secondary-text)]">
                Registered: <strong>{metrics?.registeredUsers ?? 0}</strong> · Guest:{' '}
                <strong>{metrics?.guestUsers ?? 0}</strong>
              </p>

              <div className="border-t border-[var(--ag-border-light)] pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[14px] font-semibold text-[var(--ag-secondary-text)]">
                      Total Scans (scan_history)
                    </p>
                    <p className="mt-1 text-[28px] font-bold leading-none text-[var(--ag-ink)]">
                      {metrics ? metrics.totalScans : '—'}
                    </p>
                  </div>
                  <ScanBarcode className="h-7 w-7 text-[var(--ag-teal)]" />
                </div>

                {/* Stacked Bar: Safe vs Not Safe vs Menu */}
                <div className="mt-3 flex h-3.5 w-full overflow-hidden rounded-full bg-[var(--ag-mist)]">
                  <div
                    className="bg-[var(--ag-safe)]"
                    style={{ width: `${safePct}%` }}
                    title={`Safe: ${metrics?.safeScans || 0}`}
                  />
                  <div
                    className="bg-[var(--ag-danger)]"
                    style={{ width: `${notSafePct}%` }}
                    title={`Not Safe: ${metrics?.notSafeScans || 0}`}
                  />
                  <div
                    className="bg-[var(--ag-teal)]"
                    style={{ width: `${menuPct}%` }}
                    title={`Menu Checks: ${metrics?.menuScans || 0}`}
                  />
                </div>
                <div className="mt-2 flex flex-wrap gap-3 text-[14px]">
                  <span className="font-semibold text-[var(--ag-safe)]">
                    Safe: {metrics?.safeScans ?? 0}
                  </span>
                  <span className="font-semibold text-[var(--ag-danger)]">
                    Not Safe: {metrics?.notSafeScans ?? 0}
                  </span>
                  <span className="font-semibold text-[var(--ag-teal)]">
                    Menu: {metrics?.menuScans ?? 0}
                  </span>
                </div>
              </div>
            </div>

            {/* Card B: Adaptive AI & Friction Breakdown */}
            <div className="rounded-[24px] border border-[var(--ag-secondary-text)] bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[14px] font-semibold text-[var(--ag-secondary-text)]">
                    Live Friction Events (friction_logs)
                  </p>
                  <p className="mt-1 text-[30px] font-bold leading-none text-[var(--ag-ink)]">
                    {metrics ? metrics.totalFrictionEvents : '—'}
                  </p>
                </div>
                <MousePointerClick className="h-7 w-7 text-[var(--ag-caution)]" />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-[16px] border border-[var(--ag-border-light)] bg-[var(--ag-mist)] p-3">
                  <span className="block text-[14px] text-[var(--ag-secondary-text)]">
                    INPUT_ERROR
                  </span>
                  <span className="mt-1 block text-[22px] font-bold text-[var(--ag-danger)]">
                    {metrics?.inputErrors ?? 0}
                  </span>
                </div>
                <div className="rounded-[16px] border border-[var(--ag-border-light)] bg-[var(--ag-mist)] p-3">
                  <span className="block text-[14px] text-[var(--ag-secondary-text)]">
                    DWELL_EXCEEDED
                  </span>
                  <span className="mt-1 block text-[22px] font-bold text-[var(--ag-caution)]">
                    {metrics?.dwellAlerts ?? 0}
                  </span>
                </div>
                <div className="rounded-[16px] border border-[var(--ag-border-light)] bg-[var(--ag-mist)] p-3">
                  <span className="block text-[14px] text-[var(--ag-secondary-text)]">
                    DEAD_TAP
                  </span>
                  <span className="mt-1 block text-[22px] font-bold text-[var(--ag-ink)]">
                    {metrics?.deadTaps ?? 0}
                  </span>
                </div>
                <div className="rounded-[16px] border border-[var(--ag-gold)] bg-[#FFFBEB] p-3">
                  <span className="block text-[14px] text-[var(--ag-ink)]">
                    Adaptive Triggers
                  </span>
                  <span className="mt-1 block text-[22px] font-bold text-[var(--ag-teal)]">
                    {metrics?.adaptiveTriggers ?? 0}
                  </span>
                </div>
              </div>
            </div>

            {/* Card C: User Feedback Sentiment Summary */}
            <div className="flex flex-col justify-between rounded-[24px] border border-[var(--ag-secondary-text)] bg-white p-5 shadow-sm">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[14px] font-semibold text-[var(--ag-secondary-text)]">
                    User Feedback Sentiment (Lab 7 Qualitative)
                  </span>
                  <MessageSquareHeart className="h-6 w-6 text-[var(--ag-teal)]" />
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <p className="text-[30px] font-bold leading-none text-[var(--ag-safe)]">86%</p>
                  <span className="text-[14px] font-semibold text-[var(--ag-ink)]">
                    Positive / High Confidence
                  </span>
                </div>
                <ul className="mt-3 space-y-2 text-[14px] text-[var(--ag-ink)]">
                  <li className="rounded-[14px] bg-[var(--ag-mist)] px-3 py-2">
                    <strong>Praised:</strong> Safe Alternatives, Manual Barcode Entry, Clear Emergency 997 steps.
                  </li>
                  <li className="rounded-[14px] bg-[#FFF8EB] px-3 py-2">
                    <strong>Resolved in Phase 4:</strong> Highlighted Peanuts, Guest vs Profile clarity, Step 1/2 labels.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Live Friction Events Table */}
          <div className="mt-4 overflow-hidden rounded-[24px] border border-[var(--ag-secondary-text)] bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-[var(--ag-border-light)] bg-[var(--ag-ink)] px-5 py-3 text-white">
              <h3 className="text-[16px] font-semibold">
                Recent Real-Time Telemetry Events (Supabase friction_logs)
              </h3>
              <span className="text-[14px] text-[var(--ag-border-light)]">
                Showing latest {metrics?.recentLogs?.length || 0} rows
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-[14px]">
                <thead>
                  <tr className="border-b border-[var(--ag-border-light)] bg-[var(--ag-mist)] text-[var(--ag-ink)]">
                    <th className="px-4 py-3 font-semibold">Time</th>
                    <th className="px-4 py-3 font-semibold">Screen</th>
                    <th className="px-4 py-3 font-semibold">Event Type</th>
                    <th className="px-4 py-3 font-semibold">HCI Principle</th>
                    <th className="px-4 py-3 font-semibold">Detail</th>
                  </tr>
                </thead>
                <tbody>
                  {(metrics?.recentLogs || []).map((log) => (
                    <tr
                      key={log.id}
                      className="border-b border-[var(--ag-border-light)] last:border-0 hover:bg-[#F7FAF9]"
                    >
                      <td className="whitespace-nowrap px-4 py-2.5 text-[var(--ag-secondary-text)]">
                        {log.timestamp || 'Live'}
                      </td>
                      <td className="whitespace-nowrap px-4 py-2.5 font-semibold capitalize">
                        {log.screen}
                      </td>
                      <td className="whitespace-nowrap px-4 py-2.5">
                        <span className="rounded-full bg-[var(--ag-ink)] px-2.5 py-0.5 text-[14px] font-semibold text-white">
                          {log.type}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 text-[var(--ag-teal)]">{log.hciPrinciple}</td>
                      <td className="px-4 py-2.5 text-[var(--ag-ink)]">{log.detail}</td>
                    </tr>
                  ))}
                  {(!metrics?.recentLogs || metrics.recentLogs.length === 0) && (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-4 py-6 text-center text-[var(--ag-secondary-text)]"
                      >
                        No friction events found yet. Interact with the app or wait 6s on a screen
                        to stream live events here.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
