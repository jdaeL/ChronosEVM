/**
 * Motor de valor ganado. Funciones puras sin acceso a la base de datos.
 *
 * Los importes entran en centavos enteros. El cálculo usa fracciones de BigInt,
 * así que no hay redondeos intermedios: solo se redondea al formatear la salida.
 */

export interface EvmTask {
  budgetCents: number;
  plannedDate: string;
  acceptedDate: string | null;
}

export interface EvmTimeLog {
  workDate: string;
  minutes: number;
  hourlyRateCents: number;
  status: "pending" | "approved" | "rejected";
  approvedDate: string | null;
}

export interface EvmInput {
  currency: string;
  bacCents: number;
  tasks: EvmTask[];
  timeLogs: EvmTimeLog[];
}

export interface EvmCut {
  cutoff: string;
  currency: string;
  bac: string;
  pv: string;
  ev: string;
  ac: string;
  cv: string;
  sv: string;
  cpi: string | null;
  spi: string | null;
  eac: string | null;
}

/** Redondea num/den a entero, con la mitad alejándose de cero. den > 0. */
function divRound(num: bigint, den: bigint): bigint {
  const abs = num < 0n ? -num : num;
  const rounded = (2n * abs + den) / (2n * den);
  return num < 0n ? -rounded : rounded;
}

/** Formatea un número expresado en centésimas como cadena con dos decimales. */
function fromHundredths(value: bigint): string {
  const sign = value < 0n ? "-" : "";
  const abs = value < 0n ? -value : value;
  return `${sign}${abs / 100n}.${String(abs % 100n).padStart(2, "0")}`;
}

/** Importe de num/den centavos, expresado en unidades de la moneda. */
const money = (num: bigint, den = 1n) => fromHundredths(divRound(num, den));
/** Cociente num/den con dos decimales. */
const ratio = (num: bigint, den: bigint) => fromHundredths(divRound(num * 100n, den));

export function computeCut(input: EvmInput, cutoff: string): EvmCut {
  const bac = BigInt(input.bacCents);
  let pv = 0n;
  let ev = 0n;
  for (const task of input.tasks) {
    if (task.plannedDate <= cutoff) pv += BigInt(task.budgetCents);
    if (task.acceptedDate !== null && task.acceptedDate <= cutoff) ev += BigInt(task.budgetCents);
  }

  // AC en "centavos × 60": cada imputación cuesta minutos × tarifa / 60.
  let ac60 = 0n;
  for (const log of input.timeLogs) {
    const counts =
      log.status === "approved" &&
      log.approvedDate !== null &&
      log.approvedDate <= cutoff &&
      log.workDate <= cutoff;
    if (counts) ac60 += BigInt(log.minutes) * BigInt(log.hourlyRateCents);
  }

  const hasCpi = ac60 > 0n;
  return {
    cutoff,
    currency: input.currency,
    bac: money(bac),
    pv: money(pv),
    ev: money(ev),
    ac: money(ac60, 60n),
    cv: money(ev * 60n - ac60, 60n),
    sv: money(ev - pv),
    cpi: hasCpi ? ratio(ev * 60n, ac60) : null,
    spi: pv > 0n ? ratio(ev, pv) : null,
    // EAC = BAC / CPI = BAC × AC / EV
    eac: hasCpi && ev > 0n ? money(bac * ac60, ev * 60n) : null,
  };
}
