// Gemeinsame Prüfung für Browser und Server.
export type Inquiry = Record<string, string>;
export const kinds = {
  analyse: { title: "Website-Analyse", required: ["url", "firma", "email"], fields: ["url", "firma", "email", "telefon"] },
  projekt: { title: "Projektanfrage", required: ["bedarf", "branche", "budget", "name", "email", "beschreibung"],
    fields: ["bedarf", "branche", "funktionen", "budget", "name", "firma", "email", "telefon", "beschreibung"] },
} as const;
export type Kind = keyof typeof kinds;
export const labels: Record<string, string> = { url: "Website", firma: "Firma", email: "E-Mail", telefon: "Telefon", bedarf: "Bedarf", branche: "Branche", funktionen: "Funktionen", budget: "Budget", name: "Name", beschreibung: "Beschreibung" };

const isEmail = (v: string) => /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/.test(v);
const isUrl = (v: string) => {
  try { const u = new URL(/^https?:\/\//i.test(v) ? v : "https://" + v); return u.hostname.includes(".") && !/\s/.test(v); } catch { return false; }
};

export function validate(kind: Kind, input: unknown): { data: Inquiry; errors: Inquiry } {
  const src = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const data: Inquiry = {}, errors: Inquiry = {};
  for (const f of kinds[kind].fields) {
    const raw = src[f];
    const v = typeof raw === "string" ? raw.trim() : "";
    data[f] = v;
    if (v.length > (f === "beschreibung" ? 3000 : 300)) errors[f] = "Bitte kürzer fassen.";
    else if (!v && (kinds[kind].required as readonly string[]).includes(f)) errors[f] = "Dieses Feld fehlt noch.";
    else if (v && f === "email" && !isEmail(v)) errors[f] = "Bitte eine gültige E-Mail-Adresse angeben.";
    else if (v && f === "url" && !isUrl(v)) errors[f] = "Bitte eine gültige Adresse angeben, z. B. www.firma.ch.";
    else if (v && f === "telefon" && !/^[+\d\s()/.-]{6,25}$/.test(v)) errors[f] = "Bitte eine gültige Telefonnummer angeben.";
  }
  return { data, errors };
}
export const asText = (data: Inquiry) => Object.entries(data).filter(([, v]) => v).map(([k, v]) => `${labels[k] ?? k}: ${v}`).join("\n");
