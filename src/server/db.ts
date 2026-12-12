import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import Database from "better-sqlite3";
import { hashPassword } from "./passwords.js";

export type Db = Database.Database;

const schema = `
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  username TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('pm', 'collaborator')),
  password_hash TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id),
  expires_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY,
  pm_id TEXT NOT NULL REFERENCES users(id),
  name TEXT NOT NULL,
  currency TEXT NOT NULL,
  bac_cents INTEGER NOT NULL CHECK (bac_cents > 0),
  start_date TEXT NOT NULL,
  end_date TEXT NOT NULL,
  baseline_activated_at TEXT
);
CREATE TABLE IF NOT EXISTS members (
  project_id TEXT NOT NULL REFERENCES projects(id),
  user_id TEXT NOT NULL REFERENCES users(id),
  hourly_rate_cents INTEGER NOT NULL CHECK (hourly_rate_cents > 0),
  PRIMARY KEY (project_id, user_id)
);
CREATE TABLE IF NOT EXISTS tasks (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects(id),
  assignee_id TEXT NOT NULL REFERENCES users(id),
  title TEXT NOT NULL,
  budget_cents INTEGER NOT NULL CHECK (budget_cents > 0),
  planned_date TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pendiente' CHECK (status IN ('pendiente', 'en revisión', 'aceptada')),
  accepted_date TEXT
);
CREATE TABLE IF NOT EXISTS time_logs (
  id TEXT PRIMARY KEY,
  task_id TEXT NOT NULL REFERENCES tasks(id),
  author_id TEXT NOT NULL REFERENCES users(id),
  work_date TEXT NOT NULL,
  minutes INTEGER NOT NULL CHECK (minutes > 0),
  hourly_rate_cents INTEGER NOT NULL CHECK (hourly_rate_cents > 0),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  decided_date TEXT
);
`;

export const demoUsers = [
  { id: "u-pm", username: "pm", name: "PM Demo", role: "pm" },
  { id: "u-dev", username: "colaborador", name: "Colaborador Demo", role: "collaborator" },
] as const;

export function openDb(path: string, demoPassword = process.env.DEMO_PASSWORD || "demo1234"): Db {
  if (path !== ":memory:") mkdirSync(dirname(path), { recursive: true });
  const db = new Database(path);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");
  db.exec(schema);

  const exists = db.prepare("SELECT 1 FROM users WHERE id = ?");
  const insert = db.prepare("INSERT INTO users VALUES (?, ?, ?, ?, ?)");
  for (const user of demoUsers) {
    if (!exists.get(user.id)) {
      insert.run(user.id, user.username, user.name, user.role, hashPassword(demoPassword));
    }
  }
  return db;
}
