# Prompt Engineering Log — Allergy Guard (Phase 3)

**Project:** Allergy Guard (Food Allergy Detection Web Application)  
**Course:** User Interface Design (HCI 2011) — Phase 3: Implementation, Human-Centric AI & Adaptive UX  
**Group:** Group 2 — Retaj Bakri (446017045), Meral Bawareth (446017036), Somayah Alkhateeb (446017169)  

---

## Purpose of This Log
This document records the structured AI prompts, architectural decisions, debugging iterations, and accessibility verifications performed while translating our Phase 2 Figma prototype into a live, Context-Aware & Adaptive React application.

---

### Entry 1: Architecture, Design System Tokens & Accessibility Baseline
* **Date:** 2026-11-25
* **Objective:** Initialize the React + Vite + Tailwind CSS project strictly honoring the Phase 2 Design System (`Allergy Guard Colors`, `Readex Pro` typography, `390x844px` mobile shell, `>= 48x48px` touch targets, `>= 14px` minimum font size, and WCAG 1.4.11 focus/border contrast fixes).
* **Prompt Summary:**
  > *"Build a React + Vite + Tailwind project scaffold for Allergy Guard using exact Figma color tokens (Ink #062F32, Teal #0B6B6E, Gold #C9A24B, Mist #EEF3F1, Safe #0E7A3D, Danger #C62828, Caution #B45F06, Secondary Text #4E6567), Readex Pro font, and CSS custom variables that also support dynamic High-Contrast Mode toggling."*
* **Technical Decision & Rationale:**
  * Selected **React 18 + Vite + Tailwind CSS** so Adaptive UX sensing runs via modular custom React Hooks (`useAdaptiveSensing`) and compiles cleanly for Vercel/Netlify deployment.
  * Used CSS custom properties (`--ag-ink`, `--ag-gold`, etc.) paired with a `.high-contrast` root class so the Accessibility Auto-Contrast Toggle transforms the entire theme instantaneously without re-mounting components.
  * Strictly banned sub-14px text across all utility classes and enforced `min-h-[48px] min-w-[48px]` on interactive controls directly reflecting Phase 2 Accessibility Audit Issues #1, #2, and #3.
* **Challenge & Resolution:**
  * *Challenge:* Ensuring desktop reviewers experience the exact `390x844px` Figma mobile proportions while keeping the layout responsive on real phones and keeping the `Friction Log / Debug` drawer unobstructed.
  * *Resolution:* Framed the app inside a responsive mobile viewport shell (`max-w-[390px]` on desktop with subtle backdrop, full-bleed on mobile) while placing the floating `Friction Log / Debug` toggle and drawer outside the inner screen content flow so touch targets and layout geometry match Figma 1:1.

---

### Entry 2: Designing `useAdaptiveSensing` Custom Hook (Cognitive Load, Dwell Time & Error Sensing)
* **Date:** 2026-11-25
* **Objective:** Implement programmatic DOM and interaction sensing that detects user hesitation (dwell time > 6s), repeated input errors, and dead taps, and feeds real-time Friction Logs plus automatic UX adaptations.
* **Prompt Summary:**
  > *"Create a custom React hook `useAdaptiveSensing` with a configurable dwell threshold (6000ms for clear evaluation visibility) that attaches DOM event listeners (`pointerdown`, `keydown`, `input`, `focusin`) and screen timers. Track: (1) dwell time exceedance on active tasks, (2) repeated input/validation errors, (3) non-interactive dead taps. Trigger three adaptive responses: Contextual Simplification/Hinting (Hick's Law), Dynamic Error Recovery (Nielsen #5/#9), and Auto High-Contrast Mode (Universal Design) when cumulative friction crosses threshold."*
* **Technical Decision & Rationale:**
  * Chose a `6,000 ms` (6s) dwell threshold so evaluators can observe real-time hesitation detection and contextual UI adaptation quickly during live testing without waiting an unrealistic 30–60 seconds.
  * Added a `dead-tap` listener that checks `e.target.closest('button, a, input, select, [role="button"], [data-interactive="true"]')` to detect user confusion (tapping static labels/frames thinking they are clickable) — especially critical on scanner screens.
  * Structured `frictionLogs` as immutable timestamped entries (`id`, `time`, `type`, `screen`, `detail`, `hciPrinciple`, `adaptationApplied`) ready for local viewing and future Step 2 cloud persistence (Firebase/Supabase).

---

### Entry 3: Core Screens Implementation & Data Separation (Local-First Storage)
* **Date:** 2026-11-25
* **Objective:** Implement the core Phase 2 journeys (Onboarding/Guest, Allergy Profile Setup, Home Hub, Barcode Scanner + Manual Entry + Safe Alternatives, Menu/Dish Scanner + Risk Report, History + Filters, AI Medical Advisor + 997 Emergency Sheet) with clean service separation.
* **Prompt Summary:**
  > *"Translate the core Allergy Guard screens from the Phase 2 report into modular React components. Ensure every scanner verdict (Safe, Unsafe, Careful, Product Not Found) dynamically evaluates against the user's actual selected allergens and severity rather than hardcoded static outcomes. Isolate profile and scan history state in a clean local storage data service so Step 2 Firebase/Supabase integration requires minimal refactoring."*
* **Technical Decision & Rationale:**
  * Built `src/data/mockDatabase.js` with realistic products (8–13 digit barcodes), restaurant menus, safe alternatives, and medical advisor first-aid steps, evaluated dynamically against `userProfile.allergens`.
  * Enforced all Phase 2 Heuristic Evaluation fixes:
    * `0.8s` `"Checking product..."` indicator on barcode viewfinder scan (Problem #2).
    * `8–13 digit` validation on manual barcode entry with `"Product not found"` Caution fallback for unknown barcodes (Problem #1 — zero tolerance for false negatives).
    * Explicit helper captions (`"Tap the frame to scan"`, `"Tap Capture to read the menu"`) (Problem #3).
  * Implemented working **English / Arabic (EN / AR)** language switching with automatic `dir="rtl"` / `dir="ltr"` support using `Readex Pro`.

---

### Entry 4: Tailwind CSS Variable & High-Contrast Specificity Debugging
* **Date:** 2026-11-25
* **Objective:** Verify CSS compilation and ensure High-Contrast Mode reinforces outer card borders without overriding semantic risk bands on restaurant dish cards.
* **Challenge & Resolution:**
  * *Challenge 1:* Tailwind v3 opacity modifiers (`bg-[var(--ag-gold)]/20`) cannot compute alpha channels over CSS variables directly; replaced with explicit RGBA styling and hex tokens (`rgba(201, 162, 75, 0.2)` and `#0B6B6E/30`).
  * *Challenge 2:* Global `.high-contrast .ag-card` border `!important` rules risked flattening the 8px colored start-edge risk band (`Avoid` / `Careful` / `Safe`) on `MenuScannerScreen` dish cards. Separated `.ag-dish-card` so the outer border strengthens to `2.5px #000000` while preserving the `8px` high-contrast risk indicator (`#9B0000`, `#8A3F00`, `#005A24`).
  * *Challenge 3:* Windows PowerShell ExecutionPolicy restricted `npm.ps1`; documented executing `npm.cmd` and bundling `vite` explicitly in `package.json` `devDependencies` for reproducible builds.

---

### Entry 5: Cloud Database Integration (Supabase PostgreSQL — Phase 3 Bonus)
* **Date:** 2026-11-28
* **Objective:** Integrate the Allergy Guard frontend with a live PostgreSQL cloud database via Supabase (`@supabase/supabase-js`) to dynamically store and retrieve user allergy profiles, scan history, and real-time Adaptive UX friction logs.
* **Prompt Summary:**
  > *"Create a PostgreSQL schema (`supabase/schema.sql`) with three tables (`user_profiles`, `scan_history`, `friction_logs`), Row Level Security policies for client evaluation, and a hybrid `dataService` layer (`src/services/dataService.js`) that writes immediately to localStorage and asynchronously syncs to Supabase when `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are configured. Expose live DB sync status and a 'Test DB' check inside `FrictionLogDrawer` and `ProfileScreen`."*
* **Technical Decision & Rationale:**
  * Selected **Supabase (PostgreSQL)** because relational tables (`user_profiles`, `scan_history`, `friction_logs`) with `text[]` array columns map naturally to user allergens and flagged ingredients, and setup requires only two environment variables plus one SQL script.
  * Implemented a **Local-First Hybrid Sync** pattern: UI interactions update local state and `localStorage` immediately (preserving <2s NFR1 responsiveness), while `dataService` performs cloud `upsert`/`insert`/`select` calls in the background and falls back gracefully when `.env` credentials are absent.
  * Connected `useAdaptiveSensing` directly to `dataService.addFrictionLog` so every dwell-time trigger, validation error, dead tap, and auto-contrast transition is persisted in PostgreSQL for quantitative evaluation.
* **Challenge & Resolution:**
  * *Challenge:* Ensuring the app remains 100% functional before and after environment credentials are added, and giving evaluators immediate proof that cloud persistence is active.
  * *Resolution:* Guarded `createClient` in `src/lib/supabaseClient.js` against missing/placeholder `.env` values, and added a reactive `subscribeSyncState` indicator + `"Test DB"` verification button directly inside the `Friction Log / Debug` drawer and Profile settings.

---

### Entry 6: Live Supabase Data API Permissions (`GRANT`), Migration & End-to-End Verification
* **Date:** 2026-11-28
* **Objective:** Connect the workspace directly to the live Supabase project (`allergy-guard`), configure `.env` with the publishable API key, resolve PostgreSQL Data API permissions, and verify live read/write operations across all three tables.
* **Challenge & Resolution:**
  * *Challenge:* Initial end-to-end verification using `@supabase/supabase-js` threw Postgres error `42501: permission denied for table user_profiles` even though RLS policies existed. In PostgreSQL/Supabase, RLS policies govern row visibility, while `anon` and `authenticated` roles still require explicit table-level `GRANT SELECT, INSERT, UPDATE, DELETE` privileges when tables are created via SQL.
  * *Resolution:* Applied a dedicated Supabase migration (`grant_data_api_table_privileges`) and updated `supabase/schema.sql` with explicit `GRANT USAGE ON SCHEMA public` and table privileges for `anon, authenticated`. Re-ran the verification script and confirmed live `upsert`/`select`/`insert`/`delete` across `user_profiles`, `scan_history`, and `friction_logs`, plus zero security lints via Supabase Security Advisors.

---

### Entry 7: GitHub Repository & Live Vercel Production Deployment
* **Date:** 2026-11-28
* **Objective:** Publish clean source code to GitHub and deploy the production application to Vercel with Supabase environment variables configured.
* **Deliverables Verified:**
  * **GitHub Repository:** https://github.com/somayah77s/allergy-guard (Public, `.env` excluded via `.gitignore`)
  * **Live Production URL:** https://allergy-guard-steel.vercel.app (`HTTP 200 OK`, Vite bundle built with `VITE_SUPABASE_URL` & `VITE_SUPABASE_ANON_KEY`)

---

### Entry 8: Real Live Rear-Camera Integration (`react-webcam` + `@zxing/browser`)
* **Date:** 2026-11-30
* **Objective:** Replace static camera placeholders in `BarcodeScannerScreen.jsx` and `MenuScannerScreen.jsx` with live browser camera streaming (`facingMode: "environment"`), automatic real-time barcode decoding, and live menu photo capture per instructor feedback.
* **Prompt Summary:**
  > *"Install `react-webcam` and `@zxing/browser`. Upgrade `BarcodeScannerScreen` and `MenuScannerScreen` to request real rear-camera access (`facingMode: 'environment'`), render a live video viewfinder matching the Allergy Guard Design System, auto-decode physical barcodes continuously via `BrowserMultiFormatReader`, capture still screenshots on Menu Capture, and provide graceful permission-denied/demo fallbacks."*
* **Technical Decision & Rationale:**
  * Combined `react-webcam` (`videoConstraints={{ facingMode: 'environment' }}`) with `@zxing/browser` (`BrowserMultiFormatReader.decodeFromVideoElement`) so mobile browsers automatically open the rear camera while laptops fall back smoothly to the available webcam.
  * Used `decodeFromVideoElement` directly on `webcamRef.current.video` to avoid opening competing `MediaStream` instances, and enforced strict scanner cleanup (`controls.stop()`) on navigation or popup opening so the camera hardware releases immediately.

---

### Entry 9: Figma-Matched Real Authentication & Google Account Chooser (`Supabase Auth`)
* **Date:** 2026-11-30
* **Objective:** Redesign the Sign-In (`S2`) screen to match the Figma prototype 1:1 (Email, Password, Sign In, `or` divider, `Continue with Google`, `Create new account`, Guest skip), hide saved accounts from the default view, surface saved accounts inside a Google-style Account Chooser bottom sheet (`S2a`) alongside real Google OAuth, and wire real Email/Password authentication (`signInWithPassword`, `signUp`, `signInWithOAuth`, `onAuthStateChange`) into `user_profiles`.
* **Technical Decision & Rationale:**
  * Isolated all authentication calls in `src/services/authService.js` and synchronized authenticated Supabase Auth `user.id` records directly into `public.user_profiles` via `dataService`.
  * Handled both immediate-session signup (navigates straight to `S3 Allergy Setup`) and email-confirmation-required signup gracefully without losing the profile record.

---

### Entry 10: Phase 4 UI/UX Refinements, Live Supabase Dashboard (`/dashboard`) & Future AI/ML Concepts (`/future-concepts`)
* **Date:** 2026-12-13
* **Objective:** Implement 5+ tangible UI/UX & Lighthouse refinements from Lab 7 & AI-assisted testing, build a live Post-Launch UX Monitoring Dashboard (`/dashboard`) backed by Supabase queries, create 3 High-Fidelity Future AI/ML mobile mockups (`/future-concepts`), and configure SPA routing on Vercel.
* **Implemented Refinements & Features:**
  * Updated `S2` subtitle & guest-mode persistence note, pinned `Peanuts & Tree Nuts` first with `Step 1 / Step 2` labels and stronger severity contrast (`S3`), fixed `color-contrast` (`#FFFFFF` on Teal = `6.3:1`) and added visible `Contrast` label (`S4`), separated demo scan bar below viewfinder to remove `Retry Camera` overlap (`S5`), prioritized Emergency symptoms with `EMERGENCY` badges and exact-name adaptive guidance (`S14`), added `public/favicon.svg`, and fixed `label-content-name-mismatch` on `FrictionLogDrawer`.
  * Added `dataService.fetchDashboardMetrics()` and `DashboardScreen` (`/dashboard`) displaying Lab 7 KPIs + live Supabase metrics (`user_profiles`, `scan_history`, `friction_logs`, dynamic drop-off screen ranking, sentiment summary, and refreshable telemetry table).
  * Created `FutureConceptsScreen` (`/future-concepts`) showcasing 3 `390px` high-fidelity mockups (Rush Mode, NLP Menu Parser + Bilingual Chef Card, ML Safe Alternatives + Predictive Location Guard) with Data-to-ML pipeline explanations, plus `vercel.json` SPA rewrites and updated `README.md`.

---

## HCI Principles & Accessibility Mapping Table (Phase 3 Section 3 Deliverable)

| Adaptive UX Feature | Implementation Logic | HCI / Accessibility Principle | Impact / Human-Centric Goal |
| :--- | :--- | :--- | :--- |
| **Dynamic Error Adaptation** | `useAdaptiveSensing` tracks invalid barcode entries (< 8 digits), empty allergen submits, and dead taps (`reportError`), showing inline correction hints and 1-tap sample recovery pills. | **Nielsen's Heuristics #5 & #9:** Error Prevention & Recovery | Prevents false-negative safety verdicts on damaged/short barcodes and removes user frustration via proactive recovery. |
| **Cognitive Load Reduction (Dwell Adaptation)** | DOM listeners + 250ms timer measure inactivity (`dwellThresholdMs = 6000ms`). On hesitation, `isSimplifiedMode` hides secondary clutter (e.g., optional custom inputs/preset switchers), pulses the primary CTA, and surfaces a contextual `AdaptiveBanner`. | **Hick's Law** & **Cognitive Load Theory** | Reduces visual decision time in stressful restaurant or grocery situations by surfacing the single most important next action. |
| **Auto-Contrast for Accessibility** | Tracks cumulative friction events (`errorCount + deadTapCount + dwellTriggers >= 3`) and automatically toggles `.high-contrast` CSS variables (`#000000` / `#FFFFFF` / `#FFD600`, thickened `2.5px` borders) with a polite undo notice. | **Universal Design / Inclusive Design** & **WCAG 2.1 AA / 1.4.11** | Assists users experiencing visual fatigue, low-light restaurant glare, or stress without forcing them to hunt through settings. |
| **Real-Time Friction Log & Cloud Telemetry** | Captures timestamped events (`DWELL_EXCEEDED`, `INPUT_ERROR`, `DEAD_TAP`, `AUTO_CONTRAST`) in `useAdaptiveSensing`, displays them in `FrictionLogDrawer`, and persists them to Supabase `friction_logs`. | **Nielsen #1:** Visibility of System Status & **Data-Driven Usability Iteration** | Provides transparent observability for evaluators and records empirical friction data to guide Phase 4 refinements. |
| **Bilingual & Enforced Touch/Text Floor** | `TRANSLATIONS` supports English (`LTR`) and Arabic (`RTL`) with `Readex Pro`, enforcing `>= 14px` text everywhere and `>= 48x48px` touch targets on all buttons and floating navigation items. | **WCAG 2.1 AA (Target Size & Readability)** | Directly resolves Phase 1/2 user pain points (61.8% reporting small ingredient fonts and one-handed mobile scanning). |

---
*(Phase 3 implementation, Supabase integration, GitHub repository, and Vercel live deployment complete. Ready for Phase 3 PDF compilation and Lab 7 testing.)*
