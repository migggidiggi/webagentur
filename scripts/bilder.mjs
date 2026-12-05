// Vor dem Bauen: jedes Foto in vier Breiten als WebP. Nach dem Bauen ("fertig"): Originale aus dem Paket nehmen.
import { mkdirSync, readdirSync, rmSync } from "node:fs";
import sharp from "sharp";

if (process.argv[2] === "fertig") rmSync("out/fotos", { recursive: true, force: true });
else for (const w of [384, 640, 1200, 2000]) {
  mkdirSync(`public/f/${w}`, { recursive: true });
  for (const f of readdirSync("public/fotos")) await sharp(`public/fotos/${f}`).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 74 }).toFile(`public/f/${w}/${f.replace(/\.jpg$/, ".webp")}`);
}
