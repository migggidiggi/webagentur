// Zwölf eigenständige Designkonzepte (erfundene Marken), Fotos: Unsplash. Grössen in cqw, damit sie in Vorschau und Vollbild passen.
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import type { DesignId } from "@/config/content";

const serif = "var(--f-serif), Georgia, serif";
const cond = "var(--f-cond), 'Arial Narrow', sans-serif";
const soft = "var(--f-soft), Georgia, serif";

function Page({ bg, fg, font, children }: { bg: string; fg: string; font?: string; children: ReactNode }) {
  return <div className="@container flex min-h-full w-full flex-col overflow-hidden" style={{ background: bg, color: fg, fontFamily: font }}>
    <div className="relative flex flex-1 flex-col">{children}</div></div>;
}
function Bar({ brand, links, cta, brandStyle, ctaStyle, className = "" }: { brand: string; links: string[]; cta: string; brandStyle?: CSSProperties; ctaStyle: CSSProperties; className?: string }) {
  return <div className={`relative z-10 flex items-center justify-between gap-4 px-[4cqw] py-5 text-[13px] ${className}`}>
    <span className="text-[17px] font-bold" style={brandStyle}>{brand}</span>
    <span className="flex gap-6 @max-3xl:hidden">{links.map((l, i) => <a key={l} href={i < 2 ? `#demo-${i + 1}` : "#demo-kontakt"} className="opacity-80 hover:opacity-100">{l}</a>)}</span>
    <a href="#demo-kontakt" className="px-4 py-2.5 font-semibold" style={ctaStyle}>{cta}</a>
  </div>;
}
const Btn = ({ children, style }: { children: ReactNode; style: CSSProperties }) => <a href="#demo-kontakt" className="inline-block px-6 py-3.5 text-[14px] font-semibold" style={style}>{children}</a>;
const h = (size: string, extra: CSSProperties = {}): CSSProperties => ({ fontSize: size, lineHeight: 1, ...extra });

const Pic = ({ n, className = "", pos = "50% 50%", sizes = "(max-width: 768px) 100vw, 900px" }: { n: string; className?: string; pos?: string; sizes?: string }) =>
  <Image src={`/fotos/${n}.jpg`} alt="" fill sizes={sizes} className={`object-cover ${className}`} style={{ objectPosition: pos }} />;

const mocks: Record<DesignId, () => ReactNode> = {
  garage: () => <Page bg="#08090b" fg="#e9e2d5">
    <div className="absolute inset-0"><Pic n="garage-2" pos="60% 60%" /><div className="absolute inset-0 bg-[linear-gradient(90deg,#08090bf2_0%,#08090b99_35%,transparent_70%),linear-gradient(#08090bcc,transparent_30%,transparent_70%,#08090bee)]" /></div>
    <Bar brand="ATELIER MOTOR" brandStyle={{ fontFamily: serif, letterSpacing: ".3em", fontWeight: 400 }} links={["Fahrzeuge", "Werkstatt", "Showroom"]} cta="Probefahrt" ctaStyle={{ border: "1px solid #b9a37c", color: "#e6d3ac" }} />
    <div className="relative flex min-h-[420px] flex-1 flex-col justify-end gap-6 px-[4cqw] pb-[4cqw]">
      <h2 className="max-w-[11ch]" style={h("clamp(42px,7cqw,104px)", { fontFamily: serif, fontWeight: 400 })}>Fahrkultur, die man <em style={{ color: "#d9bc8a" }}>spürt.</em></h2>
      <div className="flex flex-wrap items-center gap-6 border-t border-[#b9a37c55] pt-5 text-[13px]"><Btn style={{ background: "#e9e2d5", color: "#0a0908" }}>Bestand ansehen</Btn><span>Ausgesuchte Occasionen und eigene Werkstatt</span></div>
    </div>
  </Page>,

  bau: () => <Page bg="#e4e1da" fg="#141414">
    <Bar brand="FUNDAMENT▮BAU" links={["Hochbau", "Umbau", "Projekte"]} cta="Offerte anfragen" ctaStyle={{ background: "#141414", color: "#ffc400" }} className="border-b border-[#141414]" />
    <div className="grid flex-1 grid-cols-12 @max-3xl:flex @max-3xl:flex-col">
      <div className="col-span-6 flex flex-col justify-between gap-8 p-[4cqw]">
        <h2 className="uppercase" style={h("clamp(46px,8.4cqw,124px)", { fontFamily: cond, fontWeight: 600, lineHeight: .92 })}>Wir bauen,<br />was bleibt.</h2>
        <div className="border-t border-[#141414] pt-5"><p className="mb-5 max-w-[34ch] text-[16px]">Neubau, Umbau und Sanierung. Vom ersten Plan bis zur Schlüsselübergabe.</p><Btn style={{ background: "#ffc400", color: "#141414" }}>Bauvorhaben besprechen →</Btn></div>
      </div>
      <div className="relative col-span-6 min-h-[340px] @max-3xl:flex-1"><Pic n="bau-1" pos="35% 50%" /><span className="absolute bottom-0 left-0 bg-[#ffc400] px-5 py-3 text-[13px] font-semibold uppercase">Beton · Holz · Stahl</span></div>
    </div>
  </Page>,

  restaurant: () => <Page bg="#120c09" fg="#f3ecdd">
    <div className="absolute inset-0"><Pic n="restaurant-2" pos="55% 55%" /><div className="absolute inset-0 bg-[linear-gradient(#120c09ee,#120c0955_40%,transparent_60%,#120c09e6)]" /></div>
    <Bar brand="Osteria Salvia" brandStyle={{ fontFamily: serif, fontStyle: "italic", fontSize: 22 }} links={["Speisekarte", "Weine", "Zimmer"]} cta="Tisch reservieren" ctaStyle={{ background: "#d88a5c", color: "#1a120d", borderRadius: 99 }} />
    <div className="relative flex min-h-[420px] flex-1 flex-col items-center justify-between px-[4cqw] pb-[4cqw] pt-[2cqw] text-center">
      <h2 style={h("clamp(42px,7.2cqw,108px)", { fontFamily: serif, fontStyle: "italic", fontWeight: 400 })}>Abende, die länger dauern.</h2>
      <div><p className="mx-auto mb-5 max-w-[40ch] text-[16px]">Saisonale Küche, hausgemachte Pasta und ein Garten hinter dem Haus.</p><Btn style={{ border: "1px solid #f3ecdd", borderRadius: 99 }}>Zur Abendkarte</Btn></div>
    </div>
  </Page>,

  elektro: () => <Page bg="#0a1119" fg="#eef4ff">
    <Bar brand="⌁ VOLTWERK" links={["Installationen", "Photovoltaik", "Smart Home"]} cta="Notfall melden" ctaStyle={{ background: "#7fd8c9", color: "#06121a" }} />
    <div className="grid flex-1 grid-cols-[1.05fr_1fr] gap-px @max-3xl:flex @max-3xl:flex-col">
      <div className="flex flex-col justify-center px-[4cqw] py-[4cqw]"><h2 className="max-w-[10ch] font-medium" style={h("clamp(42px,6.8cqw,100px)", { letterSpacing: "-.045em" })}>Strom, auf den Verlass ist.</h2>
        <p className="my-6 max-w-[38ch] text-[16px] opacity-70">Elektroinstallationen für Wohnbau, Gewerbe und Photovoltaik.</p><div><Btn style={{ background: "#eef4ff", color: "#0a1119" }}>Offerte in drei Angaben</Btn></div></div>
      <div className="relative min-h-[300px] @max-3xl:flex-1"><Pic n="elektro-2" pos="40% 50%" /><div className="absolute inset-0 bg-[linear-gradient(90deg,#0a1119,transparent_35%)] @max-3xl:bg-[linear-gradient(#0a1119,transparent_30%)]" /></div>
    </div>
    <div className="grid grid-cols-3 border-t border-white/15 text-[13px] @max-3xl:grid-cols-1">{["Installation & Umbau", "Solar & Speicher", "Netzwerk & Steuerung"].map((t, i) => <div key={t} className="border-r border-white/15 px-[4cqw] py-4"><span style={{ color: "#7fd8c9" }}>0{i + 1}</span> &nbsp;{t}</div>)}</div>
  </Page>,

  immobilien: () => <Page bg="#f1eee8" fg="#141b24">
    <Bar brand="Quartier & Hof" links={["Kaufen", "Mieten", "Verkaufen"]} cta="Liegenschaft bewerten" ctaStyle={{ background: "#141b24", color: "#fff" }} />
    <div className="relative mx-[2cqw] mb-[2cqw] flex min-h-[460px] flex-1 flex-col justify-between overflow-hidden">
      <Pic n="immobilien-2" pos="55% 70%" /><div className="absolute inset-0 bg-[linear-gradient(#0d1622cc,transparent_55%)]" />
      <h2 className="relative max-w-[14ch] p-[3cqw] font-medium text-white" style={h("clamp(38px,5.6cqw,82px)", { letterSpacing: "-.035em" })}>Ein Zuhause findet man nicht zufällig.</h2>
      <div className="relative m-[2cqw] grid grid-cols-4 gap-px bg-[#141b2422] text-[13px] @max-3xl:grid-cols-1">{[["Ort", "Bern und Umgebung"], ["Objekt", "Haus"], ["Zimmer", "ab 4.5"]].map(([a, b]) => <div key={a} className="bg-white px-5 py-3"><div className="opacity-60">{a}</div><div className="font-semibold">{b}</div></div>)}<a href="#demo-1" className="flex items-center justify-center bg-[#3b5b78] p-4 font-semibold text-white">Objekte suchen</a></div>
    </div>
  </Page>,

  coiffeur: () => <Page bg="#efe6da" fg="#241a14">
    <Bar brand="studio strähne" brandStyle={{ fontFamily: soft, fontSize: 22, fontWeight: 400 }} links={["Preise", "Team", "Produkte"]} cta="Termin wählen" ctaStyle={{ background: "#241a14", color: "#efe6da", borderRadius: 99 }} />
    <div className="grid flex-1 grid-cols-[1fr_1.15fr] gap-[3cqw] px-[3cqw] pb-[3cqw] @max-3xl:flex @max-3xl:flex-col">
      <div className="flex flex-col justify-between gap-6 py-[2cqw]"><h2 style={h("clamp(44px,7cqw,104px)", { fontFamily: soft, fontWeight: 300, fontStyle: "italic", lineHeight: .98 })}>Dein Haar, deine Linie.</h2>
        <div><p className="mb-5 max-w-[30ch] text-[16px]">Schnitt, Farbe und Pflege mit Zeit für ein ehrliches Gespräch.</p><Btn style={{ border: "1px solid #241a14", borderRadius: 99 }}>Preisliste</Btn></div></div>
      <div className="relative min-h-[380px] overflow-hidden rounded-t-[999px] @max-3xl:flex-1"><Pic n="coiffeur-2" pos="45% 60%" /></div>
    </div>
  </Page>,

  fitness: () => <Page bg="#050505" fg="#fff">
    <div className="absolute inset-x-0 top-0 bottom-[18%]"><Pic n="fitness-2" pos="62% 70%" /><div className="absolute inset-0 bg-[linear-gradient(90deg,#050505cc,transparent_60%)]" /></div>
    <Bar brand="PULSWERK//" brandStyle={{ fontStyle: "italic", fontWeight: 900 }} links={["Kurse", "Abos", "Coaches"]} cta="Probetraining" ctaStyle={{ background: "#cdfa3c", color: "#000" }} />
    <div className="relative flex min-h-[340px] flex-1 flex-col justify-center px-[4cqw] py-6"><h2 className="uppercase italic" style={h("clamp(52px,10.5cqw,160px)", { fontFamily: cond, fontWeight: 700, lineHeight: .9 })}>Stärker<br /><span style={{ color: "#cdfa3c" }}>als gestern</span></h2></div>
    <div className="relative grid grid-cols-4 bg-[#cdfa3c] text-black @max-3xl:grid-cols-2">{[["06:30", "Kraft"], ["12:15", "Zirkel"], ["18:00", "Boxen"], ["19:30", "Mobility"]].map(([t, k]) => <div key={t} className="border-r border-black/25 p-[2.3cqw]"><div className="text-[13px]">Heute {t}</div><div className="text-[26px] font-bold uppercase italic" style={{ fontFamily: cond }}>{k}</div></div>)}</div>
  </Page>,

  garten: () => <Page bg="#232b1f" fg="#eef0e4">
    <div className="absolute inset-0"><Pic n="garten-1" pos="60% 60%" /><div className="absolute inset-0 bg-[linear-gradient(100deg,#1b2218f5_0%,#1b2218b0_40%,transparent_68%)] @max-3xl:bg-[linear-gradient(#1b2218ee,#1b221866_60%,#1b2218cc)]" /></div>
    <Bar brand="Grünraum" brandStyle={{ fontFamily: soft, fontSize: 22 }} links={["Gestaltung", "Pflege", "Jahreszeiten"]} cta="Gartenbesuch" ctaStyle={{ background: "#eef0e4", color: "#232b1f", borderRadius: 99 }} />
    <div className="relative flex min-h-[440px] flex-1 flex-col justify-center px-[4cqw] py-[4cqw]">
      <h2 className="max-w-[11ch]" style={h("clamp(42px,6.6cqw,98px)", { fontFamily: soft, fontWeight: 300 })}>Gärten, die mit euch <em style={{ color: "#b7c99a" }}>wachsen.</em></h2>
      <p className="my-6 max-w-[34ch] text-[16px]">Planung, Bau und Pflege von Gärten, Wegen und Terrassen.</p><div><Btn style={{ border: "1px solid #eef0e4", borderRadius: 99 }}>Ideen ansehen</Btn></div>
    </div>
  </Page>,

  handwerk: () => <Page bg="#e9e1d3" fg="#201a13">
    <Bar brand="HOLZWEG" brandStyle={{ fontFamily: cond, letterSpacing: ".08em", fontSize: 22 }} links={["Küchen", "Möbel", "Werkstatt"]} cta="Mass nehmen lassen" ctaStyle={{ background: "#201a13", color: "#e9e1d3" }} className="border-b border-[#201a13]" />
    <div className="flex flex-1 flex-col justify-between gap-8 p-[4cqw]">
      <h2 className="uppercase" style={h("clamp(48px,10cqw,150px)", { fontFamily: cond, fontWeight: 600, lineHeight: .94 })}>Auf den<br /><span style={{ color: "#b8471a" }}>Millimeter</span> dein.</h2>
      <div className="grid grid-cols-3 border-t border-[#201a13] @max-3xl:grid-cols-1">{[["Küchen", "ab Mass 1"], ["Schränke", "bis unters Dach"], ["Tische", "massiv, geölt"]].map(([a, b]) => <div key={a} className="border-b border-[#201a13] py-5 pr-4"><div className="text-[28px] uppercase" style={{ fontFamily: cond }}>{a}</div><div className="text-[14px]">{b === "ab Mass 1" ? "geplant für deinen Raum" : b}</div></div>)}</div>
    </div>
  </Page>,

  arzt: () => <Page bg="#fff" fg="#12363b">
    <Bar brand="✚ Praxis Lindenhof" links={["Angebot", "Team", "Anfahrt"]} cta="Termin anfragen" ctaStyle={{ background: "#0f7a72", color: "#fff", borderRadius: 12 }} />
    <div className="mx-[3cqw] mb-[3cqw] grid flex-1 grid-cols-[1.4fr_1fr] gap-[2cqw] @max-3xl:grid-cols-1">
      <div className="flex flex-col justify-center rounded-[28px] bg-[#eef7f5] p-[4cqw]"><h2 style={h("clamp(36px,5.2cqw,76px)", { fontWeight: 400, letterSpacing: "-.025em", lineHeight: 1.08 })}>Medizin mit Zeit zum Zuhören.</h2><p className="my-6 max-w-[38ch] text-[17px]">Hausarztpraxis für Erwachsene und Familien.</p><div><Btn style={{ background: "#12363b", color: "#fff", borderRadius: 12 }}>Sprechstunden ansehen</Btn></div></div>
      <div className="flex flex-col justify-between gap-6 rounded-[28px] bg-[#0f7a72] p-[3cqw] text-white"><div className="text-[22px]">Sprechstunden</div><div>{[["Montag", "08 – 18"], ["Dienstag", "08 – 17"], ["Mittwoch", "08 – 12"], ["Donnerstag", "08 – 18"], ["Freitag", "08 – 16"]].map(([d, t]) => <div key={d} className="flex justify-between border-t border-white/30 py-3 text-[15px]"><span>{d}</span><span>{t} Uhr</span></div>)}</div><div className="text-[14px]">Im Notfall: Notrufnummer 144</div></div>
    </div>
  </Page>,

  dienstleistung: () => <Page bg="#f6f1e7" fg="#101c33" font={serif}>
    <Bar brand="Keller Treuhand" brandStyle={{ fontWeight: 400, fontSize: 21 }} links={["Treuhand", "Steuern", "Lohn"]} cta="Gespräch vereinbaren" ctaStyle={{ background: "#101c33", color: "#f6f1e7" }} className="mx-[4cqw] !px-0 border-b border-[#101c33]" />
    <div className="flex flex-1 flex-col justify-between gap-10 px-[4cqw] py-[4cqw]">
      <h2 className="max-w-[17ch]" style={h("clamp(40px,6.8cqw,100px)", { fontWeight: 400, lineHeight: 1.04 })}>Zahlen in Ordnung. <em style={{ color: "#8c6d2f" }}>Kopf frei.</em></h2>
      <div className="grid grid-cols-3 gap-[3cqw] @max-3xl:grid-cols-1">{[["Buchhaltung", "Laufend geführt und verständlich erklärt."], ["Steuern", "Für Firmen und Privatpersonen."], ["Lohnwesen", "Abrechnungen und Jahresmeldungen."]].map(([a, b], i) => <div key={a} className="border-t-2 border-[#101c33] pt-4"><div className="text-[13px] text-[#8c6d2f]">§ {i + 1}</div><div className="my-1 text-[24px]">{a}</div><p className="text-[14px] opacity-75">{b}</p></div>)}</div>
    </div>
  </Page>,

  startup: () => <Page bg="#ee5a31" fg="#190b05">
    <Bar brand="rohstoff*" brandStyle={{ fontWeight: 900, fontSize: 22 }} links={["Shop", "Abo", "Rösterei"]} cta="Warenkorb (2)" ctaStyle={{ background: "#190b05", color: "#fff", borderRadius: 99 }} />
    <div className="flex flex-1 flex-col justify-between gap-8 px-[4cqw] pb-[4cqw]">
      <h2 className="lowercase" style={h("clamp(54px,13cqw,196px)", { fontWeight: 800, letterSpacing: "-.065em", lineHeight: .86 })}>kaffee<br />ohne umweg.</h2>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#190b05] pt-5"><span className="text-[16px]">Frisch geröstet, direkt verschickt.</span><Btn style={{ background: "#ffe9d6", borderRadius: 99 }}>Röstung wählen — CHF 16.50</Btn></div>
    </div>
  </Page>,
};

export function Mock({ id }: { id: DesignId }) { return <>{mocks[id]()}</>; }
