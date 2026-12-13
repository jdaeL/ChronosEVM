import { createApp } from "./app.js";
import { dbPath } from "./config.js";
import { openDb } from "./db.js";

const port = Number(process.env.PORT) || 3000;
const host = process.env.HOST || "127.0.0.1";

createApp(openDb(dbPath)).listen(port, host, (error?: Error) => {
  if (error) throw error;
  console.log(`ChronosEVM en http://localhost:${port}`);
});
