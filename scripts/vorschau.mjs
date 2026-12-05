// Zeigt das fertige Paket (out/) auf diesem Computer. PHP läuft hier nicht: Formulare melden "nicht eingerichtet".
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, resolve, sep } from "node:path";

const root = resolve("out");
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8" };
createServer((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") return res.writeHead(503, { "content-type": "application/json" }).end('{"error":"unconfigured"}');
  let file = "";
  try { file = join(root, decodeURIComponent(new URL(req.url, "http://x").pathname)); } catch {}
  if (file !== root && !file.startsWith(root + sep)) file = "";
  if (file && existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  const found = file && existsSync(file) && !/\.(php|sh)$|[\\/]\./.test(file.slice(root.length));
  if (!found) file = join(root, "404.html");
  res.writeHead(found ? 200 : 404, { "content-type": types[extname(file)] ?? (file.endsWith("opengraph-image") ? "image/png" : "application/octet-stream") });
  createReadStream(file).pipe(res);
}).listen(3100, "127.0.0.1", () => console.log("http://localhost:3100"));
