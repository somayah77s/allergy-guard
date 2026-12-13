# Allergy Guard — Food Allergy Detection App (HCI 2011 · Phases 1–4)

**Scan it. Know it. Eat it.**  
An accessible, context-aware, full-stack web application built for **User Interface Design (HCI 2011)** at **Umm Al-Qura University** (College of Computing, Department of Computer Science & AI).

### Team Members — Group 2
* **Somayah Alkhateeb** (`446017169`)
* **Retaj Bakri** (`446017045`)
* **Meral Bawareth** (`446017036`)

---

## Project Links
* **Live Production App (Vercel):** https://allergy-guard-steel.vercel.app
* **Live UX & AI Monitoring Dashboard (Bonus +2):** https://allergy-guard-steel.vercel.app/dashboard
* **Future Work AI/ML UI Mockups (Chapter 6):** https://allergy-guard-steel.vercel.app/future-concepts
* **GitHub Repository:** https://github.com/somayah77s/allergy-guard
* **Figma Prototype (Phase 2):** [Allergy Guard Clickable Prototype](https://www.figma.com/proto/xISC40ID0y7GgNfbdOwNsR/Allergy-Guard-%E2%80%93-Lab-6--Prototype---Design-System-?node-id=0-1&t=bw4TWZnnF2a5cHyj-1)
* **Lab 7 Final Report (Markdown / PDF):** [docs/Allergy_Guard_Lab7_Final_Report.md](./docs/Allergy_Guard_Lab7_Final_Report.md) · [docs/Allergy_Guard_Lab7_Kit_and_Automated_Report.pdf](./docs/Allergy_Guard_Lab7_Kit_and_Automated_Report.pdf)

---

## Tech Stack
* **Frontend:** React 18, Vite 7, Tailwind CSS v3, Lucide React Icons (`Readex Pro` bilingual typography)
* **Live Camera & Barcode Scanning:** `react-webcam` (`facingMode: "environment"` rear camera) + `@zxing/browser` (automatic real-time barcode decoding)
* **Backend & Cloud Database:** **Supabase** (PostgreSQL + Row Level Security + Supabase Auth Email/Password & Google Chooser / OAuth)
* **Hosting & CI:** Vercel Production (`vercel.json` SPA rewrites)

---

## Supabase Database Schema (`supabase/schema.sql`)
1. **`public.user_profiles`:** Stores user ID, name, email, guest flag, selected `allergens` (`text[]`), `severity` (`Mild | Moderate | Severe`), `high_contrast`, and `lang`.
2. **`public.scan_history`:** Stores barcode scans and restaurant menu risk reports (`status: safe | not_safe | menu_check`, `flagged` allergens, summaries, timestamps).
3. **`public.friction_logs`:** Captures real-time Adaptive UX telemetry (`DWELL_EXCEEDED`, `INPUT_ERROR`, `DEAD_TAP`, `AUTO_CONTRAST`, `CONTRAST_TOGGLE`) mapped to HCI principles.

---

## Application Routes
* **`/` — Core Mobile Application (`390×844px` Design System):**
  * Splash, Get Started (`EN / AR` RTL/LTR), Real Supabase Auth Sign-In (`S2`) + Google Account Chooser Modal (`S2a`) + Create Account Modal (`S2b`) + Temporary Guest Mode.
  * Step-numbered Allergy Setup (`Peanuts & Tree Nuts` pinned first, `Step 1` & `Step 2` severity selector).
  * Home Hub (`S4`), Live Rear-Camera Barcode Scanner (`S5`) + Manual Fallback (`S5a`) + Safe Alternatives (`S15`), Live Rear-Camera Menu Scanner & Risk Report (`S9–S11`), Filterable Scan History (`S7`), Profile & Preferences (`S13`), and AI Medical Advisor (`S14` with Emergency options pinned first & 997 dialer).
  * **Adaptive UX (`useAdaptiveSensing`):** `6.0s` dwell-time hesitation detection (Hick's Law simplification + contextual guidance), repeated error recovery, dead-tap sensing, auto High-Contrast mode, and floating `Friction Log / Debug` drawer.
* **`/dashboard` — Live Post-Launch UX & AI Monitoring Dashboard:**
  * Displays Lab 7 Core Usability KPIs (`100%` Completion Rate, `57s` Avg Time-on-Task, `92.1 / 100 Grade A+` Rolling SUS) alongside live Supabase queries for Drop-off/Highest-Friction Screens, `user_profiles`, `scan_history` verdict split, `friction_logs` breakdown, User Feedback Sentiment, and live event stream.
* **`/future-concepts` — Future Work AI/ML UI Mockups (Chapter 6):**
  * Showcases 3 High-Fidelity `390px` mobile concepts (*Context-Aware Rush Mode*, *NLP Smart Menu Parser & Chef Card*, *ML Personalized Safe Alternatives & Predictive Alerts*) with explicit Data-to-ML pipelines.

---

## Phase 4 Refinements Implemented (Before & After)
* **Sign-In & Guest Clarity (`S2`):** Updated subtitle for email sync clarity and added temporary local-only explanation under Guest Mode.
* **Allergy Setup (`S3`):** Renamed `Nuts` to `Peanuts & Tree Nuts` (`الفول السوداني والمكسرات`) as the first tile, numbered `Step 1` / `Step 2`, and strengthened selected severity contrast.
* **WCAG AA Contrast & Labeling (`S4`, Global):** Raised Teal card subtitle to `#FFFFFF` (`6.3:1`), added visible `Contrast` label next to the Eye icon, added `public/favicon.svg` (fixing 404), and fixed `label-content-name-mismatch` on `Friction Log / Debug`.
* **Scanner Layout (`S5`):** Separated the demo scan bar cleanly below the viewfinder to eliminate overlap with `Retry Camera`.
* **Emergency Priority (`S14`):** Moved Emergency options to the top with bold `EMERGENCY` badges and updated Adaptive Assistant guidance to name the exact option.

---

## Local Development

```bash
npm install
cp .env.example .env
# Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env
npm run dev
```
