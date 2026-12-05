"use client";
import { animate, useInView } from "motion/react";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { useMotion } from "./Motion";
import { MoveHorizontal } from "lucide-react";
import { Mock } from "./designs/mocks";
import { OldSite, type OldId } from "./designs/old";
import { Stage } from "./Stage";
import { Title } from "./fx";

const examples: { id: OldId; name: string; changes: [string, string][] }[] = [
  { id: "garage", name: "Autogarage", changes: [["Blinkende Hinweise und Besucherzähler", "Ein klares Versprechen und die Probefahrt-Anfrage"], ["Alles gleich laut", "Das Fahrzeug steht im Mittelpunkt"]] },
  { id: "restaurant", name: "Restaurant", changes: [["Speisekarte als schwere PDF-Datei", "Karte direkt auf der Seite"], ["Reservieren nur per Telefon", "Reservieren mit einem Knopf, jederzeit"]] },
  { id: "elektro", name: "Elektrofirma", changes: [["Für eine feste Bildschirmgrösse gebaut", "Passt sich jedem Gerät an"], ["Kontakt versteckt im Menü", "Notfallkontakt immer oben rechts"]] },
];

export function Compare() {
  const [i, setI] = useState(0);
  const [pos, setPos] = useState(36);
  const [narrow, setNarrow] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => { const m = matchMedia("(max-width: 700px)"); const f = () => setNarrow(m.matches); f(); m.addEventListener("change", f); return () => m.removeEventListener("change", f); }, []);
  const { on } = useMotion();
  const seen = useInView(box, { once: true, amount: 0.6 });
  const demo = useRef<{ stop: () => void }>(null);
  useEffect(() => {
    if (!on || !seen) return;
    demo.current = animate(36, [36, 82, 18, 50], { duration: 3.2, ease: "easeInOut", onUpdate: setPos });
    return () => demo.current?.stop();
  }, [on, seen, i]);
  const e = examples[i];
  const [w, h] = narrow ? [390, 620] : [1200, 700];
  const drag = (ev: PointerEvent) => { const r = box.current!.getBoundingClientRect(); setPos(Math.min(100, Math.max(0, ((ev.clientX - r.left) / r.width) * 100))); };

  return <section id="vergleich" className="section"><div className="wrap">
    <div className="grid12 items-end gap-y-8"><p className="eyebrow col-span-12 justify-self-start text-silver">Vergleich</p><Title className="col-span-12 lg:col-span-8">Vorher. Nachher. *Selbst* vergleichen.</Title><p className="lead col-span-12 text-mute lg:col-span-4">Ziehe den Regler und sieh, was ein Website-Redesign verändert.</p></div>
    <div className="mt-12 flex flex-wrap gap-2" role="group" aria-label="Beispiel wählen">{examples.map((x, n) => <button key={x.id} type="button" aria-pressed={n === i} onClick={() => { setI(n); setPos(36); }} className="min-h-11 rounded-full border border-line px-5 text-sm transition-colors hover:border-paper aria-pressed:border-paper aria-pressed:bg-paper aria-pressed:text-ink">{x.name}</button>)}</div>
    <div ref={box} className="relative mt-8 cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-lg border border-white/20 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-blue-soft"
      onKeyDown={() => demo.current?.stop()}
      onPointerDown={(ev) => { demo.current?.stop(); ev.currentTarget.setPointerCapture(ev.pointerId); drag(ev); }} onPointerMove={(ev) => ev.currentTarget.hasPointerCapture(ev.pointerId) && drag(ev)}>
      <Stage key={`n${e.id}${w}`} width={w} height={h}><Mock id={e.id} /></Stage>
      {/* Die alte Seite ist nicht responsiv: auf dem Handy wird sie einfach verkleinert, wie früher. */}
      <div className="absolute inset-0 bg-[#c0c0c0]" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}><Stage key={`o${e.id}${w}`} width={940} height={Math.round((940 * h) / w)} className="h-full"><OldSite id={e.id} /></Stage></div>
      <span className="pointer-events-none absolute bottom-3 left-3 bg-ink px-3 py-1.5 text-sm font-semibold" style={{ opacity: pos > 16 ? 1 : 0 }}>Vorher</span>
      <span className="pointer-events-none absolute bottom-3 right-3 bg-paper px-3 py-1.5 text-sm font-semibold text-ink" style={{ opacity: pos < 84 ? 1 : 0 }}>Nachher</span>
      <div className="pointer-events-none absolute inset-y-0 w-px -translate-x-1/2 bg-paper" style={{ left: `${pos}%` }}><span className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-blue text-white shadow-[0_10px_30px_-8px_#000]"><MoveHorizontal /></span></div>
      <input type="range" min={0} max={100} value={Math.round(pos)} onChange={(ev) => setPos(+ev.target.value)} aria-label="Vergleichsregler: links die alte, rechts die neue Website" aria-valuetext={`${Math.round(pos)} Prozent alte Website sichtbar`} className="pointer-events-none absolute inset-x-0 bottom-0 h-1 w-full opacity-0" />
    </div>
    <ul className="mt-8 grid gap-x-10 md:grid-cols-2">{e.changes.map(([a, b]) => <li key={a} className="border-t border-line py-5"><span className="text-mute line-through">{a}</span><span className="mt-1 block text-lg">{b}</span></li>)}</ul>
    <p className="text-sm text-mute">Beide Versionen sind Designkonzepte mit erfundenen Firmen.</p>
  </div></section>;
}
