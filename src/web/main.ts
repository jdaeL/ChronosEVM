import { api, type Cut, type Member, type Project, RequestError, type Session, type Task, type TimeLog } from "./api.js";
import { sCurve } from "./chart.js";
import { confirmAction, field, h, hours, limaToday, money, moneyCents, notify, table, toCents } from "./ui.js";

const app = document.getElementById("app")!;
const header = document.getElementById("header")!;

const tabs = { indicators: "Indicadores", tasks: "Tareas", hours: "Horas", team: "Equipo", create: "Nuevo proyecto" };
type Tab = keyof typeof tabs;

let session: Session | null = null;
let projectId = sessionStorage.getItem("projectId") ?? "";
let tab = (sessionStorage.getItem("tab") ?? "indicators") as Tab;
let cutoff = limaToday();

const statusLabel = { pending: "pendiente", approved: "aprobada", rejected: "rechazada" };
const panel = (...children: (Node | string | false)[]) => h("section", { class: "panel" }, ...children);

/** Ejecuta una acción, muestra el resultado y vuelve a pintar solo si salió bien. */
async function run(action: () => Promise<unknown>, done?: string) {
  try {
    await action();
    await render();
    if (done) notify(done);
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

interface Confirm {
  title: string;
  detail: string;
}

/** Botón de acción. Con `confirm`, pide confirmación porque el cambio no se puede deshacer. */
function actionButton(
  label: string,
  action: () => Promise<unknown>,
  done: string,
  options: { secondary?: boolean; confirm?: Confirm; name?: string } = {},
) {
  const click = async () => {
    const { confirm } = options;
    if (confirm && !(await confirmAction(confirm.title, confirm.detail, label))) return;
    await run(action, done);
  };
  return h(
    "button",
    {
      type: "button",
      class: options.secondary ? "secondary" : "",
      ...(options.name ? { "aria-label": `${label}: ${options.name}` } : {}),
      click: () => void click(),
    },
    label,
  );
}

const input = (name: string, attrs: Record<string, string | number | boolean> = {}) =>
  h("input", { name, required: true, ...attrs });

const moneyInput = (name: string) => input(name, { type: "number", min: "0.01", step: "0.01" });

// ---------- sesión y navegación ----------

function loginView() {
  return panel(
    h("h2", {}, "Iniciar sesión"),
    form(
      async (v) => {
        session = await api<Session>("POST", "/session", { username: v.username, password: v.password });
        tab = "indicators";
      },
      "Sesión iniciada.",
      field("Usuario", input("username", { autocomplete: "username" })),
      field("Contraseña", input("password", { type: "password", autocomplete: "current-password" })),
      h("button", {}, "Entrar"),
    ),
    h(
      "p",
      { class: "muted" },
      "Cuentas de demostración: pm y colaborador. Para tener las dos abiertas a la vez, usa una ventana privada o un segundo navegador.",
    ),
  );
}

function renderHeader(projects: Project[], pendingHours: number) {
  const bar = h("div", { class: "bar" }, h("h1", {}, "ChronosEVM"));
  header.replaceChildren(bar);
  if (!session) return;

  if (projects.length) {
    const select = h(
      "select",
      {},
      ...projects.map((p) => h("option", { value: p.id, selected: p.id === projectId }, p.name)),
    );
    select.addEventListener("change", () => {
      projectId = select.value;
      cutoff = limaToday();
      void run(async () => {});
    });
    bar.append(h("label", {}, "Proyecto", select));
  }
  bar.append(
    h("span", { class: "spacer" }),
    h("span", { class: "who" }, `${session.name} (${session.role === "pm" ? "PM" : "Colaborador"})`),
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
  );

  if (session.role !== "pm" || !projects.length) return;
  header.append(
    h(
      "nav",
      { class: "tabs", "aria-label": "Secciones" },
      ...(Object.keys(tabs) as Tab[]).map((key) =>
        h(
          "button",
          {
            type: "button",
            ...(key === tab ? { "aria-current": "page" } : {}),
            click: () =>
              void run(async () => {
                tab = key;
              }).then(() => header.querySelector<HTMLButtonElement>('[aria-current="page"]')?.focus()),
          },
          key === "hours" && pendingHours ? `${tabs[key]} (${pendingHours})` : tabs[key],
        ),
      ),
    ),
  );
}

function heading(project: Project, ...extra: Node[]) {
  return h(
    "div",
    { class: "heading" },
    h(
      "div",
      {},
      h("h2", {}, project.name),
      h(
        "p",
        { class: "muted" },
        `Presupuesto ${moneyCents(project.currency, project.bacCents)}, del ${project.startDate} al ${project.endDate}. `,
        project.baselineActive ? "Línea base activa." : "Borrador sin línea base.",
      ),
    ),
    ...extra,
  );
}

// ---------- indicadores ----------

/** Escala de 0.50 a 1.50 centrada en 1.00, que es el desempeño según lo planificado. */
function meter(title: string, formula: string, value: string | null, texts: { ok: string; low: string; read: (v: number) => string; none: string }) {
  const track = h("div", { class: "track", "aria-hidden": "true" }, h("span", { class: "one" }));
  let verdict = h("p", { class: "muted" }, "Sin datos suficientes");
  if (value !== null) {
    const ratio = Number(value);
    const ok = ratio >= 1;
    const position = Math.min(Math.max(ratio - 0.5, 0), 1) * 100;
    const fill = h("span", { class: `fill ${ok ? "good" : "bad"}` });
    fill.style.left = `${Math.min(position, 50)}%`;
    fill.style.width = `${Math.abs(position - 50)}%`;
    track.prepend(fill);
    verdict = h("p", { class: `state ${ok ? "good" : "bad"}` }, ok ? texts.ok : texts.low);
  }
  return h(
    "div",
    { class: "meter" },
    h("h3", {}, title),
    h("p", { class: "muted" }, formula),
    h("p", { class: "value" }, value ?? "N/D"),
    verdict,
    h("p", {}, value === null ? texts.none : texts.read(Number(value))),
    track,
    h("div", { class: "scale", "aria-hidden": "true" }, h("span", {}, "0.50"), h("span", {}, "1.00"), h("span", {}, "1.50")),
  );
}

function ledger(cut: Cut) {
  const amount = (v: string | null) => (v === null ? "N/D" : money(cut.currency, v));
  /** Verde desde cero, rojo si es negativa. Sin índice no hay desempeño que calificar. */
  const variance = (v: string, index: string | null) =>
    index === null ? amount(v) : h("span", { class: `state ${Number(v) >= 0 ? "good" : "bad"}` }, amount(v));
  const rows = [
    ["PV, valor planificado", "Presupuesto con fecha hasta el corte", amount(cut.pv)],
    ["EV, valor ganado", "Presupuesto de tareas aceptadas", amount(cut.ev)],
    ["AC, costo real", "Horas aprobadas por su tarifa", amount(cut.ac)],
    ["CV, variación de costo", "EV − AC", variance(cut.cv, cut.cpi)],
    ["SV, variación de cronograma", "EV − PV", variance(cut.sv, cut.spi)],
    ["BAC, presupuesto base", "Total de la línea base", amount(cut.bac)],
    ["EAC, estimación al finalizar", "BAC / CPI", amount(cut.eac)],
  ];
  return table(
    "Valores del corte",
    ["Indicador", "Cómo se calcula", "Valor"],
    rows,
    "",
    [2],
  );
}

/** PV acumulado de toda la línea base, por fecha planificada. */
function planOf(tasks: Task[]) {
  let pv = 0;
  return [...tasks]
    .sort((a, b) => a.plannedDate.localeCompare(b.plannedDate))
    .map((t) => ({ date: t.plannedDate, pv: (pv += t.budgetCents / 100) }));
}

async function indicatorsView(project: Project, members: Member[], tasks: Task[]) {
  if (!project.baselineActive) {
    const assigned = tasks.reduce((sum, t) => sum + t.budgetCents, 0);
    return [
      heading(project),
      panel(
        h("h3", {}, "Para ver los indicadores, activa la línea base"),
        h(
          "ol",
          { class: "steps" },
          h("li", {}, `Asigna una tarifa al colaborador en Equipo (${members.length ? "hecho" : "pendiente"}).`),
          h(
            "li",
            {},
            `Crea en Tareas presupuestos que sumen el total (${moneyCents(project.currency, assigned)} de ${moneyCents(project.currency, project.bacCents)}).`,
          ),
          h("li", {}, "Activa la línea base en Tareas."),
        ),
      ),
    ];
  }

  const results = h("div", {});
  const load = async () => {
    const [cut, seriesCuts] = await Promise.all([
      api<Cut>("GET", `/projects/${project.id}/evm?cutoff=${cutoff}`),
      api<Cut[]>("GET", `/projects/${project.id}/evm/series?cutoff=${cutoff}`),
    ]);
    results.replaceChildren(
      h(
        "div",
        { class: "meters" },
        meter("Costo (CPI)", "EV / AC", cut.cpi, {
          ok: "Dentro del presupuesto",
          low: "Sobrecosto",
          read: (v) => `Por cada ${cut.currency} 1.00 gastado se obtiene ${cut.currency} ${v.toFixed(2)} de valor.`,
          none: "Todavía no hay horas aprobadas a esta fecha.",
        }),
        meter("Cronograma (SPI)", "EV / PV", cut.spi, {
          ok: "A tiempo",
          low: "Atraso",
          read: (v) => `Se ha ganado el ${Math.round(v * 100)} % del valor planificado a esta fecha.`,
          none: "No hay trabajo planificado a esta fecha.",
        }),
      ),
      panel(h("h3", {}, "Valores del corte"), ledger(cut)),
      panel(h("h3", {}, "Curva S"), sCurve(seriesCuts, planOf(tasks), project.endDate)),
    );
  };

  const dateInput = h("input", { type: "date", value: cutoff, required: true });
  dateInput.addEventListener("change", () => {
    if (!dateInput.value) return;
    cutoff = dateInput.value;
    load().catch((error: Error) => notify(error.message, true));
  });
  await load();
  return [heading(project, field("Fecha de corte", dateInput)), results];
}

// ---------- tareas, horas y equipo ----------

function tasksView(project: Project, members: Member[], tasks: Task[]) {
  const total = tasks.reduce((sum, t) => sum + t.budgetCents, 0);
  const actions = (t: Task): Node | string => {
    if (!project.baselineActive) {
      return actionButton("Quitar", () => api("DELETE", `/tasks/${t.id}`), "Tarea eliminada.", {
        secondary: true,
        name: t.title,
      });
    }
    if (t.status === "en revisión") {
      return actionButton("Aceptar tarea", () => api("POST", `/tasks/${t.id}/accept`), "Tarea aceptada.", {
        name: t.title,
        confirm: {
          title: `Aceptar «${t.title}»`,
          detail: `Se sumará ${moneyCents(project.currency, t.budgetCents)} al valor ganado con fecha de hoy. No se puede deshacer.`,
        },
      });
    }
    return t.acceptedDate ? `Aceptada el ${t.acceptedDate}` : "";
  };

  const progress = h("span", {});
  progress.style.width = `${Math.min((total / project.bacCents) * 100, 100)}%`;

  return [
    heading(project),
    panel(
      h("h3", {}, "Tareas"),
      table(
        "Tareas del proyecto",
        ["Tarea", "Responsable", "Presupuesto", "Fecha planificada", "Estado", "Acción"],
        tasks.map((t) => [
          t.title,
          t.assigneeName,
          moneyCents(project.currency, t.budgetCents),
          t.plannedDate,
          t.status,
          actions(t),
        ]),
        "Todavía no hay tareas.",
        [2],
      ),
      !project.baselineActive &&
        (members.length > 0
          ? form(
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
            )
          : h("p", { class: "muted" }, "Primero asigna un colaborador en Equipo.")),
    ),
    !project.baselineActive &&
      panel(
        h("h3", {}, "Línea base"),
        h(
          "p",
          {},
          `Asignado ${moneyCents(project.currency, total)} de ${moneyCents(project.currency, project.bacCents)}.`,
        ),
        h("div", { class: "progress", "aria-hidden": "true" }, progress),
        actionButton(
          "Activar línea base",
          () => api("POST", `/projects/${project.id}/baseline/activate`),
          "Línea base activada.",
          {
            confirm: {
              title: "Activar línea base",
              detail: "El presupuesto y las fechas quedarán fijos. No podrás agregar ni quitar tareas.",
            },
          },
        ),
      ),
  ];
}

function hoursView(project: Project, logs: TimeLog[]) {
  const cost = (l: TimeLog) => money(project.currency, (l.minutes * l.hourlyRateCents) / 6000);
  const decide = (l: TimeLog, decision: "approve" | "reject", label: string, done: string) =>
    actionButton(label, () => api("POST", `/time-logs/${l.id}/decision`, { decision }), done, {
      secondary: decision === "reject",
      name: `${l.authorName}, ${l.workDate}`,
      confirm: {
        title: `${label} ${hours(l.minutes)} de ${l.authorName}`,
        detail: `${l.taskTitle}, ${cost(l)}. La decisión es definitiva.`,
      },
    });
  return [
    heading(project),
    panel(
      h("h3", {}, "Horas registradas"),
      table(
        "Horas registradas",
        ["Fecha de trabajo", "Colaborador", "Tarea", "Tiempo", "Costo", "Estado", "Acción"],
        logs.map((l) => [
          l.workDate,
          l.authorName,
          l.taskTitle,
          hours(l.minutes),
          cost(l),
          statusLabel[l.status] + (l.approvedDate ? ` el ${l.approvedDate}` : ""),
          l.status === "pending"
            ? h(
                "div",
                { class: "actions" },
                decide(l, "approve", "Aprobar", "Horas aprobadas."),
                decide(l, "reject", "Rechazar", "Horas rechazadas."),
              )
            : "",
        ]),
        "Todavía no hay horas registradas.",
        [3, 4],
      ),
    ),
  ];
}

async function teamView(project: Project, members: Member[]) {
  const users = await api<{ userId: string; name: string }[]>("GET", "/users");
  return [
    heading(project),
    panel(
      h("h3", {}, "Equipo y tarifas"),
      table(
        "Equipo y tarifas",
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
    ),
  ];
}

function createView() {
  return [
    panel(
      h("h3", {}, "Nuevo proyecto"),
      form(
        async (v) => {
          const project = await api<Project>("POST", "/projects", {
            name: v.name,
            currency: v.currency,
            bacCents: toCents(v.bac),
            startDate: v.startDate,
            endDate: v.endDate,
          });
          projectId = project.id;
          tab = "team";
        },
        "Proyecto creado en borrador.",
        field("Nombre", input("name", { maxlength: 120 })),
        field("Moneda", input("currency", { value: "USD", maxlength: 3, class: "short" })),
        field("Presupuesto (BAC)", moneyInput("bac")),
        field("Inicio", input("startDate", { type: "date" })),
        field("Fin", input("endDate", { type: "date" })),
        h("button", {}, "Crear proyecto"),
      ),
    ),
  ];
}

// ---------- colaborador ----------

function collaboratorView(project: Project, tasks: Task[], logs: TimeLog[]) {
  const open = tasks.filter((t) => t.status !== "aceptada");
  const logForm = form(
    async (v) => {
      const minutes = Number(v.hours || 0) * 60 + Number(v.minutes || 0);
      if (minutes <= 0) throw new Error("Indica el tiempo trabajado en horas, en minutos o en ambos.");
      await api("POST", `/tasks/${v.taskId}/time-logs`, { workDate: v.workDate, minutes });
    },
    "Horas registradas. Quedan pendientes de aprobación.",
    field("Tarea", h("select", { name: "taskId" }, ...open.map((t) => h("option", { value: t.id }, t.title)))),
    field("Fecha de trabajo", input("workDate", { type: "date", value: limaToday(), max: limaToday() })),
    field("Horas", h("input", { name: "hours", type: "number", min: 0, max: 1000, step: 1, placeholder: "0", class: "short" })),
    field("Minutos", h("input", { name: "minutes", type: "number", min: 0, max: 59, step: 1, placeholder: "0", class: "short" })),
    h("button", {}, "Registrar horas"),
  );

  return [
    heading(project),
    panel(
      h("h3", {}, "Registrar horas"),
      !project.baselineActive
        ? h("p", { class: "muted" }, "Podrás registrar horas cuando el PM active la línea base.")
        : open.length
          ? logForm
          : h("p", { class: "muted" }, "No tienes tareas abiertas."),
    ),
    panel(
      h("h3", {}, "Mis tareas"),
      table(
        "Mis tareas",
        ["Tarea", "Fecha planificada", "Estado", "Acción"],
        tasks.map((t) => [
          t.title,
          t.plannedDate,
          t.status,
          project.baselineActive && t.status === "pendiente"
            ? actionButton("Enviar a revisión", () => api("POST", `/tasks/${t.id}/submit`), "Tarea enviada al PM.", {
                secondary: true,
                name: t.title,
              })
            : "",
        ]),
        "No tienes tareas en este proyecto.",
      ),
    ),
    panel(
      h("h3", {}, "Mis horas"),
      table(
        "Mis horas",
        ["Fecha de trabajo", "Tarea", "Tiempo", "Estado"],
        logs.map((l) => [l.workDate, l.taskTitle, hours(l.minutes), statusLabel[l.status]]),
        "Todavía no registras horas.",
        [2],
      ),
    ),
  ];
}

// ---------- pintado ----------

async function render() {
  if (!session) {
    renderHeader([], 0);
    app.replaceChildren(h("div", { class: "login" }, loginView()));
    return;
  }
  const projects = await api<Project[]>("GET", "/projects");
  if (!projects.some((p) => p.id === projectId)) projectId = projects[0]?.id ?? "";

  let pending = 0;
  let view: (Node | false)[];
  if (!projects.length) {
    view =
      session.role === "pm"
        ? createView()
        : [panel(h("p", {}, "Todavía no tienes proyectos. Pide al PM que te asigne y pulsa Actualizar."))];
  } else {
    const [detail, tasks, logs] = await Promise.all([
      api<Project & { members: Member[] }>("GET", `/projects/${projectId}`),
      api<Task[]>("GET", `/projects/${projectId}/tasks`),
      api<TimeLog[]>("GET", `/projects/${projectId}/time-logs`),
    ]);
    if (session.role !== "pm") {
      view = collaboratorView(detail, tasks, logs);
    } else {
      pending = logs.filter((l) => l.status === "pending").length;
      const views: Record<Tab, () => (Node | false)[] | Promise<(Node | false)[]>> = {
        indicators: () => indicatorsView(detail, detail.members, tasks),
        tasks: () => tasksView(detail, detail.members, tasks),
        hours: () => hoursView(detail, logs),
        team: () => teamView(detail, detail.members),
        create: createView,
      };
      view = await (views[tab] ?? views.indicators)();
    }
  }

  sessionStorage.setItem("projectId", projectId);
  sessionStorage.setItem("tab", tab);
  renderHeader(projects, pending);
  const scroll = window.scrollY;
  app.replaceChildren(...view.filter((node): node is Node => node !== false));
  window.scrollTo(0, scroll);
}

try {
  session = await api<Session>("GET", "/session");
} catch {
  session = null;
}
await run(async () => {});
