/** Curva S: PV, EV y AC acumulados como escalones sobre un eje de tiempo real. */
import type { Cut } from "./api.js";
import { h, money, table } from "./ui.js";

const W = 900;
const H = 300;
const M = { top: 12, right: 16, bottom: 28, left: 64 };
const series = [
  { key: "pv", label: "PV (valor planificado)" },
  { key: "ac", label: "AC (costo real)" },
  { key: "ev", label: "EV (valor ganado)" },
] as const;

function s(tag: string, attrs: Record<string, string | number>, text?: string): SVGElement {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [name, value] of Object.entries(attrs)) node.setAttribute(name, String(value));
  if (text !== undefined) node.textContent = text;
  return node;
}

export function sCurve(cuts: Cut[]): HTMLElement {
  const currency = cuts[0].currency;
  const times = cuts.map((c) => Date.parse(c.cutoff));
  const span = Math.max(times[times.length - 1] - times[0], 1);
  const max = Math.max(...cuts.flatMap((c) => [Number(c.pv), Number(c.ev), Number(c.ac)]), 1) * 1.08;
  const x = (t: number) => M.left + ((t - times[0]) / span) * (W - M.left - M.right);
  const y = (v: number) => H - M.bottom - (v / max) * (H - M.top - M.bottom);

  const svg = s("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Curva S de PV, AC y EV" });
  for (let i = 0; i <= 4; i++) {
    const value = (max / 4) * i;
    svg.append(
      s("line", { class: "grid", x1: M.left, x2: W - M.right, y1: y(value), y2: y(value) }),
      s("text", { x: M.left - 8, y: y(value) + 4, "text-anchor": "end" }, Math.round(value).toLocaleString("en-US")),
    );
  }
  const ticks = new Set([0, Math.floor((cuts.length - 1) / 2), cuts.length - 1]);
  for (const i of ticks) {
    const anchor = i === 0 ? "start" : i === cuts.length - 1 ? "end" : "middle";
    svg.append(s("text", { x: x(times[i]), y: H - 8, "text-anchor": anchor }, cuts[i].cutoff));
  }
  for (const { key } of series) {
    const path = cuts
      .map((c, i) => (i ? `H${x(times[i])}V${y(Number(c[key]))}` : `M${x(times[0])},${y(Number(c[key]))}`))
      .join("");
    svg.append(s("path", { class: `series ${key}`, d: path }));
    const last = cuts[cuts.length - 1];
    svg.append(s("circle", { class: `dot ${key}`, cx: x(times[times.length - 1]), cy: y(Number(last[key])), r: 4 }));
  }

  const cursor = s("line", { class: "cursor", y1: M.top, y2: H - M.bottom, visibility: "hidden" });
  svg.append(cursor);
  const tooltip = h("div", { class: "tooltip", hidden: true });
  const chart = h("div", { class: "chart" });
  chart.append(svg, tooltip);

  svg.addEventListener("pointermove", (event) => {
    const box = svg.getBoundingClientRect();
    const px = (((event as PointerEvent).clientX - box.left) / box.width) * W;
    // Último corte a la izquierda del puntero: es el valor vigente en la línea escalonada.
    let index = 0;
    times.forEach((t, i) => {
      if (x(t) <= px) index = i;
    });
    const cut = cuts[index];
    cursor.setAttribute("x1", String(x(times[index])));
    cursor.setAttribute("x2", String(x(times[index])));
    cursor.setAttribute("visibility", "visible");
    tooltip.textContent = [cut.cutoff, ...series.map((it) => `${it.key.toUpperCase()}: ${money(currency, cut[it.key])}`)].join("\n");
    tooltip.hidden = false;
    const left = (x(times[index]) / W) * box.width;
    tooltip.style.left = `${left > box.width / 2 ? left - tooltip.offsetWidth - 10 : left + 10}px`;
  });
  svg.addEventListener("pointerleave", () => {
    cursor.setAttribute("visibility", "hidden");
    tooltip.hidden = true;
  });

  return h(
    "div",
    {},
    h("div", { class: "legend" }, ...series.map((it) => h("span", {}, h("i", { class: it.key }), it.label))),
    chart,
    h(
      "details",
      {},
      h("summary", {}, "Ver los datos en tabla"),
      table(
        ["Fecha", "PV", "AC", "EV"],
        cuts.map((c) => [c.cutoff, money(currency, c.pv), money(currency, c.ac), money(currency, c.ev)]),
        "",
        [1, 2, 3],
      ),
    ),
  );
}
