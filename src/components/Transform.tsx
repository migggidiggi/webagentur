"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Mock } from "./designs/mocks";
import { useMotion } from "./Motion";
import { Phone } from "./Stage";
import { Title } from "./fx";

const steps = ["Farbgebung", "Bilder", "Typografie", "Navigation", "Layout", "Buttons", "Mobile Darstellung"];
const serif = "var(--f-serif), Georgia, serif";
const comic = "'Comic Sans MS', cursive";

// Zwei Bühnen: Desktop und Smartphone, jede mit eigenen Start- und Zielpositionen.
const frames = {
  wide: { w: 1200, h: 680,
    head: [{ left: 150, top: 14, width: 900, height: 120 }, { left: 0, top: 0, width: 1200, height: 90 }],
    brand: [{ left: 150, top: 44, width: 900 }, { left: 48, top: 30, width: 400 }],
    nav: [{ left: 250, top: 146, width: 700 }, { left: 700, top: 32, width: 452 }],
    photo: [{ left: 800, top: 300, width: 230, height: 150 }, { left: 0, top: 0, width: 1200, height: 680 }],
    title: [{ left: 360, top: 215, width: 420, fontSize: 30 }, { left: 48, top: 300, width: 640, fontSize: 86 }],
    text: [{ left: 360, top: 305, width: 400, fontSize: 18 }, { left: 52, top: 505, width: 440, fontSize: 18 }],
    cta: [{ left: 360, top: 450 }, { left: 52, top: 580 }],
    phone: { left: 940, top: 230, width: 210 } },
  narrow: { w: 400, h: 600,
    head: [{ left: 10, top: 10, width: 380, height: 96 }, { left: 0, top: 0, width: 400, height: 70 }],
    brand: [{ left: 10, top: 40, width: 380 }, { left: 20, top: 24, width: 260 }],
    nav: [{ left: 20, top: 116, width: 360 }, { left: 20, top: 74, width: 360 }],
    photo: [{ left: 120, top: 400, width: 160, height: 105 }, { left: 0, top: 0, width: 400, height: 600 }],
    title: [{ left: 30, top: 190, width: 340, fontSize: 24 }, { left: 22, top: 330, width: 360, fontSize: 48 }],
    text: [{ left: 30, top: 250, width: 340, fontSize: 15 }, { left: 22, top: 448, width: 340, fontSize: 15 }],
    cta: [{ left: 30, top: 340 }, { left: 22, top: 522 }],
    phone: { left: 276, top: 112, width: 106 } },
};

function Board({ narrow, done }: { narrow: boolean; done: boolean }) {
  const f = frames[narrow ? "narrow" : "wide"];
  const at = (k: "head" | "brand" | "nav" | "photo" | "title" | "text" | "cta"): CSSProperties => ({ position: "absolute", ...f[k][done ? 1 : 0] });
  const old = { opacity: done ? 0 : 1 }, neu = { opacity: done ? 1 : 0 };
  return <div className="tf-bg relative overflow-hidden text-left" style={{ width: f.w, height: f.h, background: done ? "#08090b" : "#c0c0c0" }}>
    <div className="tf-photo overflow-hidden" style={at("photo")}><Image src="/fotos/garage-2.jpg" alt="" fill sizes="(max-width: 700px) 100vw, 1200px" className="tf-img object-cover" style={{ filter: done ? "none" : "saturate(.25) contrast(.7) blur(2px)" }} />
      <div className="tf-shade absolute inset-0 bg-[linear-gradient(90deg,#08090bf2,#08090b80_45%,transparent_75%),linear-gradient(#08090bcc,transparent_30%,transparent_60%,#08090bd9)]" style={neu} /></div>
    <div className="tf-head" style={at("head")}><div className="tf-old absolute inset-0 border-4 border-[#999] bg-[linear-gradient(#0000a0,#3a6ee8)]" style={old} /></div>
    <div className="tf-brand" style={at("brand")}>
      <div className="tf-old-t absolute inset-x-0 -top-2 text-center text-[#ffff00]" style={{ fontFamily: comic, fontSize: narrow ? 26 : 44, textShadow: "3px 3px #000", ...old }}>Garage Muster AG</div>
      <div className="tf-new-t absolute left-0 top-0 whitespace-nowrap text-[#e9e2d5]" style={{ fontFamily: serif, letterSpacing: ".28em", fontSize: narrow ? 13 : 18, ...neu }}>ATELIER MOTOR</div>
    </div>
    <div className="tf-nav h-8" style={at("nav")}>
      <div className="tf-old-n absolute inset-0 flex justify-center gap-1 text-[13px] text-black" style={{ fontFamily: "Arial", ...old }}>{["HOME", "Occasionen", "Gästebuch", "Links"].map((m) => <span key={m} className="border-[3px] border-[#ddd] bg-[#d4d0c8] px-3 py-0.5 [border-style:outset]">{m}</span>)}</div>
      <div className="tf-new-n absolute inset-0 flex items-center justify-end gap-7 text-[13px] text-[#e9e2d5] max-[700px]:justify-start" style={neu}>{["Fahrzeuge", "Werkstatt", "Showroom"].map((m) => <span key={m}>{m}</span>)}<span className="border border-[#b9a37c] px-4 py-2 text-[#e6d3ac]">Probefahrt</span></div>
    </div>
    <div className="tf-junk absolute inset-x-0 text-black" style={{ top: narrow ? 148 : 182, ...old }}><div className="mx-auto bg-black py-0.5 text-center text-[13px] text-[#0f0]" style={{ width: narrow ? 360 : 900 }}>+++ NEU: Jetzt auch im Internet! +++</div></div>
    {!narrow && <div className="tf-junk absolute left-[150px] top-[212px] w-[180px] border-2 border-white bg-[#e8e8e8] p-3 text-[15px] text-black [border-style:inset]" style={{ fontFamily: "Times New Roman", ...old }}><b>Navigation</b>{["Reifenwechsel", "Ölservice", "Occasionen", "Carrosserie"].map((m) => <div key={m} className="text-[#00c] underline">» {m}</div>)}<div className="mt-4 border border-black bg-white p-1 text-center text-xs">Besucher<br /><span className="bg-black px-1 font-mono text-[#0f0]">004217</span></div></div>}
    <div className="tf-title leading-[1.02]" style={{ ...at("title"), height: "2.2em" }}>
      <div className="tf-old-h absolute inset-x-0 top-0 text-center font-bold text-[#c00] underline" style={{ fontFamily: "Times New Roman", ...old }}>Herzlich Willkommen!</div>
      <div className="tf-new-h absolute inset-x-0 top-0 text-[#e9e2d5]" style={{ fontFamily: serif, ...neu }}>Fahrkultur, die man <em className="text-[#d9bc8a]">spürt.</em></div>
    </div>
    <div className="tf-text leading-snug" style={at("text")}>
      <div className="tf-old-p absolute text-black" style={{ fontFamily: "Times New Roman", ...old }}>Wir freuen uns, dass Sie den Weg auf unsere Homepage gefunden haben!! Diese Seite ist noch im Aufbau.</div>
      <div className="tf-new-p absolute text-[#e9e2d5]" style={neu}>Ausgesuchte Occasionen und eigene Werkstatt.</div>
    </div>
    <div className="tf-cta h-12 w-56" style={at("cta")}>
      <span className="tf-old-c absolute left-0 top-0 text-[#00c] underline" style={{ fontFamily: "Times New Roman", ...old }}>mehr Infos hier klicken</span>
      <span className="tf-new-c absolute left-0 top-0 inline-block bg-[#e9e2d5] px-6 py-3 text-[14px] font-semibold text-[#08090b]" style={neu}>Bestand ansehen →</span>
    </div>
    <div className="tf-phone absolute drop-shadow-2xl" style={{ ...f.phone, ...neu }}><Phone><Mock id="garage" /></Phone></div>
  </div>;
}

/** Beim Scrollen verwandelt sich die alte Website Schritt für Schritt in die neue. */
export function Transform() {
  const { on } = useMotion();
  const ref = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [narrow, setNarrow] = useState(false);
  const [scale, setScale] = useState(0.3);
  const [step, setStep] = useState(0);
  useEffect(() => {
    const m = matchMedia("(max-width: 700px)"); const f = () => setNarrow(m.matches); f(); m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);
  useEffect(() => {
    const el = box.current; if (!el) return;
    const s = frames[narrow ? "narrow" : "wide"];
    const ro = new ResizeObserver(() => setScale(Math.min(el.clientWidth / s.w, el.clientHeight / s.h)));
    ro.observe(el); return () => ro.disconnect();
  }, [narrow, on]);
  useEffect(() => {
    if (!on || !ref.current) return;
    const f = frames[narrow ? "narrow" : "wide"];
    const ctx = gsap.context(() => {
      const t = gsap.timeline({ defaults: { duration: 0.9, ease: "power3.inOut" }, scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom bottom", scrub: 0.5, onUpdate: (s) => setStep(Math.min(6, Math.floor(s.progress * 7.4))) } });
      const swap = (a: string, b: string, at: number) => { t.to(a, { opacity: 0, duration: 0.45 }, at); t.fromTo(b, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.55 }, at + 0.35); };
      const move = (k: "head" | "brand" | "nav" | "photo" | "title" | "text" | "cta", at: number) => t.fromTo(`.tf-${k}`, f[k][0], { ...f[k][1], immediateRender: false }, at);
      t.to(".tf-bg", { backgroundColor: "#08090b" }, 0).to(".tf-head > .tf-old, .tf-junk", { opacity: 0 }, 0.2);
      t.to(".tf-img", { filter: "saturate(1) contrast(1) blur(0px)" }, 1); move("photo", 1.2); t.to(".tf-shade", { opacity: 1 }, 1.5);
      swap(".tf-old-t", ".tf-new-t", 2); swap(".tf-old-h", ".tf-new-h", 2.1); swap(".tf-old-p", ".tf-new-p", 2.2);
      swap(".tf-old-n", ".tf-new-n", 3); move("nav", 3); move("head", 3); move("brand", 3);
      t.to(".tf-old-p", { color: "#e9e2d5" }, 0).to(".tf-old-h, .tf-old-c", { color: "#d9bc8a" }, 0);
      move("title", 4); move("text", 4.1); move("cta", 4.1);
      swap(".tf-old-c", ".tf-new-c", 5);
      t.fromTo(".tf-phone", { opacity: 0, y: 120 }, { opacity: 1, y: 0 }, 6).to({}, { duration: 0.5 });
    }, ref);
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [on, narrow]);

  const board = (done: boolean) => <div className="absolute left-1/2 top-1/2 origin-center shadow-[0_50px_120px_-30px_#000]" style={{ transform: `translate(-50%,-50%) scale(${scale})` }}><Board narrow={narrow} done={done} /></div>;
  return <section id="transformation" className="relative bg-coal">
    <div className="wrap grid12 gap-y-8 pb-12 pt-28">
      <p className="eyebrow col-span-12 text-silver">Redesign</p>
      <Title className="col-span-12 lg:col-span-9">Dieselbe Firma. Ein *anderer* Eindruck.</Title>
      <p className="lead col-span-12 text-mute lg:col-span-3">{on ? "Scrolle weiter und sieh zu, wie aus alt neu wird." : "Links alt, rechts neu. Mit eingeschalteten Animationen verwandelt sich die Seite beim Scrollen."}</p>
    </div>
    {on ? <div ref={ref} key={String(narrow)} className="relative h-[420vh]" aria-hidden>
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center gap-5 overflow-hidden pb-6 pt-24">
        <div ref={box} className="wrap relative min-h-0 flex-1">{board(false)}</div>
        <ol className="wrap flex flex-wrap justify-center gap-x-6 gap-y-1 text-sm">{steps.map((s, i) => <li key={s} className={`border-t pt-2 transition-colors duration-300 ${i === step ? "border-blue text-paper" : i < step ? "border-silver/50 text-silver max-sm:hidden" : "border-line text-mute max-sm:hidden"}`}>{s}</li>)}</ol>
      </div>
    </div> : <div className="wrap grid gap-5 pb-20 md:grid-cols-2" aria-hidden>{[false, true].map((done) => <div key={String(done)} ref={done ? box : undefined} className={`relative ${narrow ? "aspect-[400/600]" : "aspect-[1200/680]"}`}>{board(done)}</div>)}</div>}
  </section>;
}
