"use client";
import Image from "next/image";
import { useState } from "react";
import { Cta, Title } from "./fx";

const items = [
  ["Neue Websites", "Individuell entworfen und entwickelt, vom ersten Gedanken bis zum Start.", "immobilien-2"],
  ["Website-Redesign", "Veraltete Auftritte neu gedacht, ohne Bewährtes zu verlieren.", "bau-1"],
  ["Mobile Optimierung", "Auf dem Smartphone eigenständig gestaltet, nicht bloss verkleinert.", "coiffeur-1"],
  ["Suchmaschinen-Optimierung", "Saubere Technik, klare Inhalte und Seiten, die gefunden werden können.", "bau-2"],
  ["Landingpages", "Eine Seite, ein Ziel: aus Besuchern Anfragen machen.", "garage-2"],
  ["Online-Shops", "Sortiment, Warenkorb und Kasse ohne Umwege.", "restaurant-2"],
  ["Performance und Wartung", "Schnelle Ladezeiten und Betreuung auch nach der Veröffentlichung.", "elektro-2"],
  ["Individuelle digitale Lösungen", "Buchungen, Konfiguratoren, Anfragewege: was dein Betrieb wirklich braucht.", "garten-1"],
];

export function Services() {
  const [active, setActive] = useState(0);
  return <section id="leistungen" className="section light"><div className="wrap">
    <div className="grid12 items-end gap-y-8">
      <p className="eyebrow col-span-12 justify-self-start text-stone">Leistungen</p>
      <Title className="col-span-12 lg:col-span-8">Gestaltung, die für dein Geschäft *arbeitet.*</Title>
      <p className="lead col-span-12 text-stone lg:col-span-4">Neue Homepage oder Redesign, für KMU und grosse Unternehmen jeder Branche. Alles aus einer Hand.</p>
    </div>
    <div data-line className="mt-16 h-px bg-ink" />
    <div className="grid12">
      <div className="col-span-5 hidden lg:block"><div className="sticky top-28 mt-10">
        <div className="relative aspect-[4/5] max-h-[calc(100svh-9rem)] w-full overflow-hidden bg-ink">
          {items.map(([t, , img], i) => <div key={t} className="absolute inset-0 transition-[clip-path] duration-1000 ease-lux" style={{ clipPath: i <= active ? "inset(0% 0 0 0)" : "inset(100% 0 0 0)" }}>
            <Image src={`/fotos/${img}.jpg`} alt="" fill sizes="40vw" className="object-cover transition-transform duration-[1500ms] ease-lux" style={{ transform: i === active ? "scale(1)" : "scale(1.14)" }} />
          </div>)}
          <span className="absolute bottom-5 left-5 font-accent text-7xl italic text-paper mix-blend-difference" aria-hidden>{String(active + 1).padStart(2, "0")}</span>
        </div>
      </div></div>
      <div className="col-span-12 lg:col-span-6 lg:col-start-7">
        <ul>{items.map(([t, text, img], i) => <li key={t} onPointerEnter={() => setActive(i)} className="group border-b border-line py-9 lg:py-14"
          ref={(el) => { if (!el) return; const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setActive(i); }, { rootMargin: "-50% 0px -50% 0px" }); io.observe(el); return () => io.disconnect(); }}>
          <div data-wipe className="relative mb-6 aspect-[16/9] overflow-hidden lg:hidden"><Image src={`/fotos/${img}.jpg`} alt="" fill sizes="(max-width: 1023px) 100vw, 1px" className="object-cover" /></div>
          <div className="flex gap-5 sm:gap-8">
            <span className={`pt-2 text-sm tabular-nums transition-colors duration-300 ${active === i ? "text-stone lg:text-blue" : "text-stone"}`}>{String(i + 1).padStart(2, "0")}</span>
            <div className="min-w-0 transition-transform duration-500 ease-lux group-hover:translate-x-2">
              <h3 className={`hyphens-auto break-words text-3xl font-[450] tracking-[-.035em] transition-colors duration-500 sm:text-[2.6rem] sm:leading-[1.05] ${active === i ? "" : "lg:text-[#8a877f]"}`}>{t}</h3>
              <p className="mt-3 max-w-md text-stone">{text}</p>
            </div>
          </div>
        </li>)}</ul>
        <div className="mt-12"><Cta href="/#kontakt">Kostenloses Erstgespräch</Cta></div>
      </div>
    </div>
  </div></section>;
}
