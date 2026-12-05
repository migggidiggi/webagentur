import nodemailer from "nodemailer";
import { asText, kinds, validate, type Kind } from "@/lib/validate";
import { site } from "@/config/site";

export const runtime = "nodejs";
// shortcut: Zähler im Arbeitsspeicher, bei mehreren Serverinstanzen durch gemeinsamen Speicher ersetzen
const hits = new Map<string, number[]>();
const limited = (ip: string) => {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  list.push(now); hits.set(ip, list);
  return list.length > 5;
};
const fail = (status: number, error: string, extra = {}) => Response.json({ error, ...extra }, { status });

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  if (origin && new URL(origin).host !== req.headers.get("host")) return fail(403, "origin");
  if (!req.headers.get("content-type")?.includes("application/json")) return fail(415, "type");
  const raw = await req.text();
  if (raw.length > 10_000) return fail(413, "size");
  let body: { kind?: string; data?: unknown; website2?: string };
  try { body = JSON.parse(raw) ?? {}; } catch { return fail(400, "json"); }
  if (body.website2) return Response.json({ ok: true }); // Honigtopf: nur Bots füllen ihn aus
  if (body.kind !== "analyse" && body.kind !== "projekt") return fail(400, "kind");
  const kind: Kind = body.kind;
  const { data, errors } = validate(kind, body.data);
  if (Object.keys(errors).length) return fail(422, "invalid", { errors });
  if (limited(req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local")) return fail(429, "rate");

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_TO, MAIL_FROM } = process.env;
  if (!SMTP_HOST || !MAIL_TO) return fail(503, "unconfigured");
  const port = Number(SMTP_PORT ?? 587);
  try {
    await nodemailer.createTransport({ host: SMTP_HOST, port, secure: port === 465, requireTLS: port !== 465, auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined })
      .sendMail({ from: MAIL_FROM ?? SMTP_USER, to: MAIL_TO, replyTo: data.email, subject: `${kinds[kind].title} über ${site.name}`, text: asText(data) });
  } catch (e) {
    console.error("Mailversand fehlgeschlagen", e);
    return fail(502, "send");
  }
  return Response.json({ ok: true });
}
