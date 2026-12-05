import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

const serif = "var(--f-serif), Georgia, serif";
const cond = "var(--f-cond), 'Arial Narrow', sans-serif";
const soft = "var(--f-soft), Georgia, serif";
const Frame = ({ n, alt, className, pos }: { n: string; alt: string; className: string; pos?: string }) => <div className={`relative overflow-hidden ${className}`}><Image src={`/fotos/${n}.jpg`} alt={alt} fill sizes="(max-width: 768px) 100vw, 70vw" className="object-cover" style={{ objectPosition: pos }} /></div>;
const S = ({ n, title, style, titleStyle, children }: { n: number; title: string; style: CSSProperties; titleStyle?: CSSProperties; children: ReactNode }) =>
  <section id={`demo-${n}`} className="px-[5vw] py-24" style={style}><h2 className="mb-12 text-[clamp(30px,4.5vw,60px)] leading-[1.05]" style={titleStyle}>{title}</h2>{children}</section>;
const Rows = ({ rows, line }: { rows: string[][]; line: string }) => <div>{rows.map(([a, b, c]) => <div key={a} className="grid gap-2 border-t py-6 md:grid-cols-[1fr_1.4fr_auto]" style={{ borderColor: line }}><h3 className="text-2xl">{a}</h3><p className="opacity-75">{b}</p><span className="font-semibold">{c}</span></div>)}</div>;
const End = ({ title, text, action, style, button }: { title: string; text: string; action: string; style: CSSProperties; button: CSSProperties }) =>
  <section id="demo-kontakt" className="px-[5vw] py-28 text-center" style={style}><h2 className="mx-auto max-w-[18ch] text-[clamp(32px,5vw,68px)] leading-[1.05]">{title}</h2><p className="mx-auto my-6 max-w-[48ch] opacity-80">{text}</p><span className="inline-block px-7 py-4 font-semibold" style={button}>{action}</span><p className="mt-6 text-sm opacity-60">Designkonzept: Dieser Knopf hat keine Funktion.</p></section>;
const Grid = ({ children }: { children: ReactNode }) => <div className="grid gap-6 md:grid-cols-3">{children}</div>;

export const sections: Record<string, ReactNode> = {
  garage: <div style={{ background: "#0a0908", color: "#e9e2d5" }}>
    <S n={1} title="Aktuell im Showroom" style={{}} titleStyle={{ fontFamily: serif, fontWeight: 400 }}><div className="grid gap-6 md:grid-cols-[1.4fr_1fr]">{[["Gran Turismo Coupé", "Beispielfahrzeug · Automat", "garage-1"], ["Klassiker mit Geschichte", "Beispielfahrzeug · Handschaltung", "garage-2"]].map(([a, b, c]) => <article key={a}><Frame n={c} alt={a} className="aspect-[4/3] md:aspect-auto md:h-[26rem]" /><h3 className="mt-4 text-2xl" style={{ fontFamily: serif }}>{a}</h3><p className="opacity-60">{b}</p></article>)}</div></S>
    <S n={2} title="Werkstatt mit Handschrift" style={{ background: "#14110e" }} titleStyle={{ fontFamily: serif, fontWeight: 400 }}><Rows line="#b08d5750" rows={[["Service", "Wartung nach Herstellervorgaben.", "Termin"], ["Aufbereitung", "Lackpflege und Innenraum.", "Termin"], ["Einlagerung", "Fahrzeug und Räder sicher verwahrt.", "Anfrage"]]} /></S>
    <End title="Setzen Sie sich ans Steuer." text="Wunschfahrzeug und Zeitfenster wählen, den Rest übernimmt das Team." action="Probefahrt anfragen" style={{ fontFamily: serif }} button={{ background: "#b08d57", color: "#0a0908" }} />
  </div>,
  bau: <div style={{ background: "#e8e6e1", color: "#17181a" }}>
    <Frame n="bau-2" alt="Geschwungene Sichtbetonwand" className="h-[70svh]" />
    <S n={1} title="LEISTUNGEN" style={{ borderTop: "2px solid #17181a" }} titleStyle={{ fontFamily: cond }}><div className="grid border-l-2 border-t-2 border-[#17181a] md:grid-cols-3">{[["01", "Neubau", "Wohn- und Gewerbebauten."], ["02", "Umbau", "Mehr Raum im Bestand."], ["03", "Sanierung", "Dach, Fassade, Gebäudehülle."]].map(([n, a, b]) => <div key={n} className="border-b-2 border-r-2 border-[#17181a] p-8 transition-colors hover:bg-[#ffc400]"><div className="text-7xl" style={{ fontFamily: cond }}>{n}</div><h3 className="mt-16 text-3xl font-bold uppercase" style={{ fontFamily: cond }}>{a}</h3><p>{b}</p></div>)}</div></S>
    <S n={2} title="SO LÄUFT EIN BAU" style={{ background: "#17181a", color: "#e8e6e1" }} titleStyle={{ fontFamily: cond }}><Rows line="#ffc40066" rows={[["Planung", "Bedarf, Budget und Baugesuch.", "Phase 1"], ["Rohbau", "Aushub, Fundament, Mauerwerk.", "Phase 2"], ["Ausbau", "Innenausbau und Übergabe.", "Phase 3"]]} /></S>
    <End title="WAS WOLLEN SIE BAUEN?" text="Beschreiben Sie Ihr Vorhaben, wir melden uns für eine Besichtigung." action="Offerte anfragen →" style={{ background: "#ffc400", fontFamily: cond }} button={{ background: "#17181a", color: "#fff" }} />
  </div>,
  restaurant: <div style={{ background: "#f3ecdd", color: "#1f2a22" }}>
    <Frame n="restaurant-1" alt="Lachsfilet auf dunklem Teller" className="h-[70svh]" />
    <S n={1} title="Die Abendkarte" style={{ textAlign: "center" }} titleStyle={{ fontFamily: serif, fontStyle: "italic" }}><div className="mx-auto max-w-2xl space-y-8" style={{ fontFamily: serif }}>{[["Burrata mit Ofentomaten", "Basilikum, Olivenöl", "19"], ["Tagliolini al limone", "Zitrone, Salbei, Parmesan", "28"], ["Saibling vom Grill", "Fenchel, neue Kartoffeln", "39"], ["Panna cotta", "Eingelegte Zwetschgen", "13"]].map(([a, b, p]) => <div key={a}><h3 className="text-2xl">{a}</h3><p className="italic opacity-70">{b}</p><p className="text-[#c8643c]">CHF {p}</p></div>)}</div></S>
    <S n={2} title="Weine aus kleinen Kellern" style={{ background: "#c8643c", color: "#fff7ea" }} titleStyle={{ fontFamily: serif, fontStyle: "italic" }}><Rows line="#fff7ea66" rows={[["Weiss", "Frisch und mineralisch.", "Glas ab CHF 8"], ["Rot", "Aus Norditalien und dem Wallis.", "Glas ab CHF 9"], ["Alkoholfrei", "Hausgemachte Sirups und Most.", "ab CHF 6"]]} /></S>
    <End title="Ein Tisch für heute Abend?" text="Datum, Uhrzeit und Anzahl Personen genügen." action="Tisch reservieren" style={{ background: "#1f2a22", color: "#f3ecdd", fontFamily: serif }} button={{ background: "#c8643c", borderRadius: 99 }} />
  </div>,
  elektro: <div style={{ background: "#eef4ff", color: "#0b1220" }}>
    <Frame n="elektro-1" alt="Elektriker bei der Montage" className="h-[70svh]" />
    <S n={1} title="Installationen vom Keller bis zum Dach" style={{}}><Grid>{[["Wohnbau", "Neuinstallation und Umbau."], ["Photovoltaik", "Anlage, Speicher, Ladestation."], ["Netzwerk", "Verkabelung und WLAN."]].map(([a, b]) => <div key={a} className="border-t-4 border-[#0b1220] pt-5 transition-colors hover:border-[#35e0c2]"><h3 className="text-3xl font-bold">{a}</h3><p className="mt-2 opacity-70">{b}</p></div>)}</Grid></S>
    <S n={2} title="Bei Störung: drei Schritte" style={{ background: "#0b1220", color: "#eef4ff" }}><Rows line="#35e0c266" rows={[["Sichern", "Sicherung ausschalten, nichts berühren.", "1"], ["Melden", "Adresse und Problem durchgeben.", "2"], ["Beheben", "Eine Fachperson kommt vorbei.", "3"]]} /></S>
    <End title="Welches Projekt steht an?" text="Art, Ort und Wunschtermin reichen für eine erste Einschätzung." action="Offerte anfragen" style={{ background: "#35e0c2" }} button={{ background: "#0b1220", color: "#fff" }} />
  </div>,
  immobilien: <div style={{ background: "#fff", color: "#14202b" }}>
    <S n={1} title="Beispielobjekte" style={{}}><div className="grid gap-6 md:grid-cols-[1.5fr_1fr]">{[["5.5-Zimmer-Haus mit Garten", "Kauf · Beispielobjekt", "immobilien-2"], ["Bungalow mit Pool", "Miete · Beispielobjekt", "immobilien-1"]].map(([a, b, c]) => <article key={a}><Frame n={c} alt={a} className="h-80 md:h-[26rem]" /><h3 className="mt-4 text-2xl font-semibold">{a}</h3><p className="opacity-60">{b}</p></article>)}</div></S>
    <S n={2} title="Verkaufen ohne Rätselraten" style={{ background: "#f4f2ee" }}><Rows line="#14202b33" rows={[["Bewertung", "Lage, Zustand und Markt eingeordnet.", "Schritt 1"], ["Vermarktung", "Fotos, Dossier und Besichtigungen.", "Schritt 2"], ["Übergabe", "Vertrag, Notariat und Schlüssel.", "Schritt 3"]]} /></S>
    <End title="Was ist Ihre Liegenschaft wert?" text="Der erste Austausch ist unverbindlich." action="Bewertung anfragen" style={{ background: "#2d5d7b", color: "#fff" }} button={{ background: "#fff", color: "#14202b" }} />
  </div>,
  coiffeur: <div style={{ background: "#fff8f5", color: "#2a1c1f" }}>
    <S n={1} title="Preisliste" style={{}} titleStyle={{ fontFamily: soft, fontWeight: 300, fontStyle: "italic" }}><Rows line="#7a2f3d44" rows={[["Schnitt & Föhnen", "Mit Beratung und Wäsche.", "ab CHF 78"], ["Farbe", "Ansatz oder ganze Längen.", "ab CHF 95"], ["Balayage", "Weiche Übergänge nach Mass.", "ab CHF 180"], ["Kurzhaar", "Maschine und Schere.", "ab CHF 52"]]} /></S>
    <S n={2} title="Der Salon" style={{ background: "#efe6da" }} titleStyle={{ fontFamily: soft, fontWeight: 300, fontStyle: "italic" }}><div className="grid gap-6 md:grid-cols-[1fr_1.4fr]"><Frame n="coiffeur-2" alt="Barbierstühle im warmen Licht" className="h-96 rounded-t-full md:h-[32rem]" /><Frame n="coiffeur-1" alt="Heller Salon mit runden Spiegeln" pos="20% 50%" className="h-80 self-end md:h-[26rem]" /></div></S>
    <End title="Wann passt es dir?" text="Leistung wählen, Zeitfenster vorschlagen, Bestätigung erhalten." action="Termin anfragen" style={{ background: "#7a2f3d", color: "#fff", fontFamily: soft }} button={{ background: "#fff", color: "#7a2f3d", borderRadius: 99 }} />
  </div>,
  garten: <div style={{ background: "#eef0e4", color: "#232b1f" }}>
    <Frame n="garten-2" alt="Steinweg zwischen geschnittenen Hecken" className="h-[70svh]" />
    <S n={1} title="Was wir gestalten" style={{}} titleStyle={{ fontFamily: soft, fontWeight: 300 }}><Rows line="#232b1f33" rows={[["Planung", "Bestand, Wünsche und Pflanzkonzept.", "Entwurf"], ["Bau", "Wege, Mauern, Terrassen.", "Ausführung"], ["Pflege", "Schnitt und Jahresunterhalt.", "Laufend"]]} /></S>
    <S n={2} title="Durch das Jahr" style={{ background: "#232b1f", color: "#eef0e4" }} titleStyle={{ fontFamily: soft, fontWeight: 300 }}><Grid>{[["Frühling", "Pflanzen und Rasen."], ["Sommer", "Bewässern und Schneiden."], ["Herbst", "Rückschnitt und Winterschutz."]].map(([a, b]) => <div key={a} className="border-t border-current/30 pt-5"><h3 className="text-3xl" style={{ fontFamily: soft }}>{a}</h3><p className="mt-2 opacity-75">{b}</p></div>)}</Grid></S>
    <End title="Dürfen wir euren Garten sehen?" text="Ein Besuch vor Ort ist der beste Anfang." action="Gartenbesuch anfragen" style={{ fontFamily: soft }} button={{ background: "#232b1f", color: "#fff", borderRadius: 99 }} />
  </div>,
  fitness: <div style={{ background: "#050505", color: "#fff" }}>
    <Frame n="fitness-1" alt="Kurzhanteln im Gestell" className="h-[70svh]" />
    <S n={1} title="ABOS" style={{}} titleStyle={{ fontFamily: cond }}><Grid>{[["CHF 59", "pro Monat · freies Training"], ["CHF 89", "pro Monat · Training und Kurse"], ["CHF 25", "Tageseintritt"]].map(([a, b]) => <div key={b} className="border-t-4 border-[#cdfa3c] pt-5"><h3 className="text-6xl" style={{ fontFamily: cond }}>{a}</h3><p className="opacity-70">{b}</p></div>)}</Grid></S>
    <S n={2} title="DIE WOCHE" style={{ background: "#cdfa3c", color: "#000" }} titleStyle={{ fontFamily: cond }}><Rows line="#00000044" rows={[["Montag", "Kraft und Technik", "18:00"], ["Mittwoch", "Boxen", "19:00"], ["Samstag", "Zirkel", "10:00"]]} /></S>
    <End title="ERSTE STUNDE: JETZT." text="Termin wählen, Turnschuhe mitbringen." action="Probetraining anfragen" style={{ fontFamily: cond }} button={{ background: "#cdfa3c", color: "#000" }} />
  </div>,
};
