/** Utilidades de interfaz. El texto del usuario siempre se inserta como nodo de texto. */

type Child = Node | string | null | undefined | false;
type Attrs = Record<string, string | number | boolean | EventListener>;

export function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attrs: Attrs = {},
  ...children: Child[]
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(attrs)) {
    if (typeof value === "function") node.addEventListener(name, value);
    else if (value === true) node.setAttribute(name, "");
    else if (value !== false) node.setAttribute(name, String(value));
  }
  node.append(...children.filter((c): c is Node | string => Boolean(c)));
  return node;
}

export function table(headers: string[], rows: (Node | string)[][], empty: string, numeric: number[] = []) {
  if (!rows.length) return h("p", { class: "muted" }, empty);
  const cls = (i: number): Attrs => (numeric.includes(i) ? { class: "num" } : {});
  return h(
    "div",
    { class: "table-wrap" },
    h(
      "table",
      {},
      h("thead", {}, h("tr", {}, ...headers.map((text, i) => h("th", cls(i), text)))),
      h("tbody", {}, ...rows.map((row) => h("tr", {}, ...row.map((cell, i) => h("td", cls(i), cell))))),
    ),
  );
}

export const field = (label: string, control: HTMLElement) => h("label", {}, label, control);

export function notify(message: string, isError = false) {
  const box = document.getElementById("notice")!;
  box.textContent = message;
  box.className = isError ? "error" : "";
  box.hidden = false;
  clearTimeout(Number(box.dataset.timer));
  box.dataset.timer = String(setTimeout(() => (box.hidden = true), 6000));
}

/** Importe con separador de miles a partir de un valor en unidades ("4000.00"). */
export const money = (currency: string, value: string | number) =>
  `${currency} ${Number(value).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const moneyCents = (currency: string, cents: number) => money(currency, cents / 100);

export const toCents = (value: string) => Math.round(Number(value) * 100);

export const hours = (minutes: number) =>
  `${Math.floor(minutes / 60)} h${minutes % 60 ? ` ${minutes % 60} min` : ""}`;

export const limaToday = () =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Lima",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
