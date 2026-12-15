# SocioSkool — Civic Crisis & UDL Citizenship Lab

[![Live Demo](https://img.shields.io/badge/Live%20Demo-socioskool.vercel.app-0284c7?style=for-the-badge)](https://socioskool.vercel.app)
[![License: MIT + CC BY-SA 4.0](https://img.shields.io/badge/License-MIT%20%2B%20CC--BY--SA%204.0-10b981?style=for-the-badge)](./LICENSE)
[![Standards: UDL 3.0 & RFCDC](https://img.shields.io/badge/Standards-CAST%20UDL%203.0%20%E2%80%A2%20RFCDC-6366f1?style=for-the-badge)](#international-standards-alignment)

**SocioSkool** is an open-source, offline-first **Civic & Digital Citizenship Lab** built around interactive 5-turn decision simulations, non-stigmatizing **Universal Design for Learning (UDL 3.0)** study styles, and **zero-PII classroom diagnostics**.

> **Ελληνικά (Σύνοψη):** Το **SocioSkool** είναι ένα ανοιχτό ψηφιακό εργαστήριο Πολιτειότητας και Κοινωνικής & Πολιτικής Αγωγής (ΚΠΑ Γ΄ Γυμνασίου + δίγλωσσα διεθνή σενάρια EL/EN) με Προσομοιωτή Κρίσεων 5 γύρων, Προβολέα Τάξης με Plot Twist & Ομάδες Τακτικής, 4 μη-στιγματιστικούς τρόπους μελέτης UDL, SmartLinks και τοπικό Σαρωτή QR χωρίς αποθήκευση προσωπικών δεδομένων.

---

## Core Educational Pillars

1. **5-Turn Civic Crisis Simulator (EL & EN)**
   - **Cameras & AI at School** — biometric surveillance vs. privacy, GDPR Art. 8, presumption of innocence (ECHR Art. 6).
   - **The €50,000 Youth Municipal Budget** — participatory budgeting, minority inclusion, public procurement transparency.
   - **Viral Deepfake Before Elections** — EU Digital Services Act (DSA), free speech vs. anti-defamation, restorative justice.
   - Tracks 4 live tension meters (**Safety**, **Rights**, **Trust**, **Budget**), triggers institutional alerts, generates a dynamic **Newspaper Front Page** & **Citizen Archetype**, and finishes with a 3-prompt **Council of Europe RFCDC** debrief.

2. **Inclusion Without Stigma (CAST UDL 3.0 + WCAG 2.2 AA)**
   - **4 Study Styles**: *Full Explorer*, *Clear Reading* (warm cream canvas, Greek+Latin Noto Sans webfont, wide spacing), *Calm Step-by-Step* (no harsh sounds/confetti, max 3 items/batch), *Simple Words* (XL typography + neural TTS).
   - **Teacher SmartLink Builder (`?view=&scenario=&style=&lang=en&lock=1&note=`)**: one link or QR card boots the classroom directly into the target activity with pre-configured UDL & language settings.
   - **SecondLook Spaced Repetition**: client-side 3-box Leitner mastery queue for missed items.
   - **Bilingual Neural TTS (`/api/tts`)** with instant client-side Web Speech fallback.

3. **Zero-PII Classroom Projector & QR Diagnostic Scanner**
   - **Classroom Projector Modal**: big-screen dilemma voting with **Round 1 → Plot Twist Reveal → Round 2 Opinion Shift (%)** + 2–4 Team **Tactical Squad Showdown** (*Shield*, *Double Points*, *Constitutional Veto*).
   - **Teacher QR Scanner**: client-side webcam + JSON paste decoding of anonymous student passes (Zero-PII, no accounts, no cloud database), highlighting Top 3 class review priorities, aggregated questions, and a 1-click **Pilot Impact Report (CSV / JSON / Printable Brief)**.

4. **Classroom Pilot Evidence Tooling**
   - Optional 15-second anonymous **Pre/Post 3-item Civic Reasoning Check** inside Crisis Simulator, capturing confidence gain (`+Δ`), UDL style adoption, and archetype distribution without collecting personally identifiable student data.

---

## International Standards Alignment

| Framework | How SocioSkool Implements It |
| :--- | :--- |
| **CAST UDL 3.0** | 4 non-stigmatizing learner-named presets, SmartLink classroom presets, Leitner SecondLook, bilingual neural TTS |
| **Council of Europe RFCDC** | Values, Attitudes, Skills, Knowledge & Critical Understanding explicitly surfaced in every Crisis Debrief & Dilemma |
| **WCAG 2.2 AA** | Native Greek & Latin Noto Sans / Inter `@fontsource` bundles, high contrast, `xlarge` text scale, keyboard & Escape modal navigation |
| **GDPR-by-Design (Zero-PII)** | 100% local `localStorage` persistence, anonymous alias QR passes, client-side webcam decoding, zero student logins or telemetry |

---

## Local Development & Verification

Requirements: **Node.js >= 20** and **npm**.

```bash
npm ci
npx vitest run
npm run build
npm run dev
```

For Android packaging via Capacitor: `npm run android:sync`.

---

## Extending Scenario Packs (eTwinning / Erasmus+)

Teachers and contributors can translate existing scenarios or contribute new 5-turn civic dilemmas in `src/data/` following the [`CrisisScenario`](src/types/crisisSim.ts) JSON/TypeScript contract. See [CONTRIBUTING.md](./CONTRIBUTING.md) for the complete schema, meter-balance guidelines, and PR checklist.

---

## 4-Week Classroom Pilot Protocol (Zero-PII)

1. Generate a **SmartLink QR Card** for your target class language (`?lang=el` or `?lang=en`) and UDL preset.
2. Have students run a 5-turn Crisis Scenario with the optional 15-second **Pre/Post Pilot Reflection** enabled and export their anonymous QR Homework Pass (`Student #01`..`Student #25`).
3. Scan or paste the class passes locally inside **Teacher QR Scanner** and export the **Pilot Impact Brief (HTML/Print + JSON + CSV)** for eTwinning, Erasmus+, or school evaluation reports.

---

## License

- **Source code**: [MIT License](./LICENSE) — Copyright (c) 2026 ANASKALLI (Anastasios Kallinikos)
- **Original Crisis Scenarios & Educational Materials**: [CC BY-SA 4.0](./CONTENT_LICENSE.md)
