// Baut das fertige Server-Paket nach paket/. Der Server muss nichts bauen und nichts installieren.
import { execSync } from "node:child_process";
import { cpSync, readFileSync, rmSync, writeFileSync } from "node:fs";

rmSync("paket", { recursive: true, force: true });
execSync("npx next build", { stdio: "inherit", env: { ...process.env, STANDALONE: "1" } });
cpSync(".next/standalone", "paket", { recursive: true });
cpSync(".next/static", "paket/.next/static", { recursive: true });
cpSync("public", "paket/public", { recursive: true });
for (const f of [".env", ".env.local", ".env.production", "_entwurf-alt", "test"]) rmSync(`paket/${f}`, { recursive: true, force: true });
const p = JSON.parse(readFileSync("paket/package.json", "utf8"));
p.scripts = { start: "HOSTNAME=0.0.0.0 node server.js" };
writeFileSync("paket/package.json", JSON.stringify(p, null, 2));
