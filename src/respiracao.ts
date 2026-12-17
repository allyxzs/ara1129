// respiracao.ts — core of ARA 1129 Breathing Plan (Plano de Respiração).
//
// Builds a gradual breathing plan from: level, goal (calm/focus/sleep),
// minutes available per day, duration (weeks or days) and the length of
// one comfortable breath cycle. The inhale–hold–exhale pattern and the
// daily minutes both ramp up slowly, with hard weekly caps, so the plan
// never jumps. Pure and deterministic: no clock, no network, no random.
//
// HEALTH LIMITS (also shown in the UI and the READMEs): this is a
// practice planner, NOT medical advice. Stop if you feel dizzy or
// uncomfortable. People with asthma or another respiratory condition,
// people who are pregnant, and anyone with shortness of breath or chest
// pain should talk to a health professional before breathwork; persistent
// pain or breathlessness needs a professional, not an app.

export class ErroRespiracao extends Error {}

export type Nivel = "beginner" | "intermediate" | "advanced";
export type Objetivo = "calm" | "focus" | "sleep";

export interface EntradaPlano {
  level: Nivel;
  goal: Objetivo;
  minutesPerDay: number;
  weeks?: number;
  durationDays?: number;
  comfortableBreathSeconds: number;
  daysPerWeek?: number;
  startDate?: string;
}

export interface Padrao {
  inhaleSeconds: number;
  holdSeconds: number;
  exhaleSeconds: number;
  cycleSeconds: number;
  breathsPerMinute: number;
}

export interface Semana {
  week: number;
  startDate: string | null;
  endDate: string | null;
  daysInWeek: number;
  practiceDays: number;
  pattern: Padrao;
  minutesPerDay: number;
  sessionsPerDay: number;
  minutesPerSession: number;
  breathsPerSession: number;
  breathsPerDay: number;
  totalMinutes: number;
  totalBreaths: number;
}

export interface Aviso {
  code: string;
  detail: string;
}

export interface Plano {
  input: Required<Omit<EntradaPlano, "startDate">> & { startDate: string | null };
  targetCycleSeconds: number;
  reachedTarget: boolean;
  weeks: Semana[];
  summary: {
    totalCalendarDays: number;
    totalPracticeDays: number;
    totalSessions: number;
    totalMinutes: number;
    totalBreaths: number;
    startPattern: Padrao;
    finalPattern: Padrao;
  };
  warnings: Aviso[];
  safety: string[];
}

export const SAFETY_CODES = [
  "not_medical_advice",
  "stop_if_dizzy_or_uncomfortable",
  "seek_professional_if_asthma_pregnant_or_chest_pain",
  "persistent_pain_or_breathlessness_seek_professional",
] as const;

// Inhale : hold : exhale ratios per goal, and the cycle length the plan
// gradually approaches (seconds), by level. Sleep approaches the classic
// long-exhale shape only at advanced level; beginners stay gentler.
const RATIOS: Record<Objetivo, [number, number, number]> = {
  calm: [4, 2, 6],
  focus: [4, 4, 4],
  sleep: [4, 7, 8],
};
const TARGET_CYCLE: Record<Objetivo, Record<Nivel, number>> = {
  calm: { beginner: 12, intermediate: 14, advanced: 16 },
  focus: { beginner: 12, intermediate: 14, advanced: 16 },
  sleep: { beginner: 14, intermediate: 16, advanced: 19 },
};
// Never hold longer than this, whatever the ratio says; the excess moves
// to the exhale.
const HOLD_CAP: Record<Nivel, number> = { beginner: 4, intermediate: 7, advanced: 8 };
// Start below the comfortable cycle, more so for beginners.
const START_FACTOR: Record<Nivel, number> = { beginner: 0.75, intermediate: 0.9, advanced: 1 };
const DEFAULT_DAYS_PER_WEEK: Record<Nivel, number> = { beginner: 5, intermediate: 6, advanced: 6 };

const round1 = (v: number) => Math.round(v * 10) / 10;
const roundHalf = (v: number) => Math.round(v * 2) / 2;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

const NIVEL_ALIASES: Record<string, Nivel> = {
  beginner: "beginner", iniciante: "beginner", principiante: "beginner",
  intermediate: "intermediate", intermediario: "intermediate", "intermediário": "intermediate", intermedio: "intermediate",
  advanced: "advanced", avancado: "advanced", "avançado": "advanced", avanzado: "advanced",
};
const OBJETIVO_ALIASES: Record<string, Objetivo> = {
  calm: "calm", calma: "calm", relax: "calm",
  focus: "focus", foco: "focus", enfoque: "focus",
  sleep: "sleep", sono: "sleep", "sueño": "sleep", sueno: "sleep",
};

function num(v: unknown, field: string): number {
  if (typeof v !== "number" || !Number.isFinite(v))
    throw new ErroRespiracao(`${field} must be a number`);
  return v;
}

export function normalizarEntrada(raw: unknown): Plano["input"] {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw))
    throw new ErroRespiracao("input must be a JSON object");
  const r = raw as Record<string, unknown>;
  const levelRaw = String(r.level ?? r.nivel ?? r.nivelExperiencia ?? "").toLowerCase();
  const level = NIVEL_ALIASES[levelRaw];
  if (!level) throw new ErroRespiracao("level must be beginner, intermediate or advanced");
  const goalRaw = String(r.goal ?? r.objetivo ?? r.meta ?? "").toLowerCase();
  const goal = OBJETIVO_ALIASES[goalRaw];
  if (!goal) throw new ErroRespiracao("goal must be calm, focus or sleep");

  const minutesPerDay = num(r.minutesPerDay ?? r.minutosPorDia ?? r.minutos, "minutesPerDay");
  if (minutesPerDay < 2 || minutesPerDay > 60)
    throw new ErroRespiracao("minutesPerDay must be between 2 and 60");

  const comfortableBreathSeconds = num(
    r.comfortableBreathSeconds ?? r.tempoConfortavelSegundos ?? r.respiracaoConfortavelSegundos,
    "comfortableBreathSeconds");
  if (comfortableBreathSeconds < 4 || comfortableBreathSeconds > 30)
    throw new ErroRespiracao("comfortableBreathSeconds must be between 4 and 30");

  let weeks: number;
  let durationDays: number;
  const daysIn = r.durationDays ?? r.dias ?? r.duracaoDias;
  const weeksIn = r.weeks ?? r.semanas ?? r.duracaoSemanas;
  if (daysIn !== undefined) {
    durationDays = num(daysIn, "durationDays");
    if (!Number.isInteger(durationDays) || durationDays < 7 || durationDays > 364)
      throw new ErroRespiracao("durationDays must be an integer between 7 and 364");
    weeks = Math.ceil(durationDays / 7);
  } else {
    weeks = weeksIn === undefined ? 4 : num(weeksIn, "weeks");
    if (!Number.isInteger(weeks) || weeks < 1 || weeks > 52)
      throw new ErroRespiracao("weeks must be an integer between 1 and 52");
    durationDays = weeks * 7;
  }

  let daysPerWeek = DEFAULT_DAYS_PER_WEEK[level];
  const dpwIn = r.daysPerWeek ?? r.diasPorSemana;
  if (dpwIn !== undefined) {
    daysPerWeek = num(dpwIn, "daysPerWeek");
    if (!Number.isInteger(daysPerWeek) || daysPerWeek < 1 || daysPerWeek > 7)
      throw new ErroRespiracao("daysPerWeek must be an integer between 1 and 7");
  }

  let startDate: string | null = null;
  const sd = r.startDate ?? r.dataInicio;
  if (sd !== undefined && sd !== null) {
    if (typeof sd !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(sd) ||
        Number.isNaN(Date.parse(sd + "T00:00:00Z")))
      throw new ErroRespiracao("startDate must be YYYY-MM-DD");
    startDate = sd;
  }
  return { level, goal, minutesPerDay, weeks, durationDays, comfortableBreathSeconds, daysPerWeek, startDate };
}

function padraoDe(cycle: number, goal: Objetivo, level: Nivel): Padrao {
  const [ri, rh, re] = RATIOS[goal];
  const sum = ri + rh + re;
  let inhale = Math.max(2, roundHalf((cycle * ri) / sum));
  let hold = Math.min(HOLD_CAP[level], roundHalf((cycle * rh) / sum));
  let exhale = roundHalf(cycle - inhale - hold);
  if (exhale < 2) { // keep a real exhale: borrow from the hold first
    const need = 2 - exhale;
    const fromHold = Math.min(hold, need);
    hold -= fromHold;
    exhale = roundHalf(cycle - inhale - hold);
    if (exhale < 2) { inhale = Math.max(2, roundHalf(cycle - hold - 2)); exhale = roundHalf(cycle - inhale - hold); }
  }
  const cycleSeconds = roundHalf(inhale + hold + exhale);
  return {
    inhaleSeconds: inhale, holdSeconds: hold, exhaleSeconds: exhale,
    cycleSeconds, breathsPerMinute: round1(60 / cycleSeconds),
  };
}

function sessoesPorDia(goal: Objetivo, minutesThatWeek: number): number {
  if (goal === "sleep") return 1; // one evening session
  if (goal === "focus") return minutesThatWeek >= 20 ? 3 : minutesThatWeek >= 10 ? 2 : 1;
  return minutesThatWeek >= 16 ? 2 : 1; // calm
}

function addDays(iso: string, days: number): string {
  const d = new Date(iso + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function montarPlano(raw: unknown): Plano {
  const input = normalizarEntrada(raw);
  const { level, goal, minutesPerDay, weeks, durationDays, comfortableBreathSeconds, daysPerWeek, startDate } = input;

  const target = TARGET_CYCLE[goal][level];
  const startCycle = clamp(roundHalf(comfortableBreathSeconds * START_FACTOR[level]), 6, target);
  // Daily minutes also ramp: start near half, grow at most +2 min/week.
  const startMinutes = minutesPerDay <= 4 ? minutesPerDay : Math.max(3, Math.ceil(minutesPerDay / 2));

  const semanas: Semana[] = [];
  let prevCycle = startCycle;
  let prevMinutes = startMinutes;
  for (let w = 0; w < weeks; w++) {
    const t = weeks === 1 ? 0 : w / (weeks - 1);
    // Desired linear path, but each weekly step is capped: cycle grows
    // at most min(1.5 s, 12%) per week, minutes at most +2 per week.
    let cycle = w === 0 ? startCycle
      : Math.min(startCycle + (target - startCycle) * t,
                 prevCycle + Math.min(1.5, prevCycle * 0.12), target);
    cycle = roundHalf(Math.max(prevCycle, cycle));
    if (w === 0) cycle = startCycle;
    let minutes = w === 0 ? startMinutes
      : Math.min(startMinutes + (minutesPerDay - startMinutes) * t, prevMinutes + 2, minutesPerDay);
    minutes = Math.round(Math.max(prevMinutes, minutes));
    if (w === 0) minutes = startMinutes;
    prevCycle = cycle;
    prevMinutes = minutes;

    const pattern = padraoDe(cycle, goal, level);
    const sessions = sessoesPorDia(goal, minutes);
    const minutesPerSession = round1(minutes / sessions);
    const breathsPerSession = Math.max(1, Math.floor((minutes / sessions) * 60 / pattern.cycleSeconds));
    const daysInWeek = Math.min(7, durationDays - w * 7);
    const practiceDays = Math.min(daysPerWeek, daysInWeek);
    semanas.push({
      week: w + 1,
      startDate: startDate ? addDays(startDate, w * 7) : null,
      endDate: startDate ? addDays(startDate, w * 7 + daysInWeek - 1) : null,
      daysInWeek, practiceDays, pattern,
      minutesPerDay: minutes, sessionsPerDay: sessions, minutesPerSession,
      breathsPerSession, breathsPerDay: breathsPerSession * sessions,
      totalMinutes: minutes * practiceDays,
      totalBreaths: breathsPerSession * sessions * practiceDays,
    });
  }

  const finalPattern = semanas[semanas.length - 1].pattern;
  const reachedTarget = finalPattern.cycleSeconds >= target - 0.01;

  const warnings: Aviso[] = [];
  if (comfortableBreathSeconds < 6)
    warnings.push({ code: "comfortable_short", detail: `comfortable breath of ${comfortableBreathSeconds}s is short; the plan starts very gently — if breathing feels forced, shorten the pattern or stop` });
  if (minutesPerDay < 5)
    warnings.push({ code: "short_time", detail: `${minutesPerDay} min/day is a small dose; consistency matters more than length, and you can rebuild the plan with more minutes later` });
  if (minutesPerDay > 30)
    warnings.push({ code: "long_daily_time", detail: `${minutesPerDay} min/day is a lot of breathwork; the ramp protects the first weeks, but stop any session that feels like strain` });
  if (semanas.some((s) => s.pattern.holdSeconds >= 6))
    warnings.push({ code: "hold_long", detail: "later weeks hold the breath for 6s or more; never force a hold — release early whenever you need to" });
  if (!reachedTarget)
    warnings.push({ code: "ramp_capped", detail: `the gentle ramp ends at a ${finalPattern.cycleSeconds}s cycle, below the ${target}s target for this goal/level; extend the plan duration to keep progressing` });
  if (semanas[semanas.length - 1].minutesPerDay < minutesPerDay)
    warnings.push({ code: "minutes_ramp_capped", detail: `daily minutes end at ${semanas[semanas.length - 1].minutesPerDay} of the ${minutesPerDay} requested because the +2 min/week cap is slower than the plan length` });
  if (goal === "sleep")
    warnings.push({ code: "sleep_evening", detail: "sleep plan: one session in the evening, in bed or seated; if you feel dizzy lying down, stop and breathe normally" });
  if (daysPerWeek < 7)
    warnings.push({ code: "rest_days", detail: `${7 - daysPerWeek} rest day(s) per week are built in; rest is part of the plan, not a failure` });

  return {
    input, targetCycleSeconds: target, reachedTarget, weeks: semanas,
    summary: {
      totalCalendarDays: durationDays,
      totalPracticeDays: semanas.reduce((a, s) => a + s.practiceDays, 0),
      totalSessions: semanas.reduce((a, s) => a + s.sessionsPerDay * s.practiceDays, 0),
      totalMinutes: semanas.reduce((a, s) => a + s.totalMinutes, 0),
      totalBreaths: semanas.reduce((a, s) => a + s.totalBreaths, 0),
      startPattern: semanas[0].pattern, finalPattern,
    },
    warnings,
    safety: [...SAFETY_CODES],
  };
}
