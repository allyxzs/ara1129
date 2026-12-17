# ARA 1129 · Plan de Respiración

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![Demostración del ARA 1129 Plan de Respiración](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo del ARA 1129" width="96" align="left">

**Una marea semanal gradual de práctica respiratoria — patrones
inhalar–retener–exhalar y minutos diarios que suben despacio,
calculados localmente desde tu nivel, objetivo y tiempo disponible.**

ARA 1129 crea un plan de respiración semana a semana: indica tu nivel
(principiante / intermedio / avanzado), tu objetivo (calma, enfoque o
sueño), cuántos minutos al día tienes, la duración en semanas o días y
cuánto dura una respiración cómoda tuya. Devuelve un patrón que empieza
más suave que tu respiración cómoda y se acerca al ciclo objetivo con
topes semanales estrictos, minutos diarios con rampa de máximo +2 por
semana, sesiones por día, respiraciones por sesión y por semana,
totales y avisos honestos. Todo funciona en tu máquina: sin cuenta, sin
telemetría, sin red externa, cero dependencias (solo la biblioteca
estándar de Node 22+).

<br clear="left">

![Página de la marea semanal con columnas de días y círculo de respiración](assets/print.png)

## ⚠️ Seguridad primero — límites honestos

- **Este planificador no es consejo médico** y no diagnostica ni trata
  nada.
- **Detente y respira normalmente si sientes mareo**, hormigueo,
  ansiedad o incomodidad.
- **Si tienes asma u otra condición respiratoria, estás embarazada, o
  sientes falta de aire o dolor en el pecho, habla con un profesional
  de salud antes de practicar.**
- **El dolor o la falta de aire persistente necesita un profesional de
  salud, no una aplicación.** Los mismos límites se muestran en la
  página web en los tres idiomas.

## Qué hace

- **Patrón gradual (inhalar–retener–exhalar)** — proporciones por
  objetivo (calma 4-2-6, enfoque 4-4-4, sueño 4-7-8) escaladas desde un
  inicio por debajo de tu respiración cómoda hacia un ciclo objetivo
  según el nivel; el ciclo crece como máximo min(1,5 s, 12%) por semana
  y la retención tiene tope por nivel (principiante 4 s, intermedio
  7 s, avanzado 8 s — el exceso pasa a la exhalación).
- **Rampa de minutos** — los minutos diarios empiezan cerca de la mitad
  de lo que ofreciste y crecen como máximo +2 min/semana hasta tu tiempo
  disponible; si el plan es demasiado corto para llegar al objetivo, lo
  avisa en vez de saltar etapas.
- **Sesiones y respiraciones** — sesiones por día según objetivo y
  minutos (sueño es siempre una sesión nocturna), con respiraciones por
  sesión, por día, por semana y totales del plan, días de práctica y de
  descanso.
- **Avisos** — respiración cómoda corta, dosis diaria pequeña o muy
  larga, retenciones largas por delante, rampas con tope alcanzado,
  nota de la sesión nocturna del sueño, días de descanso.
- **Página de la marea semanal trilingüe** — interfaz completa en
  inglés (predeterminado), portugués y español, con selector EN/PT/ES
  visible y preferencia guardada en `localStorage`. El héroe es la marea
  de la semana seleccionada (7 columnas de días con espuma arriba,
  descanso bajo y oscuro) junto a un círculo de respiración animado que
  sigue el patrón de esa semana; haz clic en cualquier tarjeta de semana
  para mover la marea.

![Gráfico de la marea semanal generado por el propio agente](assets/grafico.svg)

## Ejemplo real (demo determinista)

```console
$ ./bin/ara1129 demo
ARA 1129 Breathing Plan — demo (fictional person) (from 2026-12-17)
Level intermediate · goal calm · up to 12 min/day · 6 weeks · comfortable breath 10s · 6 practice days/week
Pattern (inhale-hold-exhale): 3-1.5-4.5s -> 4.5-2.5-7s (target cycle 14s, reached: yes)
Totals: 36 practice days · 36 sessions · 324 minutes · 1656 breaths

Week by week:
  week 1  2026-12-17  pattern 3-1.5-4.5s   cycle    9s   6.7 breaths/min   6 min/day in 1 session(s)   40 breaths/session   240 breaths/week
  week 3  2026-12-31  pattern 3.5-2-5.5s   cycle   11s   5.5 breaths/min   8 min/day in 1 session(s)   43 breaths/session   258 breaths/week
  week 6  2027-01-21  pattern 4.5-2.5-7s   cycle   14s   4.3 breaths/min  12 min/day in 1 session(s)   51 breaths/session   306 breaths/week
```

## Cómo ejecutarlo

Requiere Node.js 22+ (type stripping nativo de TypeScript; nada que
instalar).

```console
./bin/ara1129 demo                        # demo sin conexión (persona ficticia)
./bin/ara1129 demo --json                 # la misma demo en JSON
./bin/ara1129 plan exemplo/plano.json     # crea un plan desde un archivo JSON
./bin/ara1129 plan archivo.json --json    # plan completo en JSON
./bin/ara1129 grafico                     # imprime assets/grafico.svg
./bin/ara1129 serve                       # página en http://127.0.0.1:11290/
./bin/ara1129 --version
make test                                 # suite de pruebas
make check                                # pruebas + diff del gráfico determinista
```

JSON de entrada: `{"level":"beginner|intermediate|advanced",
"goal":"calm|focus|sleep", "minutesPerDay":12, "weeks":6,
"comfortableBreathSeconds":10}` — o `"durationDays"` en lugar de
`"weeks"`, más los opcionales `"daysPerWeek"` y `"startDate"`
(`YYYY-MM-DD`). También se aceptan campos y valores en portugués
(`nivel`, `objetivo:"sono"`, `minutosPorDia`, `semanas`,
`tempoConfortavelSegundos`).

## API local

El servidor escucha solo en `127.0.0.1:11290`:

- `GET /api/health` → `{"ok":true,"agente":"ara1129","porta":11290}`
- `GET /api/demo` → el plan de la demo determinista en JSON
- `POST /api/plan` → plan para el cuerpo JSON descrito arriba
  (`/api/plano` también funciona); una entrada inválida devuelve `400`

## Pruebas

```console
node --test tests/*.test.ts
```

La suite cubre la matemática del núcleo (sumas de fases, topes de
rampa, topes de retención, consistencia de sesiones/respiraciones,
semanas parciales, avisos, validación, demo y gráfico deterministas),
el contrato HTTP y las garantías trilingües: diccionarios EN/PT/ES con
el mismo conjunto exacto de claves, selector + `localStorage` + inglés
predeterminado en el HTML servido, límites de seguridad en los tres
idiomas y los tres READMEs enlazándose entre sí.

## Privacidad

Local y privado por diseño: el servidor escucha solo en `127.0.0.1`,
sin cuenta, sin telemetría, sin CDN y sin ninguna llamada de red
externa. Tus datos nunca salen de esta máquina y la demo usa datos
ficticios con fecha de referencia fija (2026-12-17).

## Límites

Además de los límites de seguridad anteriores: el plan es aritmética
sobre los números que proporcionas — no siente tu respiración, no mide
nada y no sabe si un patrón te conviene. Objetivos y topes son
heurísticas suaves, no orientación clínica; ante la duda, haz menos y
prefiere la orientación de un profesional a este planificador.

## Licencia

MIT © 2026 allyxzs — consulta [LICENSE](LICENSE).
