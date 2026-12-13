import { cpSync, mkdirSync } from "node:fs";

mkdirSync("dist/web", { recursive: true });
for (const file of ["index.html", "styles.css", "favicon.svg"]) {
  cpSync(`src/web/${file}`, `dist/web/${file}`);
}
