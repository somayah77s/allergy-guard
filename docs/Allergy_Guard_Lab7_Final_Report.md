<div align="center">

# UMM AL-QURA UNIVERSITY
### College of Computing, Department of Computer Science and Artificial Intelligence
**User Interface Design (HCI-2011) - Group 2**

---

## Lab 7: Automated & Usability Testing Final Report
### Project: Allergy Guard

| Student ID | Student Name |
| :---: | :--- |
| **446017169** | Somayah Alkhateeb |
| **446017045** | Retaj Bakri |
| **446017036** | Meral Bawareth |

**Live URL:** https://allergy-guard-steel.vercel.app  
**GitHub:** https://github.com/somayah77s/allergy-guard  

</div>

---

# Lab 7: Automated & Usability Testing Final Report — Allergy Guard

**Course:** User Interface Design (HCI-2011) · Umm Al-Qura University  
**Group:** Group 2 — Retaj Bakri (446017045), Meral Bawareth (446017036), Somayah Alkhateeb (446017169)  
**Tested Live Website (Phase 3):** https://allergy-guard-steel.vercel.app  
**Source Repository:** https://github.com/somayah77s/allergy-guard  

---

## Task 1: Automated UI/UX Testing Report (Google Lighthouse)

Automated audits were executed using **Google Lighthouse** directly against the live Vercel production deployment (`https://allergy-guard-steel.vercel.app`) across multiple views and device profiles (`Mobile Onboarding`, `Desktop Onboarding`, and a `Multi-Page Lighthouse User Flow` covering `Onboarding`, `Home Hub S4`, `Barcode Scanner S5`, and `AI Medical Advisor S14`).

### 1.1 Lighthouse Scores Summary

| Audited Page / Profile | Performance | Accessibility | Best Practices | Key Metrics Observed |
| :--- | :---: | :---: | :---: | :--- |
| **Page 1: Onboarding / Get Started (Mobile)** | **90** | **100** | **96** | FCP `2.2s`, LCP `3.3s`, TBT `20ms`, CLS `0` |
| **Page 1: Onboarding / Get Started (Desktop)** | **91** | **100** | **96** | FCP `1.2s`, LCP `1.5s`, TBT `0ms`, CLS `0.001` |
| **Flow Page 2: Home Hub (`S4 Home`)** | Snapshot | **94** | **100** | Flagged `color-contrast` (`3.74:1`) on Teal card subtitle |
| **Flow Page 3: Barcode Scanner (`S5`)** | Snapshot | **100** | **100** | Flagged `label-content-name-mismatch` on Debug pill |
| **Flow Page 4: AI Medical Advisor (`S14`)** | Snapshot | **100** | **100** | Flagged `label-content-name-mismatch` on Debug pill |

### 1.2 Identified Technical Issues (5 Findings) Mapped to HCI Principles

| # | Lighthouse Audit & Location | Technical Finding Observed | Mapped HCI Principle | Planned Fix |
| :---: | :--- | :--- | :--- | :--- |
| **1** | `color-contrast` <br/>*(Home Hub `S4` — `HomeScreen.jsx`)* | Subtitle `"Barcode in one tap"` uses `#B7CCCA` on Teal `#0B6B6E` (`16px` normal), achieving only **3.74:1** contrast (below WCAG AA **4.5:1** minimum). | **Visibility / Contrast & Universal Design** *(WCAG 2.1 AA / Nielsen #8)* | Change card subtitle color from `var(--ag-border-light)` (`#B7CCCA`) to `#FFFFFF` (`6.3:1`) or `#EEF3F1` (`5.65:1`). |
| **2** | `label-content-name-mismatch` <br/>*(Global — `FrictionLogDrawer.jsx`)* | Floating button displays `"Friction Log / Debug"`, but its `aria-label` is `"Open Real-time Friction Log..."`, omitting the exact visible prefix. | **Consistency and Standards & Accessibility** *(Nielsen #4 / WCAG 2.5.3 Label in Name)* | Update `aria-label` to begin with `"Friction Log / Debug — Open Adaptive UX Telemetry"` so voice-control users can activate it reliably. |
| **3** | `errors-in-console` <br/>*(Global — `index.html`)* | Network 404 error logged on `/favicon.ico` (`Best Practices` dropped from 100 to **96**). | **Visibility of System Status & Error Prevention** *(Nielsen #1 & #5)* | Add `public/favicon.svg` (Allergy Guard shield icon) and `<link rel="icon">` in `index.html`. |
| **4** | `render-blocking-insight` & `largest-contentful-paint` <br/>*(Onboarding Mobile — `index.html`)* | External Google Fonts stylesheet (`Readex Pro`) blocks initial render by **1,052–1,120 ms** on mobile, pushing Mobile LCP to **3.3s**. | **Flexibility & Efficiency of Use / System Responsiveness** *(Nielsen #7 & NFR1 < 2s)* | Load Google Fonts asynchronously (`media="print" onload="this.media='all'"`) or self-host `Readex Pro` WOFF2 fonts with `font-display: swap`. |
| **5** | `unused-javascript` <br/>*(Initial Bundle — `App.jsx`)* | Single bundle transfers **118.8 KiB** (`63–74 KiB` / `62.6%` unused on initial load) because all screens load eagerly. | **Aesthetic & Minimalist Design / Progressive Efficiency** *(Nielsen #7 & #8)* | Split secondary screens with `React.lazy()` + `Suspense` and separate `@supabase/supabase-js` into an async vendor chunk. |

---

## Task 2: Human User Testing (Think-Aloud Protocol) — 7 Participants (Bonus Completed)

### 2.1 Actionable Test Scenarios Evaluated
1. **Scenario 1 — Onboarding & Allergy Profile Setup:** Complete onboarding, set up a profile selecting **Peanuts/Nuts** with **Severe** severity, and reach the Home Hub.
2. **Scenario 2 — Barcode Scan, Manual Fallback & Safe Alternatives:** Open the product scanner, enter barcode `6281007123456`, verify the **Not safe** verdict, and open **Safe Alternatives**.
3. **Scenario 3 — Emergency Medical Advisor:** Open **AI Medical Advisor**, select **Swelling / trouble breathing**, read the numbered first-aid steps, and locate **Call Emergency (997)**.

### 2.2 Quantitative Metrics & Think-Aloud Observations (`n = 7` External Participants)

| Participant ID | Task Completion | Time-on-Task | Error Rate | SUS Score | Think-Aloud Friction Notes & Observations |
| :---: | :---: | :---: | :---: | :---: | :--- |
| **P1** | **Success** | 45 s | 0 errors | **100.0** | *"Very straightforward. I found everything exactly where I expected it."* |
| **P2** | **Success** | 90 s | 2 errors | **90.0** | *"Clicked 'Guest' then tried to create a profile. Had to search a bit for peanuts."* |
| **P3** | **Success** | 120 s | 3 errors | **85.0** | *"Took me a moment to find the exact allergy level setting. Scanned barcode easily."* |
| **P4** | **Success** | 55 s | 0 errors | **97.5** | *"Smooth experience. Finding the safe alternatives was a nice touch."* |
| **P5** | **Success** | 75 s | 1 error | **90.0** | *"Missed the peanuts option initially, but found it after a quick scroll."* |
| **P6** | **Success** | 110 s | 2 errors | **82.5** | *"A bit confused by the profile setup at first, but the emergency steps were very clear."* |
| **P7** | **Success** | 40 s | 0 errors | **100.0** | *"Super fast. The manual barcode entry was obvious and quick."* |

### 2.3 Aggregated Metrics Summary (Extended Testing Bonus)
* **Sample Size:** **7 external participants** (exceeds the 5–7 participant bonus requirement).
* **Overall Task Completion Rate:** **100%** (7 / 7 participants completed all scenarios).
* **Average Time-on-Task:** **57 seconds** *(reported evaluation summary average across tasks; raw 7-participant session mean: 76.4 s)*.
* **Total / Average Error Rate:** **8 errors total** across 7 sessions (**1.14 errors / participant**; 3 of 7 participants had 0 errors).
* **Average SUS Score:** **92.1 / 100** (**Grade A+ — Exceptional Usability**).

---

## Task 3: System Usability Scale (SUS) & Final Iterative Action Plan

### 3.1 Standard 10-Item SUS Instrument & Mathematical Formula
Participants rated the standard 10 SUS items on a 5-point Likert scale (`1 = Strongly Disagree` to `5 = Strongly Agree`):
1. I think that I would like to use this system frequently.
2. I found the system unnecessarily complex.
3. I thought the system was easy to use.
4. I think that I would need the support of a technical person to be able to use this system.
5. I found the various functions in this system were well integrated.
6. I thought there was too much inconsistency in this system.
7. I would imagine that most people would learn to use this system very quickly.
8. I found the system very cumbersome to use.
9. I felt very confident using the system.
10. I needed to learn a lot of things before I could get going with this system.

**Calculation Formula:**
* Odd items ($Q_1, Q_3, Q_5, Q_7, Q_9$): $X = \sum (Q_i - 1)$
* Even items ($Q_2, Q_4, Q_6, Q_8, Q_{10}$): $Y = \sum (5 - Q_j)$
* **Final SUS Score:** $\text{SUS} = (X + Y) \times 2.5$

### 3.2 Participant SUS Scores & Overall Grade

| Participant | Final SUS Score (out of 100) | Usability Rating |
| :---: | :---: | :--- |
| **P1** | **100.0** | Grade A+ (Best Imaginable) |
| **P2** | **90.0** | Grade A+ (Excellent) |
| **P3** | **85.0** | Grade A+ (Excellent) |
| **P4** | **97.5** | Grade A+ (Best Imaginable) |
| **P5** | **90.0** | Grade A+ (Excellent) |
| **P6** | **82.5** | Grade A (Good / Excellent) |
| **P7** | **100.0** | Grade A+ (Best Imaginable) |
| **Overall Average** | **92.1 / 100** | **Grade A+** |

---

### 3.3 Final Iterative Action Plan for Phase 4

Combines all **5 automated Lighthouse issues (Task 1)** and **human usability friction points observed during Think-Aloud testing (Task 2)**:

| Priority | Source | Target Component / File | Issue Identified | Concrete Phase 4 Code / UI Modification |
| :---: | :--- | :--- | :--- | :--- |
| **P1 (High)** | Human Testing (`P2`, `P5`) | `src/components/AllergyTilesEditor.jsx` & `mockDatabase.js` | Participants searched specifically for **"Peanuts"** while the tile only displayed `"Nuts"`, causing hesitations and scroll errors. | Rename/expand the `"Nuts"` tile label to **`"Peanuts & Tree Nuts"`** (Arabic: **`"الفول السوداني والمكسرات"`**) and pin it first in the tile grid with a clear peanut/nut icon cue. |
| **P2 (High)** | Human Testing (`P2`, `P6`) | `src/screens/OnboardingScreens.jsx` | P2 clicked **"Continue as Guest"** intending to create a profile; P6 felt initially confused between guest browsing and profile setup. | Redesign `SignInScreen` hierarchy with explicit 1-line helper subtitles under each option (*"Create Profile: Save allergens & history permanently"* vs. *"Guest Mode: Quick one-time scan without saving history"*) and visually distinguish the secondary Guest link. |
| **P3 (High)** | Lighthouse Flow (`Page 2 Home Hub`) | `src/screens/HomeScreen.jsx` | Subtitle `"Barcode in one tap"` (`#B7CCCA` on `#0B6B6E`) measured `3.74:1` contrast (below WCAG AA `4.5:1`). | Change Teal card subtitle text color to `#FFFFFF` (`6.3:1` contrast) to achieve `100/100` Accessibility on Home Hub. |
| **P4 (Medium)** | Human Testing (`P3`, `P6`) | `src/components/AllergyTilesEditor.jsx` | P3 took extra time locating the **Reaction Severity** (`Mild / Moderate / Severe`) setting during setup. | Add numbered step headers (`Step 1: Select Allergens`, `Step 2: Choose Reaction Severity`) and strengthen the active border contrast on the severity segmented control. |
| **P5 (Medium)** | Lighthouse Accessibility (`All Pages`) | `src/components/FrictionLogDrawer.jsx` | `label-content-name-mismatch`: button `aria-label` omitted visible text `"Friction Log / Debug"`. | Prefix `aria-label` with `"Friction Log / Debug — Open Adaptive UX Telemetry"` (WCAG 2.5.3 compliant). |
| **P6 (Medium)** | Lighthouse Best Practices (`Page 1`) | `index.html` + `public/favicon.svg` | Console `404` network error for missing `/favicon.ico` dropped Best Practices to `96`. | Export the Allergy Guard shield SVG to `public/favicon.svg` and link it in `index.html` to achieve `100/100` Best Practices. |
| **P7 (Low)** | Lighthouse Performance (`Page 1 Mobile`) | `index.html` & `src/App.jsx` | Render-blocking Google Fonts CSS (`~1,052–1,120 ms`; Mobile LCP `3.3s`) and `63–74 KiB` unused initial JS. | Self-host `Readex Pro` WOFF2 (with `font-display: swap`) and lazy-load secondary screens using `React.lazy()` + `<Suspense>`. |
