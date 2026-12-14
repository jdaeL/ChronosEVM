import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { limaDate } from "../src/server/dates.js";
import { computeCut, type EvmInput } from "../src/server/evm.js";

const fixture = JSON.parse(readFileSync(new URL("../fixtures/evm-caso-referencia.json", import.meta.url), "utf8"));
const reference: EvmInput = {
  currency: fixture.project.currency,
  bacCents: fixture.project.bacCents,
  tasks: fixture.tasks,
  timeLogs: fixture.timeLogs,
};

test("CA-04: el caso de referencia coincide en los cortes del 8 y del 9", () => {
  for (const expected of fixture.expectedCuts) {
    const { currency, bac, ...cut } = computeCut(reference, expected.cutoff);
    assert.deepEqual(cut, expected);
    assert.equal(currency, "USD");
    assert.equal(bac, "10000.00");
  }
});

test("CA-05: sin PV ni AC, los índices son N/D", () => {
  const cut = computeCut(reference, "2026-11-01");
  assert.deepEqual([cut.pv, cut.ac, cut.cpi, cut.spi, cut.eac], ["0.00", "0.00", null, null, null]);
});

test("CA-05: con AC positivo y EV cero, CPI es 0.00 y EAC es N/D", () => {
  const cut = computeCut({ ...reference, tasks: [] }, "2026-11-08");
  assert.equal(cut.cpi, "0.00");
  assert.equal(cut.eac, null);
});

test("AC exige fecha de trabajo y de aprobación dentro del corte", () => {
  const log = { minutes: 60, hourlyRateCents: 10000, status: "approved" as const };
  const input = { ...reference, timeLogs: [{ ...log, workDate: "2026-11-10", approvedDate: "2026-11-05" }] };
  assert.equal(computeCut(input, "2026-11-09").ac, "0.00");
  assert.equal(computeCut(input, "2026-11-10").ac, "100.00");
});

test("la precisión intermedia no acumula redondeos", () => {
  // Tres imputaciones de 1 minuto a USD 100/h: 5 USD exactos, no 3 × 1.67 = 5.01.
  const log = {
    workDate: "2026-11-01",
    approvedDate: "2026-11-01",
    status: "approved" as const,
    minutes: 1,
    hourlyRateCents: 10000,
  };
  assert.equal(computeCut({ ...reference, timeLogs: [log, log, log] }, "2026-11-01").ac, "5.00");
});

test("las fechas de negocio usan la hora de Lima", () => {
  assert.equal(limaDate(new Date("2026-11-09T04:59:00Z")), "2026-11-08");
  assert.equal(limaDate(new Date("2026-11-09T05:00:00Z")), "2026-11-09");
});

test("AC ignora imputaciones pendientes y rechazadas", () => {
  const base = { workDate: "2026-11-01", minutes: 60, hourlyRateCents: 10000 };
  const timeLogs = [
    { ...base, status: "pending" as const, approvedDate: null },
    { ...base, status: "rejected" as const, approvedDate: "2026-11-01" },
  ];
  const cut = computeCut({ ...reference, timeLogs }, "2026-11-09");
  assert.equal(cut.ac, "0.00");
  assert.equal(cut.cpi, null);
});
