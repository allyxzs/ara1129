import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server;
let baseUrl = "";

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("GET /api/health exact contract", async () => {
  const r = await fetch(`${baseUrl}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1129", porta: 11290 });
});

test("GET /api/demo returns the fictional plan", async () => {
  const r = await fetch(`${baseUrl}/api/demo`);
  const d = await r.json();
  assert.equal(d.weeks.length, 6);
  assert.equal(d.summary.totalBreaths, 1656);
  assert.ok(d.safety.includes("not_medical_advice"));
});

test("POST /api/plan builds a gradual plan", async () => {
  const r = await fetch(`${baseUrl}/api/plan`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ level: "beginner", goal: "focus", minutesPerDay: 10, weeks: 4, comfortableBreathSeconds: 8 }),
  });
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.equal(d.weeks.length, 4);
  assert.ok(d.weeks[3].pattern.cycleSeconds >= d.weeks[0].pattern.cycleSeconds);
});

test("POST /api/plan rejects invalid JSON and invalid input", async () => {
  const bad = await fetch(`${baseUrl}/api/plan`, { method: "POST", body: "{nope" });
  assert.equal(bad.status, 400);
  const bad2 = await fetch(`${baseUrl}/api/plan`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ level: "beginner", goal: "calm", minutesPerDay: 500, comfortableBreathSeconds: 8 }),
  });
  assert.equal(bad2.status, 400);
});

test("GET / serves the trilingual tide page; unknown route 404s", async () => {
  const r = await fetch(`${baseUrl}/`);
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.ok(html.includes("ARA 1129"));
  assert.ok(html.includes('data-lang="en"') && html.includes('data-lang="pt"') && html.includes('data-lang="es"'));
  const nf = await fetch(`${baseUrl}/nope`);
  assert.equal(nf.status, 404);
});
