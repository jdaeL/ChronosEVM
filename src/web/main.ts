import { api, type Cut, type Member, type Project, RequestError, type Session, type Task, type TimeLog } from "./api.js";
import { sCurve } from "./chart.js";
import { field, h, hours, limaToday, money, moneyCents, notify, table, toCents } from "./ui.js";

const app = document.getElementById("app")!;
const header = document.getElementById("header")!;

let session: Session | null = null;
let projectId = sessionStorage.getItem("projectId") ?? "";
let cutoff = limaToday();

const statusLabel = { pending: "pendiente", approved: "aprobada", rejected: "rechazada" };
const badge = (text: string) => h("span", { class: "badge" }, text);

/** Ejecuta una acción, muestra el resultado y vuelve a pintar solo si salió bien. */
async function run(action: () => Promise<unknown>, done?: string) {
  try {
    await action();
    if (done) notify(done);
    await render();
  } catch (error) {
    if (error instanceof RequestError && error.status === 401 && session) {
      session = null;
      await render();
    }
    notify(error instanceof Error ? error.message : "No se pudo completar la operación.", true);
  }
}

/** Formulario que envía sus valores y conserva lo escrito si el servidor rechaza. */
function form(submit: (values: Record<string, string>) => Promise<unknown>, done: string, ...children: HTMLElement[]) {
  const node = h("form", {}, ...children);
  node.addEventListener("submit", (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(node)) as Record<string, string>;
    void run(() => submit(values), done);
  });
  return node;
}

const actionButton = (label: string, action: () => Promise<unknown>, done: string, secondary = false) =>
  h("button", { type: "button", class: secondary ? "secondary" : "", click: () => void run(action, done) }, label);

const input = (name: string, attrs: Record<string, string | number | boolean> = {}) =>
  h("input", { name, required: true, ...attrs });

const moneyInput = (name: string, attrs: Record<string, string | number> = {}) =>
  input(name, { type: "number", min: "0.01", step: "0.01", ...attrs });

// ---------- sesión ----------

function loginView() {
  const node = form(
    async (v) => {
      session = await api<Session>("POST", "/session", { username: v.username, password: v.password });
    },
    "Sesión iniciada.",
    field("Usuario", input("username", { autocomplete: "username" })),
    field("Contraseña", input("password", { type: "password", autocomplete: "current-password" })),
    h("button", {}, "Entrar"),
  );
  return h(
    "section",
    { class: "login" },
    h("h2", {}, "Iniciar sesión"),
    node,
    h(
      "p",
      { class: "muted" },
      "Cuentas de demostración: pm y colaborador. Para tener las dos abiertas a la vez, usa una ventana privada o un segundo navegador.",
    ),
  );
}

function renderHeader() {
  header.replaceChildren(
    h("h1", {}, "ChronosEVM"),
    session
      ? h(
          "div",
          { class: "who" },
          `${session.name} · ${session.role === "pm" ? "PM" : "Colaborador"}`,
          h("button", { type: "button", class: "secondary", click: () => void run(async () => {}) }, "Actualizar"),
          h(
            "button",
            {
              type: "button",
              class: "secondary",
              click: () =>
                void run(async () => {
                  await api("DELETE", "/session");
                  session = null;
                }),
            },
            "Salir",
          ),
        )
      : "",
  );
}

// ---------- proyectos ----------

function projectPicker(projects: Project[]) {
  const select = h(
    "select",
    { "aria-label": "Proyecto" },
    ...projects.map((p) => h("option", { value: p.id, selected: p.id === projectId }, p.name)),
  );
  select.addEventListener("change", () => {
    projectId = select.value;
    cutoff = limaToday();
    void run(async () => {});
  });
  return select;
}

function newProjectForm() {
  return form(
    async (v) => {
      const project = await api<Project>("POST", "/projects", {
        name: v.name,
        currency: v.currency,
        bacCents: toCents(v.bac),
        startDate: v.startDate,
        endDate: v.endDate,
      });
      projectId = project.id;
    },
    "Proyecto creado en borrador.",
    field("Nombre", input("name", { maxlength: 120 })),
    field("Moneda", input("currency", { value: "USD", maxlength: 3, class: "short" })),
    field("Presupuesto (BAC)", moneyInput("bac")),
    field("Inicio", input("startDate", { type: "date" })),
    field("Fin", input("endDate", { type: "date" })),
    h("button", {}, "Crear proyecto"),
  );
}

function projectSummary(project: Project) {
  return h(
    "p",
    { class: "muted" },
    `BAC ${moneyCents(project.currency, project.bacCents)} · ${project.startDate} a ${project.endDate} · `,
    badge(project.baselineActive ? "Línea base activa" : "Borrador"),
  );
}

// ---------- vista del PM ----------

async function teamSection(project: Project, members: Member[]) {
  const users = await api<{ userId: string; name: string }[]>("GET", "/users");
  return h(
    "section",
    {},
    h("h2", {}, "1. Equipo y tarifas"),
    table(
      ["Colaborador", "Tarifa por hora"],
      members.map((m) => [m.name, moneyCents(project.currency, m.hourlyRateCents)]),
      "Asigna al menos un colaborador para poder crear tareas.",
      [1],
    ),
    form(
      (v) => api("PUT", `/projects/${project.id}/members/${v.userId}`, { hourlyRateCents: toCents(v.rate) }),
      "Tarifa guardada. Las horas ya registradas conservan la anterior.",
      field("Colaborador", h("select", { name: "userId" }, ...users.map((u) => h("option", { value: u.userId }, u.name)))),
      field("Tarifa por hora", moneyInput("rate")),
      h("button", {}, "Guardar tarifa"),
    ),
  );
}

function pmTaskSection(project: Project, members: Member[], tasks: Task[]) {
  const total = tasks.reduce((sum, t) => sum + t.budgetCents, 0);
  const actions = (t: Task): Node | string => {
    if (!project.baselineActive) {
      return actionButton("Quitar", () => api("DELETE", `/tasks/${t.id}`), "Tarea eliminada.", true);
    }
    if (t.status === "en revisión") {
      return actionButton("Aceptar tarea", () => api("POST", `/tasks/${t.id}/accept`), "Tarea aceptada.");
    }
    return t.acceptedDate ? `Aceptada el ${t.acceptedDate}` : "";
  };

  return h(
    "section",
    {},
    h("h2", {}, "2. Tareas y línea base"),
    table(
      ["Tarea", "Responsable", "Presupuesto", "Fecha planificada", "Estado", ""],
      tasks.map((t) => [
        t.title,
        t.assigneeName,
        moneyCents(project.currency, t.budgetCents),
        t.plannedDate,
        badge(t.status),
        actions(t),
      ]),
      "Todavía no hay tareas.",
      [2],
    ),
    !project.baselineActive &&
      members.length > 0 &&
      form(
        (v) =>
          api("POST", `/projects/${project.id}/tasks`, {
            title: v.title,
            assigneeId: v.assigneeId,
            budgetCents: toCents(v.budget),
            plannedDate: v.plannedDate,
          }),
        "Tarea agregada.",
        field("Título", input("title", { maxlength: 120 })),
        field(
          "Responsable",
          h("select", { name: "assigneeId" }, ...members.map((m) => h("option", { value: m.userId }, m.name))),
        ),
        field("Presupuesto", moneyInput("budget")),
        field("Fecha planificada", input("plannedDate", { type: "date", min: project.startDate, max: project.endDate })),
        h("button", {}, "Agregar tarea"),
      ),
    !project.baselineActive &&
      h(
        "div",
        { class: "row" },
        actionButton(
          "Activar línea base",
          () => api("POST", `/projects/${project.id}/baseline/activate`),
          "Línea base activada.",
        ),
        h(
          "span",
          { class: "muted" },
          `Asignado ${moneyCents(project.currency, total)} de ${moneyCents(project.currency, project.bacCents)}`,
        ),
      ),
  );
}

function pmHoursSection(project: Project, logs: TimeLog[]) {
  const decide = (id: string, decision: "approve" | "reject") => () =>
    api("POST", `/time-logs/${id}/decision`, { decision });
  return h(
    "section",
    {},
    h("h2", {}, `3. Horas por revisar (pendientes: ${logs.filter((l) => l.status === "pending").length})`),
    table(
      ["Fecha de trabajo", "Colaborador", "Tarea", "Tiempo", "Costo", "Estado", ""],
      logs.map((l) => [
        l.workDate,
        l.authorName,
        l.taskTitle,
        hours(l.minutes),
        money(project.currency, (l.minutes * l.hourlyRateCents) / 6000),
        badge(statusLabel[l.status] + (l.approvedDate ? ` · ${l.approvedDate}` : "")),
        l.status === "pending"
          ? h(
              "div",
              { class: "row" },
              actionButton("Aprobar", decide(l.id, "approve"), "Horas aprobadas."),
              actionButton("Rechazar", decide(l.id, "reject"), "Horas rechazadas.", true),
            )
          : "",
      ]),
      "No hay horas registradas.",
      [3, 4],
    ),
  );
}

function tile(title: string, value: string, hint: string, state?: { ok: boolean; text: string }) {
  return h(
    "div",
    { class: "tile" },
    h("small", {}, title),
    h("b", {}, value),
    state ? h("small", { class: state.ok ? "good" : "bad" }, `${state.ok ? "✓" : "⚠"} ${state.text}`) : "",
    h("small", {}, hint),
  );
}

async function evmSection(project: Project) {
  const results = h("div", {});
  const load = async () => {
    const [cut, seriesCuts] = await Promise.all([
      api<Cut>("GET", `/projects/${project.id}/evm?cutoff=${cutoff}`),
      api<Cut[]>("GET", `/projects/${project.id}/evm/series?cutoff=${cutoff}`),
    ]);
    const amount = (v: string | null) => (v === null ? "N/D" : money(cut.currency, v));
    const index = (value: string | null, good: string, bad: string) =>
      value === null ? undefined : { ok: Number(value) >= 1, text: Number(value) >= 1 ? good : bad };
    results.replaceChildren(
      h(
        "div",
        { class: "tiles" },
        tile("PV", amount(cut.pv), "Valor planificado"),
        tile("EV", amount(cut.ev), "Valor ganado"),
        tile("AC", amount(cut.ac), "Costo real aprobado"),
        tile("BAC", amount(cut.bac), "Presupuesto base"),
        tile("CV = EV − AC", amount(cut.cv), "Variación de costo"),
        tile("SV = EV − PV", amount(cut.sv), "Variación de cronograma"),
        tile("CPI = EV / AC", cut.cpi ?? "N/D", "Desempeño de costo", index(cut.cpi, "En presupuesto", "Sobrecosto")),
        tile("SPI = EV / PV", cut.spi ?? "N/D", "Desempeño de cronograma", index(cut.spi, "En plazo", "Atraso")),
        tile("EAC = BAC / CPI", amount(cut.eac), "Estimación al finalizar"),
      ),
      h("h2", {}, "Curva S"),
      sCurve(seriesCuts),
    );
  };

  const dateInput = h("input", { type: "date", value: cutoff, required: true });
  dateInput.addEventListener("change", () => {
    if (!dateInput.value) return;
    cutoff = dateInput.value;
    load().catch((error: Error) => notify(error.message, true));
  });
  if (project.baselineActive) await load();
  return h(
    "section",
    {},
    h("h2", {}, "4. Valor ganado"),
    project.baselineActive
      ? h("div", {}, field("Fecha de corte", dateInput), results)
      : h("p", { class: "muted" }, "Activa la línea base para consultar los indicadores."),
  );
}

async function pmView(projects: Project[]) {
  const newProject = h("section", {}, h("h2", {}, "Nuevo proyecto"), newProjectForm());
  if (!projects.length) return [newProject];
  const [detail, tasks, logs] = await Promise.all([
    api<Project & { members: Member[] }>("GET", `/projects/${projectId}`),
    api<Task[]>("GET", `/projects/${projectId}/tasks`),
    api<TimeLog[]>("GET", `/projects/${projectId}/time-logs`),
  ]);
  return [
    h("section", {}, h("h2", {}, "Proyecto"), projectPicker(projects), projectSummary(detail)),
    await teamSection(detail, detail.members),
    pmTaskSection(detail, detail.members, tasks),
    pmHoursSection(detail, logs),
    await evmSection(detail),
    newProject,
  ];
}

// ---------- vista del colaborador ----------

async function collaboratorView(projects: Project[]) {
  if (!projects.length) {
    return [h("section", {}, h("p", {}, "Todavía no tienes proyectos. Pide al PM que te asigne y pulsa Actualizar."))];
  }
  const project = projects.find((p) => p.id === projectId)!;
  const [tasks, logs] = await Promise.all([
    api<Task[]>("GET", `/projects/${projectId}/tasks`),
    api<TimeLog[]>("GET", `/projects/${projectId}/time-logs`),
  ]);
  const open = tasks.filter((t) => t.status !== "aceptada");

  const logForm = form(
    (v) =>
      api("POST", `/tasks/${v.taskId}/time-logs`, {
        workDate: v.workDate,
        minutes: Number(v.hours || 0) * 60 + Number(v.minutes || 0),
      }),
    "Horas registradas. Quedan pendientes de aprobación.",
    field("Tarea", h("select", { name: "taskId" }, ...open.map((t) => h("option", { value: t.id }, t.title)))),
    field("Fecha de trabajo", input("workDate", { type: "date", value: limaToday(), max: limaToday() })),
    field("Horas", h("input", { name: "hours", type: "number", min: 0, step: 1, value: 1, class: "short" })),
    field("Minutos", h("input", { name: "minutes", type: "number", min: 0, max: 59, step: 1, value: 0, class: "short" })),
    h("button", {}, "Registrar horas"),
  );

  return [
    h("section", {}, h("h2", {}, "Proyecto"), projectPicker(projects), projectSummary(project)),
    h(
      "section",
      {},
      h("h2", {}, "Mis tareas"),
      table(
        ["Tarea", "Fecha planificada", "Estado", ""],
        tasks.map((t) => [
          t.title,
          t.plannedDate,
          badge(t.status),
          project.baselineActive && t.status === "pendiente"
            ? actionButton("Enviar a revisión", () => api("POST", `/tasks/${t.id}/submit`), "Tarea enviada al PM.")
            : "",
        ]),
        "No tienes tareas en este proyecto.",
      ),
    ),
    h(
      "section",
      {},
      h("h2", {}, "Registrar horas"),
      !project.baselineActive
        ? h("p", { class: "muted" }, "Podrás registrar horas cuando el PM active la línea base.")
        : open.length
          ? logForm
          : h("p", { class: "muted" }, "No tienes tareas abiertas."),
    ),
    h(
      "section",
      {},
      h("h2", {}, "Mis imputaciones"),
      table(
        ["Fecha de trabajo", "Tarea", "Tiempo", "Estado"],
        logs.map((l) => [l.workDate, l.taskTitle, hours(l.minutes), badge(statusLabel[l.status])]),
        "Todavía no registras horas.",
        [2],
      ),
    ),
  ];
}

async function render() {
  renderHeader();
  if (!session) {
    app.replaceChildren(loginView());
    return;
  }
  const projects = await api<Project[]>("GET", "/projects");
  if (!projects.some((p) => p.id === projectId)) projectId = projects[0]?.id ?? "";
  sessionStorage.setItem("projectId", projectId);
  const view = await (session.role === "pm" ? pmView(projects) : collaboratorView(projects));
  const scroll = window.scrollY;
  app.replaceChildren(...view);
  window.scrollTo(0, scroll);
}

try {
  session = await api<Session>("GET", "/session");
} catch {
  session = null;
}
await run(async () => {});
