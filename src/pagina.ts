// pagina.ts — trilingual weekly-tide page (EN default, PT, ES).
// Every UI string comes from DICIONARIOS; all three languages share the
// exact same key set (enforced by tests/i18n.test.ts). Preference is
// saved in localStorage; English is the default with no saved choice.
// Hero: the tide of the selected week (7 day-columns, foam caps) beside
// an animated breathing circle that follows the week's pattern.

export const DICIONARIOS = {
  en: {
    title: "Breathing Plan",
    subtitle: "A gradual tide of practice: inhale–hold–exhale patterns and daily minutes that rise slowly, week by week.",
    pill: "Weekly tide · local only",
    tideTitle: "Tide of the week",
    tideHint: "Each column is a day: foam-topped columns are practice days, low dark ones are rest. Pick a week below to move the tide.",
    circleTitle: "Breathing circle",
    startCircle: "Start circle",
    pauseCircle: "Pause",
    inhale: "Inhale",
    hold: "Hold",
    exhale: "Exhale",
    selectedWeek: "Selected week",
    week: "Week",
    pattern: "Pattern inhale–hold–exhale",
    cycle: "Cycle",
    breathsPerMin: "Breaths/min",
    minutesPerDay: "Minutes/day",
    sessionsPerDay: "Sessions/day",
    breathsPerSession: "Breaths/session",
    breathsWeek: "Breaths/week",
    practice: "practice",
    rest: "rest",
    day1: "Mon", day2: "Tue", day3: "Wed", day4: "Thu", day5: "Fri", day6: "Sat", day7: "Sun",
    summary: "Plan summary",
    totalMinutes: "Total minutes",
    totalBreaths: "Total breaths",
    practiceDays: "Practice days",
    finalPattern: "Final pattern",
    formTitle: "Build your own plan",
    formHint: "Tell the tide about you; nothing leaves this machine.",
    fLevel: "Level",
    level_beginner: "Beginner",
    level_intermediate: "Intermediate",
    level_advanced: "Advanced",
    fGoal: "Goal",
    goal_calm: "Calm",
    goal_focus: "Focus",
    goal_sleep: "Sleep",
    fMinutes: "Minutes available per day",
    fWeeks: "Duration (weeks)",
    fComfortable: "One comfortable breath (seconds)",
    build: "Build plan",
    loadDemo: "Reload demo plan",
    weeksTitle: "Week by week",
    warningsTitle: "Notes on this plan",
    warn_comfortable_short: "Your comfortable breath is short, so the plan starts very gently. If breathing feels forced, shorten the pattern or stop.",
    warn_short_time: "That is a small daily dose — consistency matters more than length. You can rebuild later with more minutes.",
    warn_long_daily_time: "That is a lot of daily breathwork. The ramp protects the first weeks, but stop any session that feels like strain.",
    warn_hold_long: "Later weeks hold the breath for 6 seconds or more. Never force a hold — release early whenever you need to.",
    warn_ramp_capped: "The gentle ramp ends below the target cycle for this goal and level. Extend the duration to keep progressing.",
    warn_minutes_ramp_capped: "Daily minutes end below what you asked for, because the +2 min/week cap is slower than the plan length.",
    warn_sleep_evening: "Sleep plan: one session in the evening, in bed or seated. If you feel dizzy lying down, stop and breathe normally.",
    warn_rest_days: "Rest days are built into the week. Rest is part of the plan, not a failure.",
    safetyTitle: "Safety first — honest limits",
    safetyNotMedical: "This planner is not medical advice and does not diagnose or treat anything.",
    safetyStop: "Stop and breathe normally if you feel dizzy, tingly, anxious or uncomfortable.",
    safetyConditions: "If you have asthma or another respiratory condition, are pregnant, or feel shortness of breath or chest pain, talk to a health professional before breathwork.",
    safetyPersistent: "Persistent pain or breathlessness needs a health professional, not an app.",
    error: "Could not build the plan. Check the values and try again.",
    loading: "Loading the demo tide…",
    seconds: "s",
    minutesUnit: "min",
    footer: "ARA 1129 · runs only on 127.0.0.1 · no account, no telemetry, no external network.",
  },
  pt: {
    title: "Plano de Respiração",
    subtitle: "Uma maré gradual de prática: padrões inalar–segurar–exalar e minutos diários que sobem devagar, semana a semana.",
    pill: "Maré semanal · só local",
    tideTitle: "Maré da semana",
    tideHint: "Cada coluna é um dia: colunas com espuma no topo são dias de prática, as baixas e escuras são descanso. Escolha uma semana abaixo para mover a maré.",
    circleTitle: "Círculo de respiração",
    startCircle: "Iniciar círculo",
    pauseCircle: "Pausar",
    inhale: "Inale",
    hold: "Segure",
    exhale: "Exale",
    selectedWeek: "Semana selecionada",
    week: "Semana",
    pattern: "Padrão inalar–segurar–exalar",
    cycle: "Ciclo",
    breathsPerMin: "Respirações/min",
    minutesPerDay: "Minutos/dia",
    sessionsPerDay: "Sessões/dia",
    breathsPerSession: "Respirações/sessão",
    breathsWeek: "Respirações/semana",
    practice: "prática",
    rest: "descanso",
    day1: "Seg", day2: "Ter", day3: "Qua", day4: "Qui", day5: "Sex", day6: "Sáb", day7: "Dom",
    summary: "Resumo do plano",
    totalMinutes: "Minutos totais",
    totalBreaths: "Respirações totais",
    practiceDays: "Dias de prática",
    finalPattern: "Padrão final",
    formTitle: "Monte seu próprio plano",
    formHint: "Conte à maré sobre você; nada sai desta máquina.",
    fLevel: "Nível",
    level_beginner: "Iniciante",
    level_intermediate: "Intermediário",
    level_advanced: "Avançado",
    fGoal: "Objetivo",
    goal_calm: "Calma",
    goal_focus: "Foco",
    goal_sleep: "Sono",
    fMinutes: "Minutos disponíveis por dia",
    fWeeks: "Duração (semanas)",
    fComfortable: "Uma respiração confortável (segundos)",
    build: "Montar plano",
    loadDemo: "Recarregar plano da demo",
    weeksTitle: "Semana a semana",
    warningsTitle: "Notas sobre este plano",
    warn_comfortable_short: "Sua respiração confortável é curta, então o plano começa bem suave. Se respirar parecer forçado, encurte o padrão ou pare.",
    warn_short_time: "É uma dose diária pequena — constância importa mais que duração. Você pode remontar depois com mais minutos.",
    warn_long_daily_time: "É bastante respiração por dia. A rampa protege as primeiras semanas, mas pare qualquer sessão que pareça esforço.",
    warn_hold_long: "Nas semanas finais, a retenção chega a 6 segundos ou mais. Nunca force a retenção — solte antes sempre que precisar.",
    warn_ramp_capped: "A rampa suave termina abaixo do ciclo-alvo para este objetivo e nível. Amplie a duração para continuar progredindo.",
    warn_minutes_ramp_capped: "Os minutos diários terminam abaixo do pedido, porque o teto de +2 min/semana é mais lento que a duração do plano.",
    warn_sleep_evening: "Plano de sono: uma sessão à noite, na cama ou sentado. Se sentir tontura deitado, pare e respire normalmente.",
    warn_rest_days: "Dias de descanso fazem parte da semana. Descansar é parte do plano, não uma falha.",
    safetyTitle: "Segurança primeiro — limites honestos",
    safetyNotMedical: "Este planejador não é aconselhamento médico e não diagnostica nem trata nada.",
    safetyStop: "Pare e respire normalmente se sentir tontura, formigamento, ansiedade ou desconforto.",
    safetyConditions: "Se você tem asma ou outra condição respiratória, está grávida, ou sente falta de ar ou dor no peito, fale com um profissional de saúde antes de praticar.",
    safetyPersistent: "Dor ou falta de ar persistente precisa de um profissional de saúde, não de um aplicativo.",
    error: "Não foi possível montar o plano. Confira os valores e tente de novo.",
    loading: "Carregando a maré da demo…",
    seconds: "s",
    minutesUnit: "min",
    footer: "ARA 1129 · roda só em 127.0.0.1 · sem conta, sem telemetria, sem rede externa.",
  },
  es: {
    title: "Plan de Respiración",
    subtitle: "Una marea gradual de práctica: patrones inhalar–retener–exhalar y minutos diarios que suben despacio, semana a semana.",
    pill: "Marea semanal · solo local",
    tideTitle: "Marea de la semana",
    tideHint: "Cada columna es un día: las columnas con espuma arriba son días de práctica, las bajas y oscuras son descanso. Elige una semana abajo para mover la marea.",
    circleTitle: "Círculo de respiración",
    startCircle: "Iniciar círculo",
    pauseCircle: "Pausar",
    inhale: "Inhala",
    hold: "Retén",
    exhale: "Exhala",
    selectedWeek: "Semana seleccionada",
    week: "Semana",
    pattern: "Patrón inhalar–retener–exhalar",
    cycle: "Ciclo",
    breathsPerMin: "Respiraciones/min",
    minutesPerDay: "Minutos/día",
    sessionsPerDay: "Sesiones/día",
    breathsPerSession: "Respiraciones/sesión",
    breathsWeek: "Respiraciones/semana",
    practice: "práctica",
    rest: "descanso",
    day1: "Lun", day2: "Mar", day3: "Mié", day4: "Jue", day5: "Vie", day6: "Sáb", day7: "Dom",
    summary: "Resumen del plan",
    totalMinutes: "Minutos totales",
    totalBreaths: "Respiraciones totales",
    practiceDays: "Días de práctica",
    finalPattern: "Patrón final",
    formTitle: "Crea tu propio plan",
    formHint: "Cuéntale a la marea sobre ti; nada sale de esta máquina.",
    fLevel: "Nivel",
    level_beginner: "Principiante",
    level_intermediate: "Intermedio",
    level_advanced: "Avanzado",
    fGoal: "Objetivo",
    goal_calm: "Calma",
    goal_focus: "Enfoque",
    goal_sleep: "Sueño",
    fMinutes: "Minutos disponibles por día",
    fWeeks: "Duración (semanas)",
    fComfortable: "Una respiración cómoda (segundos)",
    build: "Crear plan",
    loadDemo: "Recargar plan de la demo",
    weeksTitle: "Semana a semana",
    warningsTitle: "Notas sobre este plan",
    warn_comfortable_short: "Tu respiración cómoda es corta, así que el plan empieza muy suave. Si respirar se siente forzado, acorta el patrón o detente.",
    warn_short_time: "Es una dosis diaria pequeña: la constancia importa más que la duración. Puedes rehacerlo luego con más minutos.",
    warn_long_daily_time: "Es mucha respiración diaria. La rampa protege las primeras semanas, pero detén cualquier sesión que se sienta como esfuerzo.",
    warn_hold_long: "En las semanas finales la retención llega a 6 segundos o más. Nunca fuerces la retención: suelta antes siempre que lo necesites.",
    warn_ramp_capped: "La rampa suave termina por debajo del ciclo objetivo para este objetivo y nivel. Amplía la duración para seguir progresando.",
    warn_minutes_ramp_capped: "Los minutos diarios terminan por debajo de lo pedido, porque el tope de +2 min/semana es más lento que la duración del plan.",
    warn_sleep_evening: "Plan de sueño: una sesión por la noche, en la cama o sentado. Si sientes mareo acostado, detente y respira normalmente.",
    warn_rest_days: "Los días de descanso forman parte de la semana. Descansar es parte del plan, no un fracaso.",
    safetyTitle: "Seguridad primero — límites honestos",
    safetyNotMedical: "Este planificador no es consejo médico y no diagnostica ni trata nada.",
    safetyStop: "Detente y respira normalmente si sientes mareo, hormigueo, ansiedad o incomodidad.",
    safetyConditions: "Si tienes asma u otra condición respiratoria, estás embarazada, o sientes falta de aire o dolor en el pecho, habla con un profesional de salud antes de practicar.",
    safetyPersistent: "El dolor o la falta de aire persistente necesita un profesional de salud, no una aplicación.",
    error: "No se pudo crear el plan. Revisa los valores e inténtalo de nuevo.",
    loading: "Cargando la marea de la demo…",
    seconds: "s",
    minutesUnit: "min",
    footer: "ARA 1129 · funciona solo en 127.0.0.1 · sin cuenta, sin telemetría, sin red externa.",
  },
} as const;

export type Idioma = keyof typeof DICIONARIOS;

export function paginaHtml(): string {
  const i18nJson = JSON.stringify(DICIONARIOS).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1129 · Breathing Plan</title>
<style>
:root{--bg:#030f1e;--deep:#04182e;--panel:rgba(10,42,72,.66);--panel2:rgba(13,58,96,.55);--line:#17507e;--foam:#e8fbff;--cyan:#38bdf8;--teal:#5eead4;--text:#e8fbff;--muted:#93c2e0;--amber:#fbbf24}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(1000px 520px at 88% -12%,#0b3a63 0,transparent 62%),radial-gradient(760px 460px at -12% 34%,#06304f 0,transparent 56%),linear-gradient(180deg,#051c36,var(--bg));color:var(--text);font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
.wrap{max-width:1180px;margin:0 auto;padding:22px 18px 42px}
header{display:flex;flex-wrap:wrap;gap:18px;align-items:flex-end;justify-content:space-between}
.brand{display:flex;gap:16px;align-items:center;min-width:min(100%,340px);flex:1}
.wave{flex:0 0 74px;height:74px;border-radius:50%;border:2px solid var(--cyan);background:radial-gradient(circle at 50% 78%,rgba(56,189,248,.85),rgba(14,90,138,.35) 58%,transparent 72%);box-shadow:0 0 28px rgba(56,189,248,.45);position:relative;overflow:hidden}
.wave:before{content:"";position:absolute;left:-10%;right:-10%;top:44%;height:14px;border-radius:50%;background:rgba(232,251,255,.9);filter:blur(1px)}
h1{margin:0;font-size:clamp(28px,5vw,44px);letter-spacing:-.02em}h1 .n{color:var(--cyan)}
.sub{color:var(--muted);max-width:640px;margin:6px 0 0;line-height:1.45}
.pill{display:inline-block;margin-top:10px;padding:4px 12px;border:1px solid var(--line);border-radius:999px;color:var(--teal);font-size:12.5px;background:var(--panel)}
.langs{display:flex;gap:6px;background:var(--panel);border:1px solid var(--line);border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:var(--muted);padding:7px 16px;border-radius:999px;font-weight:700;cursor:pointer;font-size:14px}
.langs button.on{background:var(--cyan);color:#03233c}
.hero{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr));gap:14px;margin:24px 0 6px}
.panel{background:linear-gradient(165deg,var(--panel2),var(--panel));border:1px solid var(--line);border-radius:22px;padding:18px;backdrop-filter:blur(9px)}
.panel h2{margin:0 0 4px;font-size:19px}.hint{color:var(--muted);font-size:13px;line-height:1.5;margin:0 0 12px}
.tide{display:flex;align-items:flex-end;gap:10px;height:190px;padding-top:8px}
.day{flex:1;display:flex;flex-direction:column;align-items:center;gap:7px;min-width:0}
.col{width:100%;max-width:62px;border-radius:12px 12px 5px 5px;background:linear-gradient(180deg,#1d7fb8,#0e5a8a 55%,#083c63);position:relative;transition:height .6s ease}
.col:before{content:"";position:absolute;left:0;right:0;top:0;height:8px;border-radius:12px 12px 6px 6px;background:var(--foam)}
.day.rest .col{background:linear-gradient(180deg,#123a5c,#0a2742)}
.day.rest .col:before{background:rgba(147,194,224,.35)}
.day .dv{font-weight:800;font-size:14px}.day .dl{color:var(--muted);font-size:12px}
.circleBox{display:flex;flex-wrap:wrap;gap:18px;align-items:center}
.ring{flex:0 0 168px;height:168px;border-radius:50%;border:1px dashed rgba(94,234,212,.55);display:grid;place-items:center}
.orb{width:92px;height:92px;border-radius:50%;background:radial-gradient(circle at 38% 32%,#e8fbff,#38bdf8 52%,#0e5a8a 88%);box-shadow:0 0 42px rgba(56,189,248,.65);transition:transform 4s ease-in-out}
.phase{font-size:26px;font-weight:800;color:var(--teal);min-height:34px}
.pat{color:var(--muted);font-size:14px;line-height:1.6}.pat b{color:var(--text)}
.btn{border:0;border-radius:999px;padding:10px 20px;font-weight:800;cursor:pointer;background:linear-gradient(90deg,var(--cyan),var(--teal));color:#03233c;font-size:14.5px}
.btn.ghost{background:transparent;border:1px solid var(--line);color:var(--cyan)}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:14px;margin:18px 0}
.stat{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:16px 18px;backdrop-filter:blur(8px)}
.stat .v{font-size:38px;font-weight:800;color:var(--cyan);line-height:1;overflow-wrap:anywhere}
.stat .k{color:var(--muted);font-size:13px;margin-top:6px}
h2.sec{font-size:20px;margin:26px 0 12px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,238px),1fr));gap:14px}
.card{background:linear-gradient(160deg,var(--panel2),var(--panel));border:1px solid var(--line);border-radius:20px;padding:16px;cursor:pointer;text-align:left;color:var(--text);font:inherit;width:100%}
.card.sel{border-color:var(--teal);box-shadow:0 0 0 1px var(--teal),0 10px 30px rgba(56,189,248,.22)}
.card .wk{color:var(--teal);font-weight:800;font-size:12px;letter-spacing:.12em;text-transform:uppercase}
.card .big{font-size:36px;font-weight:850;line-height:1.1;margin:4px 0 2px}
.card .big small{font-size:14px;color:var(--muted)}
.rows{color:var(--muted);font-size:13.5px;line-height:1.65;margin-top:8px}.rows b{color:var(--text);float:right}
form{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:12px}
label{font-size:13px;color:var(--muted);display:flex;flex-direction:column;gap:5px}
input,select{background:rgba(3,20,38,.75);border:1px solid var(--line);border-radius:12px;color:var(--text);padding:10px 12px;font-size:15px;width:100%}
.actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px;align-items:center}
.notes{display:flex;flex-direction:column;gap:9px}
.note{background:var(--panel);border:1px solid var(--line);border-left:5px solid var(--amber);border-radius:14px;padding:11px 15px;color:var(--muted);line-height:1.5;font-size:14px}
.safety{margin-top:22px;border:1px solid rgba(251,191,36,.55);background:rgba(66,44,4,.32);border-radius:20px;padding:18px}
.safety h2{margin:0 0 8px;font-size:18px;color:var(--amber)}
.safety ul{margin:0;padding-left:20px;color:#fde9c0;line-height:1.65;font-size:14.5px}
footer{color:var(--muted);font-size:13px;margin-top:26px}
.err{color:#fca5a5;font-weight:700}
</style>
</head>
<body>
<div class="wrap">
<header>
  <div class="brand"><div class="wave" aria-hidden="true"></div>
    <div><h1><span class="n">ARA 1129</span> · <span data-i18n="title"></span></h1>
    <p class="sub" data-i18n="subtitle"></p>
    <span class="pill" data-i18n="pill"></span></div>
  </div>
  <nav class="langs" aria-label="Language">
    <button type="button" data-lang="en">EN</button>
    <button type="button" data-lang="pt">PT</button>
    <button type="button" data-lang="es">ES</button>
  </nav>
</header>

<section class="hero">
  <div class="panel">
    <h2 data-i18n="tideTitle"></h2>
    <p class="hint" data-i18n="tideHint"></p>
    <div class="tide" id="tide"></div>
  </div>
  <div class="panel">
    <h2 data-i18n="circleTitle"></h2>
    <p class="hint"><span data-i18n="selectedWeek"></span>: <b id="selWeek">–</b></p>
    <div class="circleBox">
      <div class="ring"><div class="orb" id="orb"></div></div>
      <div>
        <div class="phase" id="phase">–</div>
        <p class="pat" id="patLine"></p>
        <button class="btn" type="button" id="circleBtn"></button>
      </div>
    </div>
  </div>
</section>

<section class="stats" id="stats"></section>
<p id="status" class="hint"></p>

<h2 class="sec" data-i18n="formTitle"></h2>
<div class="panel">
  <p class="hint" data-i18n="formHint"></p>
  <form id="form">
    <label><span data-i18n="fLevel"></span>
      <select id="fLevel">
        <option value="beginner" data-i18n="level_beginner"></option>
        <option value="intermediate" data-i18n="level_intermediate" selected></option>
        <option value="advanced" data-i18n="level_advanced"></option>
      </select></label>
    <label><span data-i18n="fGoal"></span>
      <select id="fGoal">
        <option value="calm" data-i18n="goal_calm" selected></option>
        <option value="focus" data-i18n="goal_focus"></option>
        <option value="sleep" data-i18n="goal_sleep"></option>
      </select></label>
    <label><span data-i18n="fMinutes"></span>
      <input id="fMinutes" type="number" min="2" max="60" step="1" value="12"></label>
    <label><span data-i18n="fWeeks"></span>
      <input id="fWeeks" type="number" min="1" max="52" step="1" value="6"></label>
    <label><span data-i18n="fComfortable"></span>
      <input id="fComfortable" type="number" min="4" max="30" step="0.5" value="10"></label>
  </form>
  <div class="actions">
    <button class="btn" type="button" id="buildBtn" data-i18n="build"></button>
    <button class="btn ghost" type="button" id="demoBtn" data-i18n="loadDemo"></button>
    <span class="err" id="err"></span>
  </div>
</div>

<h2 class="sec" data-i18n="weeksTitle"></h2>
<div class="grid" id="weeks"></div>

<h2 class="sec" data-i18n="warningsTitle"></h2>
<div class="notes" id="notes"></div>

<section class="safety">
  <h2 data-i18n="safetyTitle"></h2>
  <ul>
    <li data-i18n="safetyNotMedical"></li>
    <li data-i18n="safetyStop"></li>
    <li data-i18n="safetyConditions"></li>
    <li data-i18n="safetyPersistent"></li>
  </ul>
</section>
<footer data-i18n="footer"></footer>
</div>
<script id="i18n-data" type="application/json">${i18nJson}</script>
<script>
var D = JSON.parse(document.getElementById("i18n-data").textContent);
var lang = localStorage.getItem("ara1129-lang") || "en";
if (!D[lang]) lang = "en";
var plan = null, sel = 0, circleOn = false, circleTimer = null;
function t(k){ return D[lang][k] || k; }
function el(id){ return document.getElementById(id); }
function patStr(p){ return p.inhaleSeconds + "-" + p.holdSeconds + "-" + p.exhaleSeconds + t("seconds"); }
function applyLang(){
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.title = "ARA 1129 · " + t("title");
  document.querySelectorAll("[data-i18n]").forEach(function(n){ n.textContent = t(n.getAttribute("data-i18n")); });
  document.querySelectorAll("[data-lang]").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-lang") === lang); });
  el("circleBtn").textContent = circleOn ? t("pauseCircle") : t("startCircle");
  if (plan) render();
}
function render(){
  var s = plan.summary, w = plan.weeks[sel];
  el("selWeek").textContent = t("week") + " " + w.week;
  el("patLine").innerHTML = t("pattern") + ": <b>" + patStr(w.pattern) + "</b><br>" +
    t("cycle") + ": <b>" + w.pattern.cycleSeconds + t("seconds") + "</b> · <b>" + w.pattern.breathsPerMinute + "</b> " + t("breathsPerMin");
  var maxMin = Math.max.apply(null, plan.weeks.map(function(x){ return x.minutesPerDay; }).concat([1]));
  var tide = "";
  for (var d = 0; d < 7; d++){
    var practice = d < w.practiceDays && d < w.daysInWeek;
    var h = practice ? Math.round(46 + 118 * w.minutesPerDay / maxMin) : 30;
    tide += '<div class="day' + (practice ? "" : " rest") + '"><div class="dv">' +
      (practice ? w.minutesPerDay + " " + t("minutesUnit") : t("rest")) +
      '</div><div class="col" style="height:' + h + 'px"></div><div class="dl">' + t("day" + (d + 1)) + "</div></div>";
  }
  el("tide").innerHTML = tide;
  var stats = [
    [s.totalMinutes + " " + t("minutesUnit"), t("totalMinutes")],
    [String(s.totalBreaths), t("totalBreaths")],
    [String(s.totalPracticeDays), t("practiceDays")],
    [patStr(s.finalPattern), t("finalPattern")]
  ];
  el("stats").innerHTML = stats.map(function(x){
    return '<div class="stat"><div class="v">' + x[0] + '</div><div class="k">' + x[1] + "</div></div>";
  }).join("");
  el("weeks").innerHTML = plan.weeks.map(function(x, i){
    return '<button type="button" class="card' + (i === sel ? " sel" : "") + '" data-week="' + i + '">' +
      '<div class="wk">' + t("week") + " " + x.week + "</div>" +
      '<div class="big">' + patStr(x.pattern) + "</div>" +
      '<div class="rows">' +
      t("minutesPerDay") + " <b>" + x.minutesPerDay + " " + t("minutesUnit") + "</b><br>" +
      t("sessionsPerDay") + " <b>" + x.sessionsPerDay + "</b><br>" +
      t("breathsPerSession") + " <b>" + x.breathsPerSession + "</b><br>" +
      t("breathsWeek") + " <b>" + x.totalBreaths + "</b></div></button>";
  }).join("");
  document.querySelectorAll("[data-week]").forEach(function(c){
    c.addEventListener("click", function(){ sel = Number(c.getAttribute("data-week")); stopCircle(); render(); });
  });
  el("notes").innerHTML = plan.warnings.map(function(a){
    return '<div class="note">' + t("warn_" + a.code) + "</div>";
  }).join("");
  el("status").textContent = "";
}
function stopCircle(){
  circleOn = false;
  if (circleTimer) clearTimeout(circleTimer);
  circleTimer = null;
  var orb = el("orb");
  orb.style.transitionDuration = "0.6s";
  orb.style.transform = "scale(1)";
  el("phase").textContent = "–";
  el("circleBtn").textContent = t("startCircle");
}
function runPhase(i){
  if (!circleOn || !plan) return;
  var p = plan.weeks[sel].pattern;
  var phases = [
    { label: t("inhale"), secs: p.inhaleSeconds, scale: 1.55 },
    { label: t("hold"), secs: p.holdSeconds, scale: 1.55 },
    { label: t("exhale"), secs: p.exhaleSeconds, scale: 1 }
  ].filter(function(x){ return x.secs > 0; });
  var ph = phases[i % phases.length];
  el("phase").textContent = ph.label + " · " + ph.secs + t("seconds");
  var orb = el("orb");
  orb.style.transitionDuration = ph.secs + "s";
  orb.style.transform = "scale(" + ph.scale + ")";
  circleTimer = setTimeout(function(){ runPhase(i + 1); }, ph.secs * 1000);
}
el("circleBtn").addEventListener("click", function(){
  if (circleOn) { stopCircle(); return; }
  if (!plan) return;
  circleOn = true;
  el("circleBtn").textContent = t("pauseCircle");
  runPhase(0);
});
document.querySelectorAll("[data-lang]").forEach(function(b){
  b.addEventListener("click", function(){
    lang = b.getAttribute("data-lang");
    localStorage.setItem("ara1129-lang", lang);
    applyLang();
  });
});
function loadDemo(){
  el("err").textContent = "";
  el("status").textContent = t("loading");
  fetch("/api/demo").then(function(r){ return r.json(); }).then(function(d){
    plan = d; sel = 0; stopCircle(); render();
  }).catch(function(){ el("err").textContent = t("error"); });
}
el("demoBtn").addEventListener("click", loadDemo);
el("buildBtn").addEventListener("click", function(){
  el("err").textContent = "";
  var body = {
    level: el("fLevel").value, goal: el("fGoal").value,
    minutesPerDay: Number(el("fMinutes").value),
    weeks: Number(el("fWeeks").value),
    comfortableBreathSeconds: Number(el("fComfortable").value)
  };
  fetch("/api/plan", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) })
    .then(function(r){ if (!r.ok) throw new Error("bad"); return r.json(); })
    .then(function(d){ plan = d; sel = 0; stopCircle(); render(); })
    .catch(function(){ el("err").textContent = t("error"); });
});
applyLang();
loadDemo();
</script>
</body>
</html>
`;
}
