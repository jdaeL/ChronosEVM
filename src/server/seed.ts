/**
 * Carga el caso sintético de fixtures/evm-caso-referencia.json con sus fechas
 * históricas. Es idempotente: si el proyecto ya existe, no lo toca.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dbPath } from "./config.js";
import { type Db, openDb } from "./db.js";

const PM = "u-pm";
const DEV = "u-dev";
const titles: Record<string, string> = {
  t1: "Catálogo de productos",
  t2: "Carrito de compras",
  t3: "Pagos y despliegue",
};

export function seed(db: Db): boolean {
  const fixture = JSON.parse(
    readFileSync(fileURLToPath(new URL("../../fixtures/evm-caso-referencia.json", import.meta.url)), "utf8"),
  );
  const p = fixture.project;
  if (db.prepare("SELECT 1 FROM projects WHERE id = ?").get(p.id)) return false;

  db.transaction(() => {
    db.prepare("INSERT INTO projects VALUES (?, ?, ?, ?, ?, ?, ?, ?)").run(
      p.id, PM, p.name, p.currency, p.bacCents, p.startDate, p.endDate, `${p.startDate}T12:00:00.000Z`,
    );
    db.prepare("INSERT INTO members VALUES (?, ?, ?)").run(p.id, DEV, fixture.timeLogs[0].hourlyRateCents);

    const task = db.prepare("INSERT INTO tasks VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
    for (const t of fixture.tasks) {
      task.run(
        t.id, p.id, DEV, titles[t.id] ?? t.id, t.budgetCents, t.plannedDate,
        t.acceptedDate ? "aceptada" : "pendiente", t.acceptedDate,
      );
    }

    const log = db.prepare("INSERT INTO time_logs VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
    for (const h of fixture.timeLogs) {
      log.run(h.id, h.taskId, DEV, h.workDate, h.minutes, h.hourlyRateCents, h.status, h.approvedDate);
    }
    // Imputación rechazada (CA-02): no modifica ninguna cifra del caso.
    log.run("h3", "t1", DEV, "2026-11-06", 180, 10000, "rejected", "2026-11-08");
  })();
  return true;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const db = openDb(dbPath);
  console.log(seed(db) ? "Caso sintético cargado." : "El caso sintético ya estaba cargado.");
  db.close();
}
