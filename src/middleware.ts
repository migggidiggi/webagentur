import { NextResponse, type NextRequest } from "next/server";
import { access, minPassword } from "@/lib/lock";

// Bilder und Build-Dateien bleiben offen, weil die Bildverkleinerung sie ohne Passwort lädt.
export const config = { matcher: ["/((?!_next/|fotos/|icon\.svg).*)"], runtime: "nodejs" };

export function middleware(req: NextRequest) {
  const result = access(process.env, req.headers.get("authorization"));
  if (result === "ok") return NextResponse.next();
  const headers = { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" };
  if (result === "off") return new NextResponse(`Gesperrt. In der Datei .env SITE_PASSWORD setzen (mindestens ${minPassword} Zeichen) und neu starten.`, { status: 503, headers });
  return new NextResponse("Anmeldung erforderlich.", { status: 401, headers: { ...headers, "www-authenticate": 'Basic realm="Studio", charset="UTF-8"' } });
}
