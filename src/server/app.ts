import { createHash, randomBytes, randomUUID } from "node:crypto";
import { fileURLToPath } from "node:url";
import express, { type ErrorRequestHandler, type Request, type RequestHandler } from "express";
import { isDate, limaDate } from "./dates.js";
import type { Db } from "./db.js";
import { ApiError, conflict, forbidden, invalid, notFound } from "./errors.js";
import { computeCut, type EvmInput, type EvmTask, type EvmTimeLog } from "./evm.js";
import { checkPassword } from "./passwords.js";
import { type Body, date, positiveInt, text } from "./validate.js";

const SESSION_MS = 12 * 60 * 60 * 1000;
const COOKIE = "chronos_session";
/** Tras este número de fallos, el usuario queda bloqueado durante LOCK_MS. */
const MAX_FAILURES = 5;
const LOCK_MS = 15 * 60 * 1000;

interface User {
  id: string;
  username: string;
  name: string;
  role: "pm" | "collaborator";
}

interface ProjectRow {
  id: string;
  pm_id: string;
  name: string;
  currency: string;
  bac_cents: number;
  start_date: string;
  end_date: string;
  baseline_activated_at: string | null;
}

interface TaskRow {
  id: string;
  project_id: string;
  assignee_id: string;
  assignee_name: string;
  title: string;
  budget_cents: number;
  planned_date: string;
  status: "pendiente" | "en revisión" | "aceptada";
  accepted_date: string | null;
}

interface LogRow {
  id: string;
  task_id: string;
  task_title: string;
  author_id: string;
  author_name: string;
  work_date: string;
  minutes: number;
  hourly_rate_cents: number;
  status: "pending" | "approved" | "rejected";
  decided_date: string | null;
}

const projectDto = (p: ProjectRow) => ({
  id: p.id,
  name: p.name,
  currency: p.currency,
  bacCents: p.bac_cents,
  startDate: p.start_date,
  endDate: p.end_date,
  baselineActive: p.baseline_activated_at !== null,
});

const taskDto = (t: TaskRow) => ({
  id: t.id,
  projectId: t.project_id,
  title: t.title,
  assigneeId: t.assignee_id,
  assigneeName: t.assignee_name,
  budgetCents: t.budget_cents,
  plannedDate: t.planned_date,
  status: t.status,
  acceptedDate: t.accepted_date,
});

const logDto = (l: LogRow) => ({
  id: l.id,
  taskId: l.task_id,
  taskTitle: l.task_title,
  authorId: l.author_id,
  authorName: l.author_name,
  workDate: l.work_date,
  minutes: l.minutes,
  hourlyRateCents: l.hourly_rate_cents,
  status: l.status,
  approvedDate: l.status === "approved" ? l.decided_date : null,
});

const sha256 = (value: string) => createHash("sha256").update(value).digest("hex");

const readToken = (req: Request) =>
  req.headers.cookie
    ?.split(";")
    .map((part) => part.trim().split("="))
    .find(([name]) => name === COOKIE)?.[1];

export function createApp(db: Db, now: () => Date = () => new Date()) {
  const app = express();
  app.disable("x-powered-by");
  app.use((_req, res, next) => {
    res.set({
      "Content-Security-Policy": "default-src 'self'; frame-ancestors 'none'",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer",
    });
    next();
  });
  app.use(express.json({ limit: "20kb" }));

  const today = () => limaDate(now());

  // ---------- acceso a datos ----------

  const taskSelect = `SELECT t.*, u.name AS assignee_name FROM tasks t JOIN users u ON u.id = t.assignee_id`;
  const logSelect = `SELECT l.*, t.title AS task_title, u.name AS author_name
    FROM time_logs l JOIN tasks t ON t.id = l.task_id JOIN users u ON u.id = l.author_id`;

  const getTask = (id: string) => {
    const task = db.prepare(`${taskSelect} WHERE t.id = ?`).get(id) as TaskRow | undefined;
    if (!task) throw notFound("La tarea no existe.");
    return task;
  };
  const getLog = (id: string) => {
    const log = db.prepare(`${logSelect} WHERE l.id = ?`).get(id) as LogRow | undefined;
    if (!log) throw notFound("La imputación no existe.");
    return log;
  };
  const getMember = (projectId: string, userId: string) =>
    db
      .prepare("SELECT hourly_rate_cents AS rate FROM members WHERE project_id = ? AND user_id = ?")
      .get(projectId, userId) as { rate: number } | undefined;

  /** Proyecto visible para el usuario: su PM o un colaborador asignado. */
  const getProject = (id: string, user: User) => {
    const project = db.prepare("SELECT * FROM projects WHERE id = ?").get(id) as ProjectRow | undefined;
    if (!project) throw notFound("El proyecto no existe.");
    const allowed = user.role === "pm" ? project.pm_id === user.id : Boolean(getMember(id, user.id));
    if (!allowed) throw forbidden("No perteneces a este proyecto.");
    return project;
  };

  const requireRole = (user: User, role: User["role"]) => {
    if (user.role !== role) {
      throw forbidden(role === "pm" ? "Solo el PM puede hacer esto." : "Solo un colaborador puede hacer esto.");
    }
  };

  const ownProject = (id: string, user: User) => {
    requireRole(user, "pm");
    return getProject(id, user);
  };

  const requireDraft = (project: ProjectRow) => {
    if (project.baseline_activated_at) {
      throw conflict("BASELINE_ACTIVE", "La línea base ya está activa y no admite cambios.");
    }
  };

  const requireBaseline = (project: ProjectRow) => {
    if (!project.baseline_activated_at) {
      throw conflict("BASELINE_INACTIVE", "La línea base todavía no está activa.");
    }
  };

  const evmInput = (project: ProjectRow): EvmInput => ({
    currency: project.currency,
    bacCents: project.bac_cents,
    tasks: db
      .prepare(
        `SELECT budget_cents AS budgetCents, planned_date AS plannedDate, accepted_date AS acceptedDate
         FROM tasks WHERE project_id = ?`,
      )
      .all(project.id) as EvmTask[],
    timeLogs: db
      .prepare(
        `SELECT l.work_date AS workDate, l.minutes, l.hourly_rate_cents AS hourlyRateCents, l.status,
                CASE WHEN l.status = 'approved' THEN l.decided_date END AS approvedDate
         FROM time_logs l JOIN tasks t ON t.id = l.task_id WHERE t.project_id = ?`,
      )
      .all(project.id) as EvmTimeLog[],
  });

  // ---------- sesión ----------

  const api = express.Router();
  api.use((_req, res, next) => {
    res.set("Cache-Control", "no-store");
    next();
  });
  const failures = new Map<string, { count: number; until: number }>();

  api.post("/session", (req, res) => {
    const body = (req.body ?? {}) as Body;
    const username = text(body, "username", 60);
    const password = text(body, "password", 200);
    const failed = failures.get(username);
    if (failed && failed.count >= MAX_FAILURES && failed.until > now().getTime()) {
      throw new ApiError(429, "TOO_MANY_ATTEMPTS", "Demasiados intentos fallidos. Espera 15 minutos.");
    }
    const user = db.prepare("SELECT * FROM users WHERE username = ?").get(username) as
      | (User & { password_hash: string })
      | undefined;
    if (!user || !checkPassword(password, user.password_hash)) {
      const count = failed && failed.until > now().getTime() ? failed.count + 1 : 1;
      // Se acota la memoria ante nombres de usuario arbitrarios.
      if (failures.size >= 1000) failures.clear();
      failures.set(username, { count, until: now().getTime() + LOCK_MS });
      throw new ApiError(401, "BAD_CREDENTIALS", "Usuario o contraseña incorrectos.");
    }
    failures.delete(username);
    const token = randomBytes(32).toString("hex");
    db.prepare("DELETE FROM sessions WHERE expires_at < ?").run(now().getTime());
    db.prepare("INSERT INTO sessions VALUES (?, ?, ?)").run(sha256(token), user.id, now().getTime() + SESSION_MS);
    res.cookie(COOKIE, token, { httpOnly: true, sameSite: "strict", maxAge: SESSION_MS, path: "/" });
    res.json({ userId: user.id, role: user.role, name: user.name });
  });

  const authenticate: RequestHandler = (req, res, next) => {
    const token = readToken(req);
    const user = token
      ? (db
          .prepare(
            `SELECT u.id, u.username, u.name, u.role FROM sessions s JOIN users u ON u.id = s.user_id
             WHERE s.token_hash = ? AND s.expires_at > ?`,
          )
          .get(sha256(token), now().getTime()) as User | undefined)
      : undefined;
    if (!user) throw new ApiError(401, "NO_SESSION", "Inicia sesión para continuar.");
    res.locals.user = user;
    next();
  };
  api.use(authenticate);

  api.get("/session", (_req, res) => {
    const user = res.locals.user as User;
    res.json({ userId: user.id, role: user.role, name: user.name });
  });

  api.delete("/session", (req, res) => {
    db.prepare("DELETE FROM sessions WHERE token_hash = ?").run(sha256(readToken(req)!));
    res.clearCookie(COOKIE, { path: "/" }).status(204).end();
  });

  // ---------- proyectos ----------

  api.get("/users", (_req, res) => {
    requireRole(res.locals.user, "pm");
    res.json(db.prepare("SELECT id AS userId, name FROM users WHERE role = 'collaborator' ORDER BY name").all());
  });

  api.get("/projects", (_req, res) => {
    const user = res.locals.user as User;
    const sql =
      user.role === "pm"
        ? "SELECT * FROM projects WHERE pm_id = ? ORDER BY rowid DESC"
        : `SELECT p.* FROM projects p JOIN members m ON m.project_id = p.id
           WHERE m.user_id = ? ORDER BY p.rowid DESC`;
    res.json((db.prepare(sql).all(user.id) as ProjectRow[]).map(projectDto));
  });

  api.post("/projects", (req, res) => {
    const user = res.locals.user as User;
    requireRole(user, "pm");
    const body = (req.body ?? {}) as Body;
    const name = text(body, "name");
    const currency = text(body, "currency", 3).toUpperCase();
    if (!/^[A-Z]{3}$/.test(currency)) throw invalid("La moneda debe ser un código de tres letras, como USD.");
    const bacCents = positiveInt(body, "bacCents");
    const startDate = date(body, "startDate");
    const endDate = date(body, "endDate");
    if (endDate < startDate) throw invalid("La fecha de fin no puede ser anterior a la de inicio.");

    const id = randomUUID();
    db.prepare("INSERT INTO projects VALUES (?, ?, ?, ?, ?, ?, ?, NULL)").run(
      id,
      user.id,
      name,
      currency,
      bacCents,
      startDate,
      endDate,
    );
    res.status(201).json(projectDto(getProject(id, user)));
  });

  api.get("/projects/:id", (req, res) => {
    const user = res.locals.user as User;
    const project = getProject(req.params.id, user);
    const members = db
      .prepare(
        `SELECT m.user_id AS userId, u.name, m.hourly_rate_cents AS hourlyRateCents
         FROM members m JOIN users u ON u.id = m.user_id
         WHERE m.project_id = ? AND (? = 'pm' OR m.user_id = ?) ORDER BY u.name`,
      )
      .all(project.id, user.role, user.id);
    res.json({ ...projectDto(project), members });
  });

  api.put("/projects/:id/members/:userId", (req, res) => {
    const project = ownProject(req.params.id, res.locals.user);
    const rate = positiveInt((req.body ?? {}) as Body, "hourlyRateCents");
    const member = db
      .prepare("SELECT id FROM users WHERE id = ? AND role = 'collaborator'")
      .get(req.params.userId);
    if (!member) throw notFound("El colaborador no existe.");
    db.prepare(
      `INSERT INTO members VALUES (?, ?, ?)
       ON CONFLICT (project_id, user_id) DO UPDATE SET hourly_rate_cents = excluded.hourly_rate_cents`,
    ).run(project.id, req.params.userId, rate);
    res.json({ userId: req.params.userId, hourlyRateCents: rate });
  });

  // ---------- tareas y línea base ----------

  api.get("/projects/:id/tasks", (req, res) => {
    const user = res.locals.user as User;
    const project = getProject(req.params.id, user);
    const rows = db
      .prepare(
        `${taskSelect} WHERE t.project_id = ? AND (? = 'pm' OR t.assignee_id = ?)
         ORDER BY t.planned_date, t.rowid`,
      )
      .all(project.id, user.role, user.id) as TaskRow[];
    res.json(rows.map(taskDto));
  });

  api.post("/projects/:id/tasks", (req, res) => {
    const project = ownProject(req.params.id, res.locals.user);
    requireDraft(project);
    const body = (req.body ?? {}) as Body;
    const title = text(body, "title");
    const assigneeId = text(body, "assigneeId", 60);
    const budgetCents = positiveInt(body, "budgetCents");
    const plannedDate = date(body, "plannedDate");
    if (!getMember(project.id, assigneeId)) {
      throw invalid("El responsable debe ser un colaborador con tarifa asignada en el proyecto.");
    }
    if (plannedDate < project.start_date || plannedDate > project.end_date) {
      throw invalid("La fecha planificada debe estar dentro de las fechas del proyecto.");
    }
    const id = randomUUID();
    db.prepare(
      `INSERT INTO tasks (id, project_id, assignee_id, title, budget_cents, planned_date)
       VALUES (?, ?, ?, ?, ?, ?)`,
    ).run(id, project.id, assigneeId, title, budgetCents, plannedDate);
    res.status(201).json(taskDto(getTask(id)));
  });

  api.delete("/tasks/:id", (req, res) => {
    const task = getTask(req.params.id);
    requireDraft(ownProject(task.project_id, res.locals.user));
    db.prepare("DELETE FROM tasks WHERE id = ?").run(task.id);
    res.status(204).end();
  });

  api.post("/projects/:id/baseline/activate", (req, res) => {
    const project = ownProject(req.params.id, res.locals.user);
    requireDraft(project);
    const { total } = db
      .prepare("SELECT COALESCE(SUM(budget_cents), 0) AS total FROM tasks WHERE project_id = ?")
      .get(project.id) as { total: number };
    if (total !== project.bac_cents) {
      const amount = (cents: number) => `${project.currency} ${(cents / 100).toFixed(2)}`;
      throw conflict(
        "BASELINE_MISMATCH",
        `Las tareas suman ${amount(total)} y el BAC es ${amount(project.bac_cents)}. Deben coincidir para activar la línea base.`,
      );
    }
    db.prepare("UPDATE projects SET baseline_activated_at = ? WHERE id = ?").run(now().toISOString(), project.id);
    res.json(projectDto(getProject(project.id, res.locals.user)));
  });

  // ---------- horas ----------

  api.post("/tasks/:id/time-logs", (req, res) => {
    const user = res.locals.user as User;
    requireRole(user, "collaborator");
    const task = getTask(req.params.id);
    const project = getProject(task.project_id, user);
    if (task.assignee_id !== user.id) throw forbidden("Solo puedes imputar en tareas asignadas a ti.");
    const body = (req.body ?? {}) as Body;
    const workDate = date(body, "workDate");
    const minutes = positiveInt(body, "minutes", 60_000);
    requireBaseline(project);
    if (task.status === "aceptada") throw conflict("TASK_ACCEPTED", "La tarea ya fue aceptada.");
    if (workDate > today()) throw invalid("La fecha de trabajo no puede ser futura.");

    const id = randomUUID();
    db.prepare(
      `INSERT INTO time_logs (id, task_id, author_id, work_date, minutes, hourly_rate_cents)
       VALUES (?, ?, ?, ?, ?, ?)`,
    ).run(id, task.id, user.id, workDate, minutes, getMember(project.id, user.id)!.rate);
    res.status(201).json(logDto(getLog(id)));
  });

  api.get("/projects/:id/time-logs", (req, res) => {
    const user = res.locals.user as User;
    const project = getProject(req.params.id, user);
    const rows = db
      .prepare(
        `${logSelect} WHERE t.project_id = ? AND (? = 'pm' OR l.author_id = ?)
         ORDER BY l.work_date DESC, l.rowid DESC`,
      )
      .all(project.id, user.role, user.id) as LogRow[];
    res.json(rows.map(logDto));
  });

  api.post("/time-logs/:id/decision", (req, res) => {
    const user = res.locals.user as User;
    requireRole(user, "pm");
    const log = getLog(req.params.id);
    ownProject(getTask(log.task_id).project_id, user);
    const decision = (req.body as Body | undefined)?.decision;
    if (decision !== "approve" && decision !== "reject") throw invalid("decision debe ser approve o reject.");
    if (log.status !== "pending") throw conflict("ALREADY_DECIDED", "La imputación ya fue resuelta.");
    db.prepare("UPDATE time_logs SET status = ?, decided_date = ? WHERE id = ?").run(
      decision === "approve" ? "approved" : "rejected",
      today(),
      log.id,
    );
    res.json(logDto(getLog(log.id)));
  });

  // ---------- aceptación ----------

  api.post("/tasks/:id/submit", (req, res) => {
    const user = res.locals.user as User;
    requireRole(user, "collaborator");
    const task = getTask(req.params.id);
    const project = getProject(task.project_id, user);
    if (task.assignee_id !== user.id) throw forbidden("Solo puedes enviar tareas asignadas a ti.");
    requireBaseline(project);
    if (task.status !== "pendiente") throw conflict("INVALID_STATE", `La tarea está ${task.status}.`);
    db.prepare("UPDATE tasks SET status = 'en revisión' WHERE id = ?").run(task.id);
    res.json(taskDto(getTask(task.id)));
  });

  api.post("/tasks/:id/accept", (req, res) => {
    const user = res.locals.user as User;
    requireRole(user, "pm");
    const task = getTask(req.params.id);
    ownProject(task.project_id, user);
    // Repetir la aceptación conserva el registro original.
    if (task.status === "aceptada") return void res.json(taskDto(task));
    if (task.status !== "en revisión") {
      throw conflict("INVALID_STATE", "El colaborador todavía no envía la tarea a revisión.");
    }
    db.prepare("UPDATE tasks SET status = 'aceptada', accepted_date = ? WHERE id = ?").run(today(), task.id);
    res.json(taskDto(getTask(task.id)));
  });

  // ---------- indicadores ----------

  const evmRequest = (req: Request, user: User) => {
    const project = ownProject(String(req.params.id), user);
    const cutoff = req.query.cutoff;
    if (!isDate(cutoff)) throw invalid("Indica cutoff=AAAA-MM-DD.");
    requireBaseline(project);
    return { project, cutoff, input: evmInput(project) };
  };

  api.get("/projects/:id/evm", (req, res) => {
    const { input, cutoff } = evmRequest(req, res.locals.user);
    res.json(computeCut(input, cutoff));
  });

  /** Curva S: un corte por cada fecha en la que cambia PV, EV o AC. */
  api.get("/projects/:id/evm/series", (req, res) => {
    const { project, input, cutoff } = evmRequest(req, res.locals.user);
    const dates = new Set([project.start_date, cutoff]);
    for (const task of input.tasks) {
      dates.add(task.plannedDate);
      if (task.acceptedDate) dates.add(task.acceptedDate);
    }
    for (const log of input.timeLogs) {
      if (log.approvedDate) dates.add(log.approvedDate > log.workDate ? log.approvedDate : log.workDate);
    }
    res.json(
      [...dates]
        .filter((day) => day <= cutoff)
        .sort()
        .map((day) => computeCut(input, day)),
    );
  });

  api.use(() => {
    throw notFound("Ruta no encontrada.");
  });

  app.use("/api", api);
  app.use(express.static(fileURLToPath(new URL("../../dist/web", import.meta.url))));

  const onError: ErrorRequestHandler = (error, _req, res, _next) => {
    if (error instanceof ApiError) {
      res.status(error.status).json({ code: error.code, message: error.message });
    } else if (error?.type === "entity.parse.failed" || error?.type === "entity.too.large") {
      res.status(400).json({ code: "INVALID_INPUT", message: "El cuerpo debe ser JSON válido y pequeño." });
    } else {
      console.error(error);
      res.status(500).json({ code: "INTERNAL", message: "Ocurrió un error inesperado." });
    }
  };
  app.use(onError);
  return app;
}
