export type DesignId =
  | "garage" | "bau" | "restaurant" | "elektro" | "immobilien" | "coiffeur"
  | "fitness" | "garten" | "handwerk" | "arzt" | "dienstleistung" | "startup";

export const industries: { id: DesignId; name: string; brand: string; type: string; idea: string; colors: string[] }[] = [
  { id: "bau", name: "Bauunternehmen", brand: "Fundament Bau", type: "Breite Versalien", idea: "Raster wie im Bauplan, Signalgelb auf Beton.", colors: ["#e8e6e1", "#17181a", "#ffc400"] },
  { id: "elektro", name: "Elektroinstallationsfirmen", brand: "Voltwerk", type: "Technische Grotesk", idea: "Leitungen führen den Blick zum Notfallkontakt.", colors: ["#0b1220", "#eef4ff", "#35e0c2"] },
  { id: "garage", name: "Garagen und Autohäuser", brand: "Atelier Motor", type: "Feine Serifen, weit gesperrt", idea: "Dunkler Showroom, ein einziges Licht auf dem Fahrzeug.", colors: ["#0a0908", "#e9e2d5", "#b08d57"] },
  { id: "restaurant", name: "Restaurants und Hotels", brand: "Osteria Salvia", type: "Elegante Kursive", idea: "Eine Speisekarte, die Appetit macht, und Reservieren in Sichtweite.", colors: ["#1f2a22", "#f3ecdd", "#c8643c"] },
  { id: "coiffeur", name: "Coiffeursalons", brand: "Studio Strähne", type: "Modemagazin", idea: "Modemagazin mit warmem Licht, Termin mit einem Tipp.", colors: ["#efe6da", "#241a14", "#8c5a2b"] },
  { id: "fitness", name: "Fitnessstudios", brand: "Pulswerk", type: "Schräge Wucht", idea: "Hoher Kontrast, Kursplan sofort sichtbar.", colors: ["#0c0c0c", "#ffffff", "#d2ff1f"] },
  { id: "garten", name: "Gartenbauunternehmen", brand: "Grünraum Gartenbau", type: "Weiche Serifen", idea: "Grosse Gartenbilder und ruhige Serifen statt Kachelraster.", colors: ["#e7ead9", "#22331f", "#5d7f3a"] },
  { id: "immobilien", name: "Immobilienunternehmen", brand: "Quartier & Hof", type: "Ruhige Grotesk", idea: "Objektsuche zuerst, Architektur gross ins Bild.", colors: ["#f4f2ee", "#14202b", "#2d5d7b"] },
  { id: "handwerk", name: "Handwerksbetriebe", brand: "Holzweg Schreinerei", type: "Kräftige Kondensschrift", idea: "Eine Kondensschrift mit Massen wie in der Werkstattzeichnung.", colors: ["#e9e1d3", "#201a13", "#d1521d"] },
  { id: "arzt", name: "Arztpraxen", brand: "Praxis Lindenhof", type: "Leichte, gut lesbare Schrift", idea: "Ruhe, grosse Schaltflächen, Öffnungszeiten ohne Suchen.", colors: ["#eef7f5", "#12363b", "#0f7a72"] },
  { id: "dienstleistung", name: "Dienstleistungsunternehmen", brand: "Keller Treuhand", type: "Klassisches Editorial", idea: "Seriös wie eine gute Zeitung, mit klaren Fachgebieten.", colors: ["#f6f1e7", "#101c33", "#8c6d2f"] },
  { id: "startup", name: "Start-ups und Online-Shops", brand: "Rohstoff Kaffee", type: "Plakative Grotesk", idea: "Produkt im Zentrum, Warenkorb immer griffbereit.", colors: ["#ff5b2e", "#190b05", "#ffe9d6"] },
];

export const projects: { id: DesignId; title: string; text: string; concept: string; world: [string, string, string]; font: "serif" | "cond" | "soft" | "sans"; layout: "stage" | "split" | "bleed" | "column" }[] = [
  { id: "garage", title: "Autogarage", text: "Showroom-Gefühl, Fahrzeugbestand und Probefahrt.", concept: "Das Fahrzeug bekommt die Bühne. Feine Serifen und viel Dunkelheit lassen Lack und Linie wirken.", world: ["#0b0c0e", "#e9e2d5", "#b9a37c"], font: "serif", layout: "bleed" },
  { id: "bau", title: "Bau­unternehmen", text: "Leistungen, Bauablauf und Offertanfrage.", concept: "Sichtbeton, hartes Raster, schmale Versalien: Die Seite ist gebaut wie ein Plan.", world: ["#d9d6ce", "#141414", "#8a6d00"], font: "cond", layout: "split" },
  { id: "restaurant", title: "Restaurant", text: "Abendkarte, Stimmung und Reservation.", concept: "Warmes Dunkel und eine kursive Stimme. Reservieren bleibt immer in Reichweite.", world: ["#1a120d", "#f3ecdd", "#d88a5c"], font: "serif", layout: "stage" },
  { id: "elektro", title: "Elektro\u00ADinstallation", text: "Notfallkontakt, Leistungen und Offerte.", concept: "Präzision statt Blitzsymbol: technisches Raster, klare Wege zum Anruf.", world: ["#0a1119", "#eef4ff", "#7fd8c9"], font: "sans", layout: "column" },
  { id: "garten", title: "Gartenbau", text: "Gestaltung, Pflege und Gartenbesuch.", concept: "Ruhige Serifen und grosszügige Bilder, die Material und Pflanzung zeigen.", world: ["#232b1f", "#eef0e4", "#b7c99a"], font: "soft", layout: "split" },
  { id: "immobilien", title: "Immobilien", text: "Objektsuche, Angebote und Bewertung.", concept: "Architektur gross im Abendlicht, die Suche liegt wie ein Instrument darauf.", world: ["#e7e3db", "#141b24", "#3b5b78"], font: "sans", layout: "bleed" },
  { id: "coiffeur", title: "Coiffeur\u00ADsalon", text: "Preisliste, Stil und Terminanfrage.", concept: "Modemagazin statt Salonkatalog: weite Ränder, weiche Serifen, ein goldener Ton.", world: ["#efe6da", "#241a14", "#8c5a2b"], font: "soft", layout: "column" },
  { id: "fitness", title: "Fitness\u00ADstudio", text: "Kursplan, Abos und Probetraining.", concept: "Maximaler Kontrast, schräge Wucht, der heutige Kursplan sofort lesbar.", world: ["#050505", "#ffffff", "#cdfa3c"], font: "cond", layout: "stage" },
];

export const process = [
  ["Kostenloses Erstgespräch", "Du erzählst, was dein Betrieb macht und was die Website bringen soll. Unverbindlich."],
  ["Analyse und Konzeption", "Wir klären Zielgruppe, Inhalte und Aufbau. Du erhältst eine klare Offerte."],
  ["Individuelles Design", "Du siehst, wie deine Seite aussehen wird, bevor wir sie entwickeln."],
  ["Entwicklung der Website", "Aus dem Entwurf wird eine schnelle Website, die auf jedem Gerät funktioniert."],
  ["Feedback und Anpassungen", "Du prüfst in Ruhe. Wir setzen deine Rückmeldungen um."],
  ["Veröffentlichung", "Nach deiner Freigabe geht die Seite online. Auf Wunsch betreuen wir sie weiter."],
];

export const reasons = [
  ["Individuell statt austauschbar", "Aufbau, Schrift und Farben entstehen für deinen Betrieb."],
  ["Faire und transparente Preise", "Du kennst den Preis, bevor die Arbeit beginnt."],
  ["Moderne Technologien", "Schnell, sicher aufgebaut und gut erweiterbar."],
  ["Persönlicher Ansprechpartner", "Du erklärst dein Anliegen nur einmal."],
  ["Unkomplizierte Kommunikation", "Verständliche Antworten ohne Fachchinesisch."],
  ["Keine unnötigen Agenturkosten", "Du bezahlst für deine Website, nicht für Sitzungsrunden."],
  ["Betreuung nach dem Start", "Änderungen und Wartung auch nach der Veröffentlichung."],
  ["Langfristiger Nutzen", "Wir bauen, was deinen Kunden hilft, nicht was gerade Mode ist."],
];

export const faq = [
  ["Was kostet es, eine Website in der Schweiz erstellen zu lassen?", "Eine Onepage-Website beginnt bei CHF 399, eine Business-Website bei CHF 799 und ein Premium-Auftritt bei CHF 1'499. Der Endpreis hängt vom Umfang ab und steht in der Offerte."],
  ["Lohnt sich ein Website-Redesign oder brauche ich eine neue Seite?", "Sind Inhalte und Struktur noch brauchbar, genügt oft eine Überarbeitung. Bei veralteter Technik oder fehlender Handy-Ansicht ist ein Neuaufbau meist sinnvoller. Das beurteilen wir in der kostenlosen Analyse."],
  ["Arbeitet ihr nur in Bern?", "Nein. Wir betreuen Webdesign-Projekte in Bern und in der ganzen Schweiz, das Gespräch geht auch per Video oder Telefon."],
  ["Ich bin ein kleiner Betrieb. Ist eine professionelle Homepage für mich bezahlbar?", "Ja. Das Starter-Paket ist für KMU gedacht, die günstig, aber ordentlich online sein wollen. Es lässt sich später ausbauen."],
  ["Garantiert ihr einen Platz bei Google?", "Nein, das kann niemand seriös versprechen. Wir sorgen für eine technisch saubere, schnelle Seite mit klaren Inhalten, also für gute Voraussetzungen."],
];
