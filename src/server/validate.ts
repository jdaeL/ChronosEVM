import { isDate } from "./dates.js";
import { invalid } from "./errors.js";

export type Body = Record<string, unknown>;

/** Tope de importes (centavos) para que las sumas sigan siendo enteros exactos. */
const MAX_CENTS = 1_000_000_000_000;

export function text(body: Body, field: string, max = 120): string {
  const value = body[field];
  if (typeof value !== "string" || !value.trim()) throw invalid(`El campo ${field} es obligatorio.`);
  if (value.trim().length > max) throw invalid(`El campo ${field} admite hasta ${max} caracteres.`);
  return value.trim();
}

export function positiveInt(body: Body, field: string, max = MAX_CENTS): number {
  const value = body[field];
  if (typeof value !== "number" || !Number.isInteger(value) || value <= 0 || value > max) {
    throw invalid(`El campo ${field} debe ser un entero entre 1 y ${max}.`);
  }
  return value;
}

export function date(body: Body, field: string): string {
  const value = body[field];
  if (!isDate(value)) throw invalid(`El campo ${field} debe ser una fecha AAAA-MM-DD.`);
  return value;
}
