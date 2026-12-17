import { test } from "node:test";
import assert from "node:assert/strict";
import { montarPlano, ErroRespiracao, SAFETY_CODES } from "../src/respiracao.ts";
import { executarDemo, ENTRADA_DEMO } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

test("demo is deterministic and matches the documented totals", () => {
  const a = executarDemo(), b = executarDemo();
  assert.deepEqual(a, b);
  assert.equal(a.input.startDate, "2026-12-17");
  assert.equal(a.weeks.length, 6);
  assert.equal(a.summary.totalPracticeDays, 36);
  assert.equal(a.summary.totalMinutes, 324);
  assert.equal(a.summary.totalBreaths, 1656);
  assert.deepEqual(
    [a.summary.startPattern.inhaleSeconds, a.summary.startPattern.holdSeconds, a.summary.startPattern.exhaleSeconds],
    [3, 1.5, 4.5]);
  assert.deepEqual(
    [a.summary.finalPattern.inhaleSeconds, a.summary.finalPattern.holdSeconds, a.summary.finalPattern.exhaleSeconds],
    [4.5, 2.5, 7]);
  assert.equal(a.reachedTarget, true);
});

test("pattern phases always sum to the cycle and exhale is real", () => {
  for (const goal of ["calm", "focus", "sleep"] as const) {
    for (const level of ["beginner", "intermediate", "advanced"] as const) {
      const p = montarPlano({ level, goal, minutesPerDay: 15, weeks: 10, comfortableBreathSeconds: 9 });
      for (const w of p.weeks) {
        const pat = w.pattern;
        assert.equal(pat.inhaleSeconds + pat.holdSeconds + pat.exhaleSeconds, pat.cycleSeconds);
        assert.ok(pat.exhaleSeconds >= 2 && pat.inhaleSeconds >= 2);
        assert.equal(pat.breathsPerMinute, Math.round((60 / pat.cycleSeconds) * 10) / 10);
      }
    }
  }
});

test("weekly ramp caps: cycle +min(1.5s,12%), minutes +2, never above targets", () => {
  const p = montarPlano({ level: "beginner", goal: "sleep", minutesPerDay: 40, weeks: 4, comfortableBreathSeconds: 6 });
  for (let i = 1; i < p.weeks.length; i++) {
    const prev = p.weeks[i - 1], cur = p.weeks[i];
    assert.ok(cur.pattern.cycleSeconds - prev.pattern.cycleSeconds <= Math.min(1.5, prev.pattern.cycleSeconds * 0.12) + 0.51);
    assert.ok(cur.minutesPerDay - prev.minutesPerDay <= 2);
    assert.ok(cur.pattern.cycleSeconds >= prev.pattern.cycleSeconds);
    assert.ok(cur.minutesPerDay >= prev.minutesPerDay);
  }
  assert.ok(p.weeks.every((w) => w.minutesPerDay <= 40));
  assert.ok(p.summary.finalPattern.cycleSeconds <= p.targetCycleSeconds);
  assert.ok(p.warnings.some((w) => w.code === "ramp_capped"));
  assert.ok(p.warnings.some((w) => w.code === "minutes_ramp_capped"));
});

test("hold is capped by level; excess moves to exhale", () => {
  const beg = montarPlano({ level: "beginner", goal: "sleep", minutesPerDay: 10, weeks: 20, comfortableBreathSeconds: 14 });
  assert.ok(beg.weeks.every((w) => w.pattern.holdSeconds <= 4));
  const adv = montarPlano({ level: "advanced", goal: "sleep", minutesPerDay: 10, weeks: 20, comfortableBreathSeconds: 16 });
  assert.ok(adv.weeks.every((w) => w.pattern.holdSeconds <= 8));
  assert.equal(adv.targetCycleSeconds, 19);
});

test("sessions per day follow goal and minutes; breaths math is consistent", () => {
  const sleep = montarPlano({ level: "advanced", goal: "sleep", minutesPerDay: 30, weeks: 6, comfortableBreathSeconds: 12 });
  assert.ok(sleep.weeks.every((w) => w.sessionsPerDay === 1));
  const focus = montarPlano({ level: "intermediate", goal: "focus", minutesPerDay: 24, weeks: 8, comfortableBreathSeconds: 10 });
  assert.equal(focus.weeks[focus.weeks.length - 1].sessionsPerDay, 3);
  for (const w of focus.weeks) {
    assert.equal(w.breathsPerDay, w.breathsPerSession * w.sessionsPerDay);
    assert.equal(w.totalBreaths, w.breathsPerDay * w.practiceDays);
    assert.equal(w.totalMinutes, w.minutesPerDay * w.practiceDays);
    assert.ok(w.breathsPerSession <= (w.minutesPerDay / w.sessionsPerDay) * 60 / w.pattern.cycleSeconds);
  }
});

test("durationDays partial last week and dates", () => {
  const p = montarPlano({ level: "beginner", goal: "calm", minutesPerDay: 8, durationDays: 17, comfortableBreathSeconds: 8, startDate: "2026-12-17" });
  assert.equal(p.weeks.length, 3);
  assert.equal(p.weeks[2].daysInWeek, 3);
  assert.equal(p.summary.totalCalendarDays, 17);
  assert.equal(p.weeks[0].startDate, "2026-12-17");
  assert.equal(p.weeks[0].endDate, "2026-12-23");
  assert.equal(p.weeks[2].endDate, "2027-01-02");
});

test("warnings and safety codes are always present where due", () => {
  const p = montarPlano({ level: "beginner", goal: "sleep", minutesPerDay: 3, weeks: 2, comfortableBreathSeconds: 5 });
  const codes = p.warnings.map((w) => w.code);
  assert.ok(codes.includes("comfortable_short"));
  assert.ok(codes.includes("short_time"));
  assert.ok(codes.includes("sleep_evening"));
  assert.ok(codes.includes("rest_days"));
  assert.deepEqual(p.safety, [...SAFETY_CODES]);
  const long = montarPlano({ level: "advanced", goal: "calm", minutesPerDay: 45, weeks: 12, comfortableBreathSeconds: 12, daysPerWeek: 7 });
  assert.ok(long.warnings.some((w) => w.code === "long_daily_time"));
  assert.ok(!long.warnings.some((w) => w.code === "rest_days"));
});

test("portuguese aliases are accepted", () => {
  const p = montarPlano({ nivel: "iniciante", objetivo: "sono", minutosPorDia: 10, semanas: 4, tempoConfortavelSegundos: 8 });
  assert.equal(p.input.level, "beginner");
  assert.equal(p.input.goal, "sleep");
});

test("invalid inputs are rejected", () => {
  const bad: unknown[] = [
    null, [], "x",
    { level: "pro", goal: "calm", minutesPerDay: 10, comfortableBreathSeconds: 8 },
    { level: "beginner", goal: "energy", minutesPerDay: 10, comfortableBreathSeconds: 8 },
    { level: "beginner", goal: "calm", minutesPerDay: 1, comfortableBreathSeconds: 8 },
    { level: "beginner", goal: "calm", minutesPerDay: 61, comfortableBreathSeconds: 8 },
    { level: "beginner", goal: "calm", minutesPerDay: 10, comfortableBreathSeconds: 3 },
    { level: "beginner", goal: "calm", minutesPerDay: 10, weeks: 0, comfortableBreathSeconds: 8 },
    { level: "beginner", goal: "calm", minutesPerDay: 10, weeks: 2.5, comfortableBreathSeconds: 8 },
    { level: "beginner", goal: "calm", minutesPerDay: 10, durationDays: 6, comfortableBreathSeconds: 8 },
    { level: "beginner", goal: "calm", minutesPerDay: 10, daysPerWeek: 8, comfortableBreathSeconds: 8 },
    { level: "beginner", goal: "calm", minutesPerDay: 10, comfortableBreathSeconds: 8, startDate: "17/12/2026" },
  ];
  for (const b of bad) assert.throws(() => montarPlano(b), ErroRespiracao, JSON.stringify(b));
});

test("grafico is deterministic SVG with the demo weeks", () => {
  const a = gerarGrafico(), b = gerarGrafico();
  assert.equal(a, b);
  assert.ok(a.startsWith("<svg"));
  assert.ok(a.includes("ARA 1129"));
  assert.ok(a.includes("week 6"));
  assert.ok(!/https?:\/\/(?!www\.w3\.org)/.test(a));
});

test("demo input stays fictional and fixed", () => {
  assert.deepEqual(ENTRADA_DEMO, {
    level: "intermediate", goal: "calm", minutesPerDay: 12, weeks: 6,
    comfortableBreathSeconds: 10, startDate: "2026-12-17",
  });
});
