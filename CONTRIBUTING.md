# Contributing to SocioSkool (eTwinning & Open-Source Teachers Guide)

Thank you for helping grow **SocioSkool** into an open, multilingual, UDL-first civic education lab!

Whether you are translating dilemmas into another European language, contributing a new **5-Turn Civic Crisis Scenario**, or improving accessibility/tests, every pull request is welcome.

---

## 1. Contributing a New Crisis Scenario Pack

Every Crisis Simulator scenario conforms to the `CrisisScenario` interface in [`src/types/crisisSim.ts`](src/types/crisisSim.ts). Each scenario must model realistic civic tradeoffs across the four tension meters (`safety`, `rights`, `trust`, `budget` — each initialized at `55` and clamped `0..100`).

### Minimal Schema Blueprint

```json
{
  "id": "clean-air-school-zone",
  "title": "Car-Free School Zone Dilemma",
  "subtitle": "5-Turn Crisis Simulator • Public Health, Mobility & Local Governance",
  "roleTitle": "Student Representative on the Mobility Committee",
  "briefing": "Context briefing explaining the municipal conflict and why there is no single effortless choice...",
  "initialMeters": { "safety": 55, "rights": 55, "trust": 55, "budget": 55 },
  "turns": [
    {
      "id": "cz-turn-1",
      "roundNumber": 1,
      "title": "Round 1: Pedestrianizing the Main Gate",
      "situation": "Delivery vans and parents complain about the new morning barrier...",
      "choices": [
        {
          "id": "cz-t1-strict-ban",
          "label": "Enforce strict zero-car buffer 07:30–16:00",
          "summary": "Immediate safety for walkers; disrupts local shop deliveries.",
          "effects": { "safety": 18, "rights": 6, "trust": -12, "budget": -10 },
          "consequence": "Air quality improves outside the gate, but shopkeepers file an urgent petition.",
          "institutionalNote": "Municipal Subsidiarity & Proportionality: Explain the legal/institutional principle tested here."
        }
      ]
    }
  ],
  "debriefProtocol": [
    {
      "id": "cz-deb-1",
      "rfcdcCompetence": "Valuing human dignity & democratic participation (CoE RFCDC)",
      "question": "Open reflection prompt for plenary discussion..."
    }
  ]
}
```

### Pedagogical Balance Checklist

Before submitting a new scenario or translation:
- **Exactly 5 turns** (`roundNumber` `1..5`), each with **3 distinct, plausible choices** (avoid obvious comic-book "good vs. evil" labels).
- **Zero-free-lunch rule**: every choice should trade off at least two meters (e.g., gaining `+safety` or `+budget` creates pressure on `-rights`, `-trust`, or `-budget`).
- **Institutional Compass**: include a short `institutionalNote` grounded in constitutional law, GDPR, EU Digital Services Act, UNCRC, or Council of Europe RFCDC principles.
- **RFCDC Debrief**: provide **3 debrief questions** linking student choices back to democratic culture.
- **Zero-PII**: never request student names, emails, or personal identifiers in scenario text or outputs.

---

## 2. Adding a Language Translation

1. Mirror the `UIStrings` structure in [`src/services/i18n.ts`](src/services/i18n.ts).
2. Add translated scenario arrays matching `src/data/crisisScenarios.ts` (preserving identical `id`, `roundNumber`, `choice.id`, `effects`, and `initialMeters`).
3. Verify the voice code exists in `api/tts.js` (e.g. via `msedge-tts` neural voice) or browser `speechSynthesis` fallback.

---

## 3. Local Verification Before Opening a PR

All pull requests are automatically checked by [`.github/workflows/ci.yml`](.github/workflows/ci.yml):

```bash
npm ci
npx vitest run
npm run build
```

Make sure all unit tests pass, TypeScript compiles cleanly with `tsc --noEmit`, and the Vite production build completes with zero errors.
