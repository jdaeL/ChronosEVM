export interface Session {
  userId: string;
  role: "pm" | "collaborator";
  name: string;
}
export interface Project {
  id: string;
  name: string;
  currency: string;
  bacCents: number;
  startDate: string;
  endDate: string;
  baselineActive: boolean;
}
export interface Member {
  userId: string;
  name: string;
  hourlyRateCents: number;
}
export interface Task {
  id: string;
  title: string;
  assigneeName: string;
  budgetCents: number;
  plannedDate: string;
  status: "pendiente" | "en revisión" | "aceptada";
  acceptedDate: string | null;
}
export interface TimeLog {
  id: string;
  taskTitle: string;
  authorName: string;
  workDate: string;
  minutes: number;
  hourlyRateCents: number;
  status: "pending" | "approved" | "rejected";
  approvedDate: string | null;
}
export interface Cut {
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

export class RequestError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

export async function api<T>(method: string, path: string, body?: unknown): Promise<T> {
  const response = await fetch(`/api${path}`, {
    method,
    headers: body === undefined ? {} : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  }).catch(() => {
    throw new RequestError(0, "No se pudo conectar con el servidor. Comprueba que siga en ejecución.");
  });
  if (response.status === 204) return undefined as T;
  const data = await response.json();
  if (!response.ok) throw new RequestError(response.status, data.message);
  return data as T;
}
