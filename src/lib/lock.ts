export const minPassword = 12;

/** Eine gebaute Seite ist gesperrt, bis SITE_LOCKED="0" gesetzt wird. Ohne Passwort bleibt sie ganz zu. */
// shortcut: keine Sperre nach Fehlversuchen, der Schutz ist die Mindestlänge; bei längerem Betrieb hinter Login ergänzen
export function access(env: Record<string, string | undefined>, header: string | null): "ok" | "off" | "login" {
  if (env.NODE_ENV !== "production" ? env.SITE_LOCKED !== "1" : env.SITE_LOCKED === "0") return "ok";
  const password = env.SITE_PASSWORD ?? "";
  if (password.length < minPassword) return "off";
  const expected = `${env.SITE_USER || "studio"}:${password}`;
  let given = "";
  try { given = new TextDecoder().decode(Uint8Array.from(atob(header?.match(/^Basic (.+)$/i)?.[1] ?? ""), (c) => c.charCodeAt(0))); } catch {}
  let diff = given.length ^ expected.length;
  for (let i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ given.charCodeAt(i);
  return diff === 0 ? "ok" : "login";
}
