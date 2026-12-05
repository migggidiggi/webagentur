"use client";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useState, type KeyboardEvent } from "react";
import { industries, projects } from "@/config/content";
import { Mock } from "./designs/mocks";
import { Laptop, Phone } from "./Stage";
import { Cta, Title } from "./fx";

export function Industries() {
  const [i, setI] = useState(0);
  const x = industries[i];
  const demo = projects.some((p) => p.id === x.id);
  const keys = (e: KeyboardEvent) => {
    const d = ["ArrowDown", "ArrowRight"].includes(e.key) ? 1 : ["ArrowUp", "ArrowLeft"].includes(e.key) ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + industries.length) % industries.length;
    setI(n); document.getElementById(`tab-${industries[n].id}`)?.focus();
  };
  return <section id="branchen" className="section bg-coal"><div className="wrap">
    <div className="grid12 items-end gap-y-8">
      <p className="eyebrow col-span-12 justify-self-start text-silver">Branchen</p>
      <Title className="col-span-12 lg:col-span-8">Jede Branche spricht ihre *eigene* Sprache.</Title>
      <p className="lead col-span-12 text-mute lg:col-span-4">Wir verkaufen keine Standardvorlagen. Wähle eine Branche und sieh, wie sich Schrift, Farben und Aufbau ändern.</p>
    </div>
    <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[19rem_minmax(0,1fr)]">
      <div role="tablist" aria-label="Branchen" onKeyDown={keys} className="grid grid-cols-2 gap-x-4 self-start lg:grid-cols-1">
        {industries.map((b, n) => <button key={b.id} id={`tab-${b.id}`} role="tab" type="button" aria-selected={n === i} aria-controls="branche-panel" tabIndex={n === i ? 0 : -1} onClick={() => setI(n)}
          className="group flex min-h-12 min-w-0 items-center gap-3 border-b border-line py-2.5 text-left text-sm text-mute transition-colors hover:text-paper aria-selected:border-paper aria-selected:text-paper sm:text-base">
          <span className="h-px w-0 shrink-0 bg-blue transition-all duration-500 ease-lux group-aria-selected:w-6" /><span className="min-w-0 break-words">{b.name.replace(/(?=firmen|unternehmen)|(?<=Elektro)/g, "\u00AD")}</span></button>)}
      </div>
      <div id="branche-panel" role="tabpanel" aria-labelledby={`tab-${x.id}`} className="min-w-0">
        <AnimatePresence mode="wait" initial={false}><motion.div key={x.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .3 }}>
          <div className="relative pb-10 pr-[6%]"><Laptop><Mock id={x.id} /></Laptop><Phone className="absolute bottom-0 right-0 w-[23%]"><Mock id={x.id} /></Phone></div>
          <dl className="mt-8 grid gap-6 border-t border-line pt-6 sm:grid-cols-3">
            <div><dt className="text-sm text-mute">Schrift</dt><dd className="mt-1">{x.type}</dd></div>
            <div><dt className="text-sm text-mute">Gestaltungsidee</dt><dd className="mt-1">{x.idea}</dd></div>
            <div><dt className="text-sm text-mute">Farben</dt><dd className="mt-2 flex">{x.colors.map((c) => <span key={c} title={c} className="h-8 w-12 border border-line" style={{ background: c }} />)}</dd></div>
          </dl>
          <div className="mt-8 flex flex-wrap items-center gap-5"><Cta href={demo ? `/demo/${x.id}` : "/#kontakt"}>{demo ? "Demo-Website öffnen" : "Für meine Branche anfragen"}</Cta><span className="text-sm text-mute">Designkonzept · «{x.brand}» ist erfunden</span></div>
        </motion.div></AnimatePresence>
      </div>
    </div>
    <p className="mt-12 text-mute">Deine Branche fehlt? <Link href="/#kontakt" className="link text-paper">Wir gestalten auch dafür.</Link></p>
  </div></section>;
}
