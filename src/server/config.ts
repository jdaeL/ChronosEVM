import { fileURLToPath } from "node:url";

export const dbPath =
  process.env.CHRONOS_DB || fileURLToPath(new URL("../../data/chronos.sqlite", import.meta.url));
