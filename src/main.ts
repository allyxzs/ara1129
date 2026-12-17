// main.ts — CLI of ARA 1129 Breathing Plan (Plano de Respiração).
//
//   bin/ara1129 demo [--json]
//   bin/ara1129 plan exemplo/plano.json [--json]
//   bin/ara1129 grafico [file.svg]
//   bin/ara1129 serve [--porta 11290]
//   bin/ara1129 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { montarPlano, ErroRespiracao } from "./respiracao.ts";
import { executarDemo, relatorioDemo } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1129 · Breathing Plan ${VERSAO}
A gradual weekly tide of breathing practice — local and private.

Builds a week-by-week plan from your level, goal (calm/focus/sleep),
minutes available per day, duration in weeks or days, and the length of
one comfortable breath. The inhale-hold-exhale pattern and the daily
minutes ramp up slowly with hard weekly caps; you get sessions per day,
breaths per session and totals, plus honest warnings.

Safety: this is not medical advice. Stop if you feel dizzy or
uncomfortable. Asthma or another respiratory condition, pregnancy,
shortness of breath or chest pain: talk to a health professional first.
Persistent pain or breathlessness needs a professional, not an app.

Usage:
  ./bin/ara1129 demo                       offline demo (fictional person)
  ./bin/ara1129 demo --json                the same demo as JSON
  ./bin/ara1129 plan exemplo/plano.json    build a plan from a JSON file
  ./bin/ara1129 plan file.json --json      full plan as JSON
  ./bin/ara1129 grafico                    print assets/grafico.svg
  ./bin/ara1129 grafico out.svg            write the chart to out.svg
  ./bin/ara1129 serve                      tide page at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1129 --version                  version
  ./bin/ara1129 help                       this help

Input JSON: {"level":"beginner|intermediate|advanced",
  "goal":"calm|focus|sleep", "minutesPerDay":12, "weeks":6,
  "comfortableBreathSeconds":10} — or "durationDays" instead of "weeks",
  plus optional "daysPerWeek" and "startDate" (YYYY-MM-DD).
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1129 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json") ? JSON.stringify(demo, null, 2) : relatorioDemo(demo).trimEnd());
    } else if (cmd === "plan" || cmd === "plano") {
      const file = rest.find((a) => !a.startsWith("--"));
      if (!file) throw new ErroRespiracao("usage: ara1129 plan <plano.json> [--json]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroRespiracao(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const plano = montarPlano(parsed);
      console.log(rest.includes("--json") ? JSON.stringify(plano, null, 2) : relatorioDemo(plano, `plan from ${file}`).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroRespiracao("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
