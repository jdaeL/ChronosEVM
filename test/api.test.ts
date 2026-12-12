import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import type { Server } from "node:http";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, before, describe, test } from "node:test";
import { createApp } from "../src/server/app.js";
import { type Db, openDb } from "../src/server/db.js";
import { hashPassword } from "../src/server/passwords.js";
import { seed } from "../src/server/seed.js";

const dir = mkdtempSync(join(tmpdir(), "chronos-"));
const dbFile = join(dir, "test.sqlite");
let db: Db;
let server: Server;
let base: string;
let clock = new Date("2026-11-07T12:00:00-05:00");
const setClock = (day: string) => (clock = new Date(`${day}T12:00:00-05:00`));

async function start() {
  db = openDb(dbFile, "demo1234");
  server = createApp(db, () => clock).listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}/api`;
}

async function stop() {
  server.closeAllConnections();
  await new Promise((resolve) => server.close(resolve));
  db.close();
}

async function login(username: string) {
  const response = await fetch(`${base}/session`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password: "demo1234" }),
  });
  assert.equal(response.status, 200);
  const cookie = response.headers.getSetCookie()[0].split(";")[0];
  return async (method: string, path: string, body?: unknown) => {
    const res = await fetch(`${base}${path}`, {
      method,
      headers: { Cookie: cookie, "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    return { status: res.status, body: res.status === 204 ? null : await res.json() };
  };
}

type Client = Awaited<ReturnType<typeof login>>;

describe("flujo obligatorio", () => {
  let pm: Client;
  let dev: Client;
  let projectId: string;
  let tasks: string[];
  let approvedLog: string;
  let lateLog: string;

  /** Avanza el reloj simulado; las sesiones de 12 h vencen, así que se renuevan. */
  const at = async (day: string) => {
    setClock(day);
    pm = await login("pm");
    dev = await login("colaborador");
  };
  const cut = async (day: string) => (await pm("GET", `/projects/${projectId}/evm?cutoff=${day}`)).body;
  const logTime = (task: string, minutes: number, workDate = "2026-11-07") =>
    dev("POST", `/tasks/${task}/time-logs`, { workDate, minutes });

  before(async () => {
    await start();
    pm = await login("pm");
    dev = await login("colaborador");
  });
  after(async () => {
    await stop();
    rmSync(dir, { recursive: true, force: true });
  });

  test("CA-01: crea el proyecto, rechaza un BAC descuadrado y fija la línea base", async () => {
    const created = await pm("POST", "/projects", {
      name: "Portal",
      currency: "USD",
      bacCents: 1_000_000,
      startDate: "2026-11-01",
      endDate: "2026-11-30",
    });
    assert.equal(created.status, 201);
    projectId = created.body.id;
    assert.equal((await pm("PUT", `/projects/${projectId}/members/u-dev`, { hourlyRateCents: 10000 })).status, 200);

    const addTask = async (budgetCents: number, plannedDate: string) =>
      pm("POST", `/projects/${projectId}/tasks`, { title: "Tarea", assigneeId: "u-dev", budgetCents, plannedDate });
    assert.equal((await addTask(100, "2026-12-01")).status, 400);
    tasks = [
      (await addTask(300_000, "2026-11-08")).body.id,
      (await addTask(100_000, "2026-11-08")).body.id,
    ];

    const mismatch = await pm("POST", `/projects/${projectId}/baseline/activate`);
    assert.equal(mismatch.status, 409);
    assert.equal(mismatch.body.code, "BASELINE_MISMATCH");
    assert.equal((await logTime(tasks[0], 60)).status, 409);

    tasks.push((await addTask(600_000, "2026-11-22")).body.id);
    const activated = await pm("POST", `/projects/${projectId}/baseline/activate`);
    assert.equal(activated.body.baselineActive, true);
    assert.equal((await addTask(100, "2026-11-22")).status, 409);
    assert.equal((await pm("DELETE", `/tasks/${tasks[0]}`)).status, 409);
  });

  test("CA-02: solo las horas aprobadas suman AC y el colaborador no puede aprobar", async () => {
    approvedLog = (await logTime(tasks[0], 2100)).body.id;
    lateLog = (await logTime(tasks[1], 120)).body.id;
    const rejected = (await logTime(tasks[0], 180)).body.id;

    assert.equal((await dev("POST", `/time-logs/${approvedLog}/decision`, { decision: "approve" })).status, 403);
    assert.equal((await dev("POST", `/tasks/${tasks[0]}/accept`)).status, 403);
    assert.equal((await dev("GET", `/projects/${projectId}/evm?cutoff=2026-11-08`)).status, 403);

    // Cambiar la tarifa conserva el costo de lo ya registrado.
    await pm("PUT", `/projects/${projectId}/members/u-dev`, { hourlyRateCents: 20000 });

    await at("2026-11-08");
    await pm("POST", `/time-logs/${rejected}/decision`, { decision: "reject" });
    assert.equal((await cut("2026-11-08")).ac, "0.00");
    const approved = await pm("POST", `/time-logs/${approvedLog}/decision`, { decision: "approve" });
    assert.equal(approved.body.approvedDate, "2026-11-08");
    assert.equal((await pm("POST", `/time-logs/${approvedLog}/decision`, { decision: "reject" })).status, 409);
    assert.equal((await cut("2026-11-08")).ac, "3500.00");
    assert.equal((await cut("2026-11-07")).ac, "0.00");
  });

  test("CA-03: aprobar cambia AC; aceptar cambia EV una sola vez", async () => {
    assert.equal((await pm("POST", `/tasks/${tasks[0]}/accept`)).status, 409);
    assert.equal((await dev("POST", `/tasks/${tasks[0]}/submit`)).body.status, "en revisión");
    assert.equal((await cut("2026-11-08")).ev, "0.00");

    const first = await pm("POST", `/tasks/${tasks[0]}/accept`);
    assert.equal((await cut("2026-11-08")).ev, "3000.00");
    await at("2026-11-09");
    const again = await pm("POST", `/tasks/${tasks[0]}/accept`);
    assert.equal(again.status, 200);
    assert.equal(again.body.acceptedDate, first.body.acceptedDate);
    assert.equal((await logTime(tasks[0], 60)).status, 409);
  });

  test("CA-04: los cortes pasados no cambian con eventos posteriores", async () => {
    const before8 = await cut("2026-11-08");
    assert.deepEqual(
      [before8.pv, before8.ev, before8.ac, before8.cv, before8.sv, before8.cpi, before8.spi, before8.eac],
      ["4000.00", "3000.00", "3500.00", "-500.00", "-1000.00", "0.86", "0.75", "11666.67"],
    );

    await dev("POST", `/tasks/${tasks[1]}/submit`);
    await pm("POST", `/tasks/${tasks[1]}/accept`);
    assert.deepEqual(await cut("2026-11-08"), before8);
    assert.equal((await cut("2026-11-09")).ev, "4000.00");

    // CA-02: la imputación aprobada tarde aparece desde su fecha de aprobación.
    await at("2026-11-10");
    await pm("POST", `/time-logs/${lateLog}/decision`, { decision: "approve" });
    assert.equal((await cut("2026-11-09")).ac, "3500.00");
    assert.equal((await cut("2026-11-10")).ac, "3700.00");

    const series = await pm("GET", `/projects/${projectId}/evm/series?cutoff=2026-11-10`);
    assert.deepEqual(series.body.at(-1), await cut("2026-11-10"));
  });

  test("errores del contrato: 400, 401, 403 y 404", async () => {
    assert.equal((await fetch(`${base}/projects`)).status, 401);
    assert.equal((await pm("GET", "/projects/no-existe")).status, 404);
    assert.equal((await pm("GET", `/projects/${projectId}/evm?cutoff=2026-02-30`)).status, 400);
    assert.equal((await logTime(tasks[2], 0)).status, 400);
    assert.equal((await logTime(tasks[2], 1.5)).status, 400);
    assert.equal((await logTime(tasks[2], 60, "2026-11-11")).status, 400);

    const bad = await fetch(`${base}/session`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{",
    });
    assert.equal(bad.status, 400);

    // Un colaborador ajeno al proyecto no lo ve ni imputa.
    db.prepare("INSERT INTO users VALUES ('u-otro', 'otro', 'Otro', 'collaborator', ?)").run(hashPassword("demo1234"));
    const other = await login("otro");
    assert.deepEqual((await other("GET", "/projects")).body, []);
    assert.equal((await other("GET", `/projects/${projectId}/tasks`)).status, 403);
    assert.equal((await other("POST", `/tasks/${tasks[2]}/time-logs`, { workDate: "2026-11-09", minutes: 60 })).status, 403);

    // Miembro del proyecto, pero sin la tarea asignada.
    await pm("PUT", `/projects/${projectId}/members/u-otro`, { hourlyRateCents: 5000 });
    assert.equal((await other("POST", `/tasks/${tasks[2]}/time-logs`, { workDate: "2026-11-09", minutes: 60 })).status, 403);
    assert.equal((await other("POST", `/tasks/${tasks[2]}/submit`)).status, 403);
    assert.deepEqual((await other("GET", `/projects/${projectId}/time-logs`)).body, []);
  });

  test("el inicio de sesión se bloquea tras cinco fallos", async () => {
    const attempt = (password: string) =>
      fetch(`${base}/session`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: "intruso", password }),
      });
    for (let i = 0; i < 5; i++) assert.equal((await attempt("mal")).status, 401);
    const blocked = await attempt("demo1234");
    assert.equal(blocked.status, 429);
    assert.equal(blocked.headers.get("cache-control"), "no-store");
  });

  test("cerrar sesión invalida la cookie", async () => {
    const temp = await login("pm");
    assert.equal((await temp("DELETE", "/session")).status, 204);
    assert.equal((await temp("GET", "/projects")).status, 401);
  });

  test("CA-06: los registros sobreviven al reinicio del proceso", async () => {
    const before10 = await cut("2026-11-10");
    await stop();
    await start();
    pm = await login("pm");
    assert.deepEqual(await cut("2026-11-10"), before10);
  });

  test("la semilla reproduce el caso de referencia y es idempotente", async () => {
    assert.equal(seed(db), true);
    assert.equal(seed(db), false);
    const result = await pm("GET", "/projects/portal-demo/evm?cutoff=2026-11-08");
    assert.equal(result.body.eac, "11666.67");
    assert.equal(result.body.ac, "3500.00");
  });
});
