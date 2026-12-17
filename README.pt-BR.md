# ARA 1129 · Plano de Respiração

[English](README.md) · **Português** · [Español](README.es.md)

![Demonstração do ARA 1129 Plano de Respiração](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1129" width="96" align="left">

**Uma maré semanal gradual de prática respiratória — padrões
inalar–segurar–exalar e minutos diários que sobem devagar, calculados
localmente a partir do seu nível, objetivo e tempo disponível.**

O ARA 1129 monta um plano de respiração semana a semana: informe seu
nível (iniciante / intermediário / avançado), seu objetivo (calma, foco
ou sono), quantos minutos por dia você tem, a duração em semanas ou
dias e quanto dura uma respiração confortável sua. Ele devolve um padrão
que começa mais suave que a sua respiração confortável e se aproxima do
ciclo-alvo do objetivo com tetos semanais rígidos, minutos diários com
rampa de no máximo +2 por semana, sessões por dia, respirações por
sessão e por semana, totais e avisos honestos. Tudo roda na sua máquina:
sem conta, sem telemetria, sem rede externa, zero dependências (só a
biblioteca padrão do Node 22+).

<br clear="left">

![Página da maré semanal com colunas dos dias e círculo de respiração](assets/print.png)

## ⚠️ Segurança primeiro — limites honestos

- **Este planejador não é aconselhamento médico** e não diagnostica nem
  trata nada.
- **Pare e respire normalmente se sentir tontura**, formigamento,
  ansiedade ou desconforto.
- **Se você tem asma ou outra condição respiratória, está grávida, ou
  sente falta de ar ou dor no peito, fale com um profissional de saúde
  antes de praticar.**
- **Dor ou falta de ar persistente precisa de um profissional de saúde,
  não de um aplicativo.** Os mesmos limites aparecem na página web nos
  três idiomas.

## O que ele faz

- **Padrão gradual (inalar–segurar–exalar)** — proporções por objetivo
  (calma 4-2-6, foco 4-4-4, sono 4-7-8) escaladas de um início abaixo da
  sua respiração confortável até um ciclo-alvo conforme o nível; o ciclo
  cresce no máximo min(1,5 s, 12%) por semana, e a retenção tem teto por
  nível (iniciante 4 s, intermediário 7 s, avançado 8 s — o excesso vai
  para a exalação).
- **Rampa de minutos** — os minutos diários começam perto da metade do
  que você ofereceu e crescem no máximo +2 min/semana até o seu tempo
  disponível; se o plano for curto demais para atingir o alvo, ele avisa
  em vez de pular etapas.
- **Sessões e respirações** — sessões por dia conforme objetivo e
  minutos (sono é sempre uma sessão à noite), com respirações por
  sessão, por dia, por semana e totais do plano, dias de prática e de
  descanso.
- **Avisos** — respiração confortável curta, dose diária pequena ou
  muito longa, retenções longas à frente, rampas com teto atingido,
  nota da sessão noturna do sono, dias de descanso.
- **Página da maré semanal trilíngue** — interface completa em inglês
  (padrão), português e espanhol, com seletor EN/PT/ES visível e
  preferência salva em `localStorage`. O herói é a maré da semana
  selecionada (7 colunas de dias com espuma no topo, descanso baixo e
  escuro) ao lado de um círculo de respiração animado que segue o padrão
  daquela semana; clique em qualquer cartão de semana para mover a maré.

![Gráfico da maré semanal gerado pelo próprio agente](assets/grafico.svg)

## Exemplo real (demo determinística)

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

## Como rodar

Requer Node.js 22+ (type stripping nativo de TypeScript; nada para
instalar).

```console
./bin/ara1129 demo                        # demo offline (pessoa fictícia)
./bin/ara1129 demo --json                 # a mesma demo em JSON
./bin/ara1129 plan exemplo/plano.json     # monta plano de um arquivo JSON
./bin/ara1129 plan arquivo.json --json    # plano completo em JSON
./bin/ara1129 grafico                     # imprime assets/grafico.svg
./bin/ara1129 serve                       # página em http://127.0.0.1:11290/
./bin/ara1129 --version
make test                                 # suíte de testes
make check                                # testes + diff do gráfico determinístico
```

JSON de entrada: `{"level":"beginner|intermediate|advanced",
"goal":"calm|focus|sleep", "minutesPerDay":12, "weeks":6,
"comfortableBreathSeconds":10}` — ou `"durationDays"` no lugar de
`"weeks"`, mais os opcionais `"daysPerWeek"` e `"startDate"`
(`YYYY-MM-DD`). Nomes de campos e valores em português (`nivel`,
`objetivo:"sono"`, `minutosPorDia`, `semanas`,
`tempoConfortavelSegundos`) também são aceitos.

## API local

O servidor escuta só em `127.0.0.1:11290`:

- `GET /api/health` → `{"ok":true,"agente":"ara1129","porta":11290}`
- `GET /api/demo` → o plano da demo determinística em JSON
- `POST /api/plan` → plano para o corpo JSON descrito acima
  (`/api/plano` também funciona); entrada inválida retorna `400`

## Testes

```console
node --test tests/*.test.ts
```

A suíte cobre a matemática do núcleo (somas das fases, tetos de rampa,
tetos de retenção, consistência de sessões/respirações, semanas
parciais, avisos, validação, demo e gráfico determinísticos), o
contrato HTTP e as garantias trilíngues: dicionários EN/PT/ES com o
mesmo conjunto exato de chaves, seletor + `localStorage` + inglês padrão
no HTML servido, limites de segurança nos três idiomas e os três
READMEs se linkando.

## Privacidade

Local e privado por desenho: o servidor escuta só em `127.0.0.1`, sem
conta, sem telemetria, sem CDN e sem nenhuma chamada de rede externa.
Suas entradas nunca saem desta máquina, e a demo usa dados fictícios com
data de referência fixa (2026-12-17).

## Limites

Além dos limites de segurança acima: o plano é aritmética sobre os
números que você fornece — ele não sente sua respiração, não mede nada
e não sabe se um padrão serve para você. Alvos e tetos são heurísticas
suaves, não orientação clínica; na dúvida, faça menos e prefira a
orientação de um profissional a este planejador.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
