// demo.ts — deterministic offline demo: one fictional person, fixed date.
import { montarPlano } from "./respiracao.ts";
import type { EntradaPlano, Plano } from "./respiracao.ts";

export const DATA_REFERENCIA = "2026-12-17";

export const ENTRADA_DEMO: EntradaPlano = {
  level: "intermediate", goal: "calm", minutesPerDay: 12, weeks: 6,
  comfortableBreathSeconds: 10, startDate: DATA_REFERENCIA,
};

export function executarDemo(): Plano {
  return montarPlano(ENTRADA_DEMO);
}

const pat = (p: Plano["summary"]["finalPattern"]) =>
  `${p.inhaleSeconds}-${p.holdSeconds}-${p.exhaleSeconds}s`;

export function relatorioDemo(p: Plano = executarDemo(), titulo = "demo (fictional person)"): string {
  const s = p.summary, i = p.input;
  const lines = [
    `ARA 1129 Breathing Plan — ${titulo} (from ${i.startDate ?? DATA_REFERENCIA})`,
    `Level ${i.level} · goal ${i.goal} · up to ${i.minutesPerDay} min/day · ${i.weeks} weeks · comfortable breath ${i.comfortableBreathSeconds}s · ${i.daysPerWeek} practice days/week`,
    `Pattern (inhale-hold-exhale): ${pat(s.startPattern)} -> ${pat(s.finalPattern)} (target cycle ${p.targetCycleSeconds}s, reached: ${p.reachedTarget ? "yes" : "not yet — gentle ramp"})`,
    `Totals: ${s.totalPracticeDays} practice days · ${s.totalSessions} sessions · ${s.totalMinutes} minutes · ${s.totalBreaths} breaths`,
    "",
    "Week by week:",
    ...p.weeks.map((w) =>
      `  week ${String(w.week).padEnd(2)} ${w.startDate ?? ""}  pattern ${pat(w.pattern).padEnd(12)} cycle ${String(w.pattern.cycleSeconds).padStart(4)}s  ${String(w.pattern.breathsPerMinute).padStart(4)} breaths/min  ${String(w.minutesPerDay).padStart(2)} min/day in ${w.sessionsPerDay} session(s)  ${String(w.breathsPerSession).padStart(3)} breaths/session  ${String(w.totalBreaths).padStart(4)} breaths/week`),
    "",
    `Warnings: ${p.warnings.length}`,
    ...p.warnings.map((a) => `  [${a.code}] ${a.detail}`),
    "",
    "Safety: not medical advice. Stop if dizzy or uncomfortable. Asthma or",
    "another respiratory condition, pregnancy, shortness of breath or chest",
    "pain: talk to a health professional first. Persistent pain or",
    "breathlessness needs a professional, not an app.",
  ];
  return lines.join("\n") + "\n";
}
