// Absichtlich veraltete Gegenstücke für den Vorher-Nachher-Vergleich.
export type OldId = "garage" | "restaurant" | "elektro";
const data: Record<OldId, { name: string; slogan: string; bg: string; head: string; menu: string[]; text: string; items: string[] }> = {
  garage: { name: "Garage Muster AG", slogan: "*** Ihr Partner rund ums Auto ***", bg: "#c0c0c0", head: "linear-gradient(#0000a0,#3a6ee8)", menu: ["HOME", "Occasionen", "Werkstatt", "Gästebuch", "Links"], text: "Herzlich Willkommen auf unserer neuen Homepage!!! Wir freuen uns, dass Sie den Weg zu uns gefunden haben. Diese Seite befindet sich noch im Aufbau.", items: ["Reifenwechsel", "Ölservice", "Occasionen", "Carrosserie"] },
  restaurant: { name: "Restaurant Muster-Stube", slogan: "~ Gutbürgerliche Küche ~", bg: "#f5e6b8", head: "linear-gradient(#6b0000,#b22222)", menu: ["Startseite", "Speisekarte (PDF)", "Fotos", "Anfahrt", "Impressum"], text: "Liebe Gäste, schön dass Sie hier sind!! Unsere Speisekarte können Sie als PDF herunterladen (4,8 MB). Reservationen nur telefonisch.", items: ["Tagesmenü", "Säli für Anlässe", "Kegelbahn", "Betriebsferien"] },
  elektro: { name: "Elektro Muster GmbH", slogan: ">> Alles was Strom hat <<", bg: "#ffffcc", head: "linear-gradient(#006400,#32a032)", menu: ["Home", "Firma", "Dienstleistungen", "Download", "Kontakt"], text: "Willkommen bei der Elektro Muster GmbH. Für eine optimale Darstellung empfehlen wir eine Bildschirmauflösung von 1024 x 768 Pixel.", items: ["Installationen", "Reparaturen", "Telefonanlagen", "Antennenbau"] },
};
const bevel = { border: "3px outset #ddd", background: "#d4d0c8" } as const;

export function OldSite({ id }: { id: OldId }) {
  const d = data[id];
  return <div className="h-full w-full overflow-hidden text-black" style={{ background: d.bg, fontFamily: "'Times New Roman', serif" }}>
    <div className="mx-auto w-[900px] pt-2">
      <div className="p-4 text-center" style={{ background: d.head, border: "4px ridge #999" }}>
        <div style={{ fontFamily: "'Comic Sans MS', cursive", fontSize: 44, color: "#ffff00", textShadow: "3px 3px #000" }}>{d.name}</div>
        <div style={{ color: "#fff", fontSize: 18 }}><i>{d.slogan}</i></div>
      </div>
      <div className="flex justify-center gap-1 py-1" style={{ fontFamily: "Arial", fontSize: 13 }}>{d.menu.map((m) => <span key={m} className="px-3 py-1" style={bevel}>{m}</span>)}</div>
      <div className="bg-[#000] py-1 text-center text-[15px] text-[#0f0]">+++ NEU: Jetzt auch im Internet! +++ NEU +++</div>
      <div className="mt-2 flex gap-2">
        <div className="w-[170px] shrink-0 bg-[#e8e8e8] p-2 text-[15px]" style={{ border: "2px inset #fff" }}><b>Navigation</b>{d.items.map((i) => <div key={i} className="text-[#00c] underline">» {i}</div>)}<div className="mt-4 border border-black bg-white p-1 text-center text-[12px]">Besucher<br /><span className="bg-black px-1 font-mono text-[#0f0]">004217</span></div></div>
        <div className="flex-1 bg-white p-4" style={{ border: "2px solid #000" }}>
          <div className="text-center text-[26px] font-bold text-[#c00] underline">Herzlich Willkommen!</div>
          <p className="my-3 text-[17px]">{d.text}</p>
          <div className="float-right ml-3 flex h-[130px] w-[190px] items-center justify-center bg-[#ddd] text-[13px]" style={{ border: "2px inset #bbb" }}>[ Bild wird geladen... ]</div>
          <table className="text-[15px]" style={{ borderCollapse: "separate", border: "2px outset #999" }}><tbody>{d.items.map((i) => <tr key={i}><td className="border border-[#999] bg-[#eee] px-3 py-1">{i}</td><td className="border border-[#999] px-3 py-1 text-[#00c] underline">mehr Infos hier klicken</td></tr>)}</tbody></table>
        </div>
      </div>
      <div className="py-3 text-center text-[12px]">© 2008 · Optimiert für Internet Explorer · <span className="text-[#00c] underline">Seite weiterempfehlen</span></div>
    </div>
  </div>;
}
