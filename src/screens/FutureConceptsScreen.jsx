import React, { useState } from 'react';
import {
  ArrowLeft,
  BarChart3,
  BrainCircuit,
  MapPin,
  PhoneCall,
  ScanBarcode,
  Sparkles,
  UtensilsCrossed,
  Zap,
  Languages,
  CheckCircle2,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';

export function FutureConceptsScreen({ onNavigateRoute }) {
  const [chefCardOpen, setChefCardOpen] = useState(true);

  return (
    <div dir="ltr" lang="en" className="min-h-screen bg-[var(--ag-mist)] text-left text-[var(--ag-ink)]">
      {/* Header */}
      <header className="border-b-4 border-[var(--ag-gold)] bg-[var(--ag-ink)] px-6 py-4 text-white shadow-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <BrandLogo size={42} />
            <div>
              <h1 className="text-[22px] font-bold leading-tight text-white">
                Future Work · Context-Aware &amp; AI/ML UI Mockups (Chapter 6)
              </h1>
              <p className="text-[14px] text-[var(--ag-border-light)]">
                High-Fidelity 390px Mobile Concepts · Ready for Phase 4 Report Screenshots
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
              onClick={() => onNavigateRoute('/dashboard')}
              className="ag-focus-ring flex min-h-[48px] items-center gap-1.5 rounded-full bg-[var(--ag-gold)] px-4 text-[14px] font-bold text-[var(--ag-ink)] hover:brightness-105"
            >
              <BarChart3 className="h-4 w-4" />
              <span>Live UX Dashboard</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
          {/* CONCEPT 1: Context-Aware Rush Mode */}
          <article className="flex flex-col items-center">
            <div className="mb-3 text-center">
              <span className="rounded-full bg-[var(--ag-ink)] px-3 py-1 text-[14px] font-bold text-[var(--ag-gold)]">
                Concept 1
              </span>
              <h2 className="mt-1.5 text-[20px] font-bold">Context-Aware Rush Mode</h2>
            </div>

            {/* 390px Mobile Mockup */}
            <div className="flex w-full max-w-[390px] min-h-[700px] flex-col justify-between rounded-[38px] border-[6px] border-[#042123] bg-[#000000] p-6 text-white shadow-2xl">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BrandLogo size={34} />
                    <span className="text-[16px] font-bold">Allergy Guard</span>
                  </div>
                  <span className="rounded-full bg-[var(--ag-gold)] px-3 py-1 text-[14px] font-bold text-[var(--ag-ink)]">
                    Auto-Contrast
                  </span>
                </div>

                {/* Rush & Low-Light Detection Banner */}
                <div className="mt-5 rounded-[22px] border-2 border-[var(--ag-gold)] bg-[#1A2424] p-4">
                  <div className="flex items-start gap-2.5">
                    <Zap className="mt-0.5 h-5 w-5 shrink-0 text-[var(--ag-gold)]" />
                    <div>
                      <p className="text-[16px] font-bold text-[var(--ag-gold)]">
                        Rush &amp; Low-Light Detected — Simplified Guard Active
                      </p>
                      <p className="mt-1 text-[14px] text-white/90">
                        Ambient Light: 18 lux · Tap Velocity: High. Secondary menus hidden to cut
                        cognitive load.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Oversized Primary Instant Scan CTA */}
                <div className="mt-6">
                  <div className="flex min-h-[210px] flex-col justify-between rounded-[28px] border-2 border-[var(--ag-gold)] bg-[var(--ag-teal)] p-6 shadow-lg">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--ag-gold)] text-[var(--ag-ink)]">
                      <ScanBarcode className="h-8 w-8" />
                    </div>
                    <div>
                      <p className="text-[26px] font-bold leading-tight text-white">
                        Instant Scan Now
                      </p>
                      <p className="mt-1 text-[16px] text-white/95">
                        1-Tap Rear Camera · Nuts (Severe)
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-4">
                <div className="flex min-h-[60px] items-center justify-center gap-2 rounded-full bg-[var(--ag-danger)] px-5 text-[16px] font-bold text-white">
                  <PhoneCall className="h-5 w-5" />
                  <span>Emergency Call (997)</span>
                </div>
                <p className="text-center text-[14px] text-[var(--ag-border-light)]">
                  3 secondary controls collapsed (Hick&apos;s Law)
                </p>
              </div>
            </div>

            {/* Data-to-ML Pipeline Card */}
            <div className="mt-4 w-full max-w-[390px] rounded-[20px] border border-[var(--ag-secondary-text)] bg-white p-4 text-[14px] shadow-sm">
              <p className="font-bold text-[var(--ag-teal)]">Data-to-ML Pipeline</p>
              <p className="mt-1">
                <strong>(a) Data Input:</strong> Dwell time, rapid tap frequency &amp; contrast
                triggers in Supabase <code>friction_logs</code>.
              </p>
              <p className="mt-1">
                <strong>(b) ML Algorithm:</strong> Context Classification (Random Forest / Decision
                Tree).
              </p>
              <p className="mt-1">
                <strong>(c) HCI Principle:</strong> Hick&apos;s Law &amp; Cognitive Load Reduction.
              </p>
            </div>
          </article>

          {/* CONCEPT 2: NLP Smart Menu Parser & Chef Card */}
          <article className="flex flex-col items-center">
            <div className="mb-3 text-center">
              <span className="rounded-full bg-[var(--ag-ink)] px-3 py-1 text-[14px] font-bold text-[var(--ag-gold)]">
                Concept 2
              </span>
              <h2 className="mt-1.5 text-[20px] font-bold">NLP Smart Menu Parser &amp; Chef Card</h2>
            </div>

            {/* 390px Mobile Mockup */}
            <div className="flex w-full max-w-[390px] min-h-[700px] flex-col justify-between rounded-[38px] border-[6px] border-[#042123] bg-[var(--ag-mist)] p-6 text-[var(--ag-ink)] shadow-2xl">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <UtensilsCrossed className="h-5 w-5 text-[var(--ag-teal)]" />
                    <span className="text-[18px] font-bold">NLP Menu Analysis</span>
                  </div>
                  <span className="rounded-full bg-[var(--ag-ink)] px-3 py-1 text-[14px] font-semibold text-[var(--ag-gold)]">
                    AI NER
                  </span>
                </div>

                {/* Parsed Menu Items with Confidence Scores */}
                <div className="mt-4 space-y-2.5">
                  <div className="rounded-[20px] border border-[var(--ag-secondary-text)] border-s-[8px] border-s-[var(--ag-danger)] bg-white p-3.5 shadow-sm">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[16px] font-bold">Basil Pesto Pasta</span>
                      <span className="rounded-full bg-[var(--ag-danger)] px-2.5 py-0.5 text-[14px] font-bold text-white">
                        Avoid
                      </span>
                    </div>
                    <p className="mt-1 text-[14px] font-medium text-[var(--ag-danger)]">
                      Pesto Sauce → Hidden Pine Nuts (96% confidence)
                    </p>
                  </div>

                  <div className="rounded-[20px] border border-[var(--ag-secondary-text)] border-s-[8px] border-s-[var(--ag-caution)] bg-white p-3.5 shadow-sm">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[16px] font-bold">Crispy Satay Glaze</span>
                      <span className="rounded-full bg-[var(--ag-caution)] px-2.5 py-0.5 text-[14px] font-bold text-white">
                        Careful
                      </span>
                    </div>
                    <p className="mt-1 text-[14px] font-medium text-[var(--ag-caution)]">
                      Glaze Base → Possible Peanut Oil (89% confidence)
                    </p>
                  </div>

                  <div className="rounded-[20px] border border-[var(--ag-secondary-text)] border-s-[8px] border-s-[var(--ag-safe)] bg-white p-3.5 shadow-sm">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[16px] font-bold">Lemon Herb Salmon</span>
                      <span className="rounded-full bg-[var(--ag-safe)] px-2.5 py-0.5 text-[14px] font-bold text-white">
                        Safe
                      </span>
                    </div>
                    <p className="mt-1 text-[14px] text-[var(--ag-secondary-text)]">
                      No nut entities detected (99% confidence)
                    </p>
                  </div>
                </div>

                {/* Bilingual Chef Card Preview */}
                {chefCardOpen && (
                  <div className="mt-4 rounded-[22px] border-2 border-[var(--ag-danger)] bg-white p-4 shadow-md">
                    <div className="flex items-center gap-2 text-[var(--ag-danger)]">
                      <Languages className="h-5 w-5" />
                      <span className="text-[14px] font-bold">BILINGUAL CHEF CARD</span>
                    </div>
                    <p className="mt-1.5 text-[14px] font-bold text-[var(--ag-ink)]">
                      &ldquo;Severe Peanut &amp; Tree Nut Allergy — No nuts, pesto, or shared nut
                      oil.&rdquo;
                    </p>
                    <p dir="rtl" className="mt-1 text-[14px] font-bold text-[var(--ag-teal)]">
                      &laquo;حساسية شديدة من الفول السوداني والمكسرات — يمنع استخدام زيوتها أو
                      صلصاتها.&raquo;
                    </p>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => setChefCardOpen((v) => !v)}
                className="ag-focus-ring mt-4 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[var(--ag-ink)] px-4 text-[16px] font-semibold text-white"
              >
                <Languages className="h-5 w-5 text-[var(--ag-gold)]" />
                <span>Show Bilingual Chef Alert Card</span>
              </button>
            </div>

            {/* Data-to-ML Pipeline Card */}
            <div className="mt-4 w-full max-w-[390px] rounded-[20px] border border-[var(--ag-secondary-text)] bg-white p-4 text-[14px] shadow-sm">
              <p className="font-bold text-[var(--ag-teal)]">Data-to-ML Pipeline</p>
              <p className="mt-1">
                <strong>(a) Data Input:</strong> Menu OCR text &amp; user allergen profile in
                Supabase <code>user_profiles</code>.
              </p>
              <p className="mt-1">
                <strong>(b) ML Algorithm:</strong> NLP Named Entity Recognition (NER) &amp;
                culinary ontology matching.
              </p>
              <p className="mt-1">
                <strong>(c) HCI Principle:</strong> Match Between System &amp; Real World + Error
                Prevention.
              </p>
            </div>
          </article>

          {/* CONCEPT 3: ML Personalized Safe Alternatives & Predictive Alerts */}
          <article className="flex flex-col items-center">
            <div className="mb-3 text-center">
              <span className="rounded-full bg-[var(--ag-ink)] px-3 py-1 text-[14px] font-bold text-[var(--ag-gold)]">
                Concept 3
              </span>
              <h2 className="mt-1.5 text-[20px] font-bold">
                ML Safe Alternatives &amp; Predictive Alerts
              </h2>
            </div>

            {/* 390px Mobile Mockup */}
            <div className="flex w-full max-w-[390px] min-h-[700px] flex-col justify-between rounded-[38px] border-[6px] border-[#042123] bg-[var(--ag-mist)] p-6 text-[var(--ag-ink)] shadow-2xl">
              <div>
                {/* Predictive Geofence Alert */}
                <div className="rounded-[22px] bg-[var(--ag-teal)] p-4 text-white shadow-md">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--ag-gold)]" />
                    <div>
                      <span className="text-[14px] font-bold uppercase tracking-wide text-[var(--ag-gold)]">
                        Predictive Location Guard
                      </span>
                      <p className="mt-0.5 text-[16px] font-bold leading-snug">
                        Supermarket Detected — Nut &amp; Dairy Guard Ready
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <h3 className="text-[20px] font-bold">Picked For You</h3>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ag-gold)] px-3 py-1 text-[14px] font-bold text-[var(--ag-ink)]">
                    <BrainCircuit className="h-4 w-4" />
                    ML Ranked
                  </span>
                </div>
                <p className="mt-1 text-[14px] text-[var(--ag-secondary-text)]">
                  Personalized from your recent Safe &amp; Not-Safe scan history
                </p>

                <div className="mt-4 space-y-3">
                  {[
                    {
                      name: 'SunButter Seed Spread',
                      match: '98% Match',
                      tag: 'Replaces Hazelnut Spread · Nut-Free',
                    },
                    {
                      name: 'Quinoa & Oat Crisps',
                      match: '95% Match',
                      tag: 'Matches your Oats preference · Safe',
                    },
                    {
                      name: 'Coconut Yogurt Cup',
                      match: '93% Match',
                      tag: 'Dairy-Free & Nut-Free certified',
                    },
                  ].map((rec) => (
                    <div
                      key={rec.name}
                      className="rounded-[22px] border border-[var(--ag-secondary-text)] bg-white p-4 shadow-sm"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[16px] font-bold text-[var(--ag-ink)]">
                          {rec.name}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ag-safe)] px-2.5 py-0.5 text-[14px] font-bold text-white">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {rec.match}
                        </span>
                      </div>
                      <p className="mt-1 text-[14px] text-[var(--ag-secondary-text)]">{rec.tag}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[var(--ag-ink)] px-5 text-[16px] font-semibold text-white">
                <Sparkles className="h-5 w-5 text-[var(--ag-gold)]" />
                <span>Open Quick Aisle Scanner</span>
              </div>
            </div>

            {/* Data-to-ML Pipeline Card */}
            <div className="mt-4 w-full max-w-[390px] rounded-[20px] border border-[var(--ag-secondary-text)] bg-white p-4 text-[14px] shadow-sm">
              <p className="font-bold text-[var(--ag-teal)]">Data-to-ML Pipeline</p>
              <p className="mt-1">
                <strong>(a) Data Input:</strong> Past verdicts &amp; flagged ingredients stored in
                Supabase <code>scan_history</code>.
              </p>
              <p className="mt-1">
                <strong>(b) ML Algorithm:</strong> Hybrid Collaborative Filtering &amp; Content-Based
                Recommendation.
              </p>
              <p className="mt-1">
                <strong>(c) HCI Principle:</strong> Recognition Rather Than Recall &amp; Proactive
                Safety.
              </p>
            </div>
          </article>
        </div>
      </main>
    </div>
  );
}
