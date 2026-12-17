# Changelog

## 1.0.0 — 2026-12-17

- First release: ARA 1129 Breathing Plan (Plano de Respiração), family
  11xx Pessoas, Cuidado & Bem-Estar.
- Gradual week-by-week breathing plans from level, goal
  (calm/focus/sleep), minutes per day, duration in weeks or days and a
  comfortable breath length: inhale–hold–exhale pattern with level hold
  caps, cycle ramp capped at min(1.5 s, 12%) per week, minutes ramp
  capped at +2 per week, sessions per day, breaths per session/week and
  totals, warnings, and explicit health safety limits (not medical
  advice; stop if dizzy; asthma/pregnancy/chest pain → professional).
- CLI: `demo`, `plan <plano.json>`, `grafico`, `serve`, `--version`.
- Local API on 127.0.0.1:11290 (`/api/health`, `/api/demo`,
  `POST /api/plan`) and a trilingual weekly-tide page (EN default, PT,
  ES) with a saved language preference, day-column tide hero and an
  animated breathing circle following the selected week's pattern.
- Deterministic demo (fictional person, from 2026-12-17) and chart.
