# Allergy Guard — Food Allergy Detection App (HCI 2011 · Phase 3)

**Scan it. Know it. Eat it.**  
An accessible, context-aware React web application built for **User Interface Design (HCI 2011)** at **Umm Al-Qura University** (Group 2: Retaj Bakri, Meral Bawareth, Somayah Alkhateeb).

* **Live Deployment URL:** https://allergy-guard-steel.vercel.app
* **GitHub Repository:** https://github.com/somayah77s/allergy-guard
* **Lab 7 Final Report (Markdown):** [docs/Allergy_Guard_Lab7_Final_Report.md](./docs/Allergy_Guard_Lab7_Final_Report.md)
* **Lab 7 Final Report (PDF):** [docs/Allergy_Guard_Lab7_Kit_and_Automated_Report.pdf](./docs/Allergy_Guard_Lab7_Kit_and_Automated_Report.pdf)

## Key Features
* **Faithful Figma Design System Implementation:** `390×844px` mobile-first layout, `Readex Pro` typography (`>= 14px` enforced), `>= 48×48px` touch targets, and WCAG 2.1 AA / 1.4.11 color & focus ring contrast.
* **Bilingual Support (`EN / AR`):** Instant switching between English (`LTR`) and Arabic (`RTL`).
* **Core Safety Journeys:**
  * Onboarding, preset personas (**Omar Al-Ghamdi**, **Sarah**), custom setup, and Guest mode.
  * **Barcode Scanner** (`0.8s` checking state, `8–13` digit validation fallback, `"Product not found"` Caution state, Safe/Unsafe verdicts, and **Safe Alternatives**).
  * **AI Menu / Dish Scanner** (`1.5s` analysis, per-dish `Avoid / Careful / Safe` risk bands).
  * **Scan History** with filtering and verdict reopening.
  * **AI Medical Advisor** with numbered emergency steps and direct **997** call trigger.
* **Human-Centric AI & Adaptive UX (`useAdaptiveSensing`):**
  * **Cognitive Load & Hesitation Sensing:** DOM listeners + `6.0s` dwell timer trigger **Hick's Law** UI simplification and contextual guidance banners.
  * **Dynamic Error Adaptation:** Detects validation errors & non-interactive dead taps, offering proactive recovery tips (**Nielsen #5 & #9**).
  * **Auto High-Contrast Accessibility Toggle:** Automatically activates High-Contrast theme after repeated friction events (**Universal Design**).
  * **Real-Time Friction Log / Debug Drawer:** Live telemetry modal showing dwell progress, error counters, and event stream.
* **Cloud Persistence (Supabase PostgreSQL):** Hybrid local-first + cloud sync storing `user_profiles`, `scan_history`, and `friction_logs`.

## Local Development

```bash
npm install
cp .env.example .env
# Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env
npm run dev
```

## Database Setup
Run `supabase/schema.sql` inside your Supabase SQL Editor to create `user_profiles`, `scan_history`, and `friction_logs` with Data API permissions and RLS policies.
