// Alle Firmenangaben an einem Ort. Platzhalter vor dem Veröffentlichen ersetzen.
export const site = {
  name: "Dein Studio",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.deine-domain.example",
  email: "kontakt@deine-domain.example",
  region: "Bern und die ganze Schweiz",
  legal: {
    company: "[Firmenname und Rechtsform]",
    person: "[Vor- und Nachname der verantwortlichen Person]",
    street: "[Strasse und Hausnummer]",
    city: "[PLZ und Ort]",
    phone: "[Telefonnummer]",
    uid: "[UID-Nummer, falls vorhanden]",
    host: "[Name und Sitz des Hosting-Anbieters]",
  },
};

export const nav = [
  ["Startseite", "start"], ["Leistungen", "leistungen"], ["Referenzen", "referenzen"], ["Branchen", "branchen"],
  ["Preise", "preise"], ["Über uns", "ueber-uns"], ["Kontakt", "kontakt"],
] as const;
