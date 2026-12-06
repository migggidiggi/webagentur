"use client";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Plus } from "lucide-react";
import { chf, packages, priceNote, redesign } from "@/config/pricing";
import { faq, process, reasons } from "@/config/content";
import { useMotion } from "./Motion";
import { Cta, Title } from "./fx";

export function Pricing() {
  return <section id="preise" className="section light"><div className="wrap">
    <div className="grid12 items-end gap-y-8">
      <p className="eyebrow col-span-12 justify-self-start text-stone">Preise</p>
      <Title className="col-span-12 lg:col-span-8">Klare Preise, *fair* gerechnet.</Title>
      <p className="lead col-span-12 text-stone lg:col-span-4">Günstige professionelle Website oder umfangreicher Auftritt: Du weisst vorab, woran du bist.</p>
    </div>
    <div data-line className="mt-16 h-px bg-ink" />
    <div data-stagger className="grid lg:grid-cols-3">{packages.map((p) => <div key={p.name} className={`flex flex-col py-10 lg:px-9 ${p.featured ? "-mx-5 bg-ink px-5 text-paper [--color-line:#f2f0eb1f] lg:mx-0 lg:-mt-5 lg:pt-[3.75rem]" : "border-b border-line lg:border-b-0 lg:[&:first-child]:pl-0 lg:[&:last-child]:pr-0"}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-2"><h3 className="text-2xl font-medium">{p.name}</h3>{p.featured && <span className="accent text-lg text-silver">unser Vorschlag für KMU</span>}</div>
      <p className={`mt-2 ${p.featured ? "text-mute" : "text-stone"}`}>{p.line}</p>
      <p className="mt-10 flex items-baseline gap-3 whitespace-nowrap"><span className="accent text-2xl">ab</span><span className="text-[clamp(2.8rem,4.6vw,4.4rem)] font-[450] leading-none tracking-[-.05em]">{chf(p.price)}</span></p>
      <ul className="my-10 flex-1">{p.features.map((f) => <li key={f} className="flex gap-4 border-t border-line py-3.5"><span className={`mt-[.7em] h-px w-4 shrink-0 ${p.featured ? "bg-blue" : "bg-ink"}`} />{f}</li>)}</ul>
      <Cta href="/#kontakt" variant={p.featured ? "" : "btn-line"}>{p.name} anfragen</Cta>
    </div>)}</div>
    <div className="grid12 items-center gap-y-6 border-y border-line py-10">
      <h3 className="col-span-12 text-3xl font-[450] tracking-[-.035em] lg:col-span-4">{redesign.name} <span className="accent block text-stone">{redesign.price}</span></h3>
      <p className="col-span-12 text-stone lg:col-span-4">{redesign.line}</p>
      <div className="col-span-12 lg:col-span-4 lg:justify-self-end"><Cta href="/#analyse" variant="btn-line" className="max-sm:w-full">Redesign prüfen lassen</Cta></div>
    </div>
    <p className="mt-6 max-w-2xl text-sm text-stone">{priceNote}</p>
  </div></section>;
}

export function Band() {
  return <section aria-labelledby="entwurf" className="relative isolate flex min-h-[100svh] items-end overflow-hidden py-16">
    <div data-speed="9" className="absolute -inset-y-[10%] inset-x-0 -z-10"><Image src="/fotos/restaurant-2.jpg" alt="Sauce wird auf einen angerichteten Teller gegossen" fill sizes="100vw" className="object-cover" /></div>
    <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#080808d9,#08080855_60%,#08080833),linear-gradient(transparent_45%,#080808e6)]" />
    <div className="wrap grid12 items-end gap-y-8">
      <p className="eyebrow col-span-12 justify-self-start">Kostenloser Designentwurf</p>
      <h2 id="entwurf" className="col-span-12 text-[clamp(2.6rem,7vw,7rem)] font-[450] leading-[1] tracking-[-.05em] lg:col-span-8">Erst sehen. <em className="accent">Dann</em> entscheiden.</h2>
      <div className="col-span-12 lg:col-span-4"><p className="lead text-silver">Du bekommst einen ersten Entwurf für deine Startseite, kostenlos und unverbindlich.</p><div className="mt-8"><Cta href="/#kontakt" variant="btn-light" className="max-sm:w-full">Kostenlosen Designentwurf anfragen</Cta></div></div>
    </div>
  </section>;
}

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { on } = useMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 65%"] });
  const clip = useTransform(scrollYProgress, (v) => `inset(0 0 ${(1 - v) * 100}% 0)`);
  const path = "M50 0 C 50 60, 8 60, 8 120 S 92 180, 92 240 S 8 300, 8 360 S 92 420, 92 480 S 50 560, 50 600";
  return <section id="ablauf" className="section"><div className="wrap">
    <div className="grid12 items-end gap-y-8">
      <p className="eyebrow col-span-12 justify-self-start text-silver">Ablauf</p>
      <Title className="col-span-12 lg:col-span-8">In sechs Schritten *online.*</Title>
      <p className="lead col-span-12 text-mute lg:col-span-4">Unkompliziert und transparent: Du weisst jederzeit, was als Nächstes passiert.</p>
    </div>
    <div ref={ref} className="relative mt-20">
      <div aria-hidden className="absolute inset-y-0 left-1/2 hidden w-56 -translate-x-1/2 md:block">
        {[false, true].map((drawn) => <motion.svg key={String(drawn)} className="absolute inset-0 size-full" viewBox="0 0 100 600" preserveAspectRatio="none" fill="none" style={drawn && on ? { clipPath: clip } : undefined}>
          <path d={path} vectorEffect="non-scaling-stroke" strokeWidth={drawn ? 1.5 : 1} stroke={drawn ? "#f2f0eb" : "#f2f0eb1f"} /></motion.svg>)}
      </div>
      <ol>{process.map(([t, d], i) => <li key={t} className="relative grid border-t border-line py-10 md:min-h-56 md:grid-cols-2 md:gap-72">
        <div data-stagger className={i % 2 ? "md:col-start-2" : "md:text-right"}><span className="accent block text-6xl text-silver sm:text-8xl">{String(i + 1).padStart(2, "0")}</span><h3 className="mt-2 text-3xl font-[450] tracking-[-.035em]">{t}</h3><p className={`mt-3 max-w-sm text-mute ${i % 2 ? "" : "md:ml-auto"}`}>{d}</p></div>
      </li>)}</ol>
    </div>
    <div className="mt-12 flex justify-center"><Cta href="/#kontakt">Erstgespräch anfragen</Cta></div>
  </div></section>;
}

export function Why() {
  return <section id="ueber-uns" className="section light"><div className="wrap">
    <div className="grid12 gap-y-10">
      <p className="eyebrow col-span-12 justify-self-start text-stone">Über uns</p>
      <Title className="col-span-12 lg:col-span-10">Warum wir? Weil du in *keine* Vorlage passen musst.</Title>
      <div data-wipe className="relative col-span-12 aspect-[4/5] overflow-hidden sm:col-span-7 lg:col-span-5 lg:mt-10"><div data-speed="7" className="absolute -inset-y-[10%] inset-x-0"><Image src="/fotos/garten-1.jpg" alt="Sorgfältig gesetzte Steinstufen in einem Garten" fill sizes="(max-width: 1023px) 100vw, 40vw" className="object-cover" /></div></div>
      <div className="col-span-12 self-end lg:col-span-6 lg:col-start-7"><p className="text-[clamp(1.35rem,2.4vw,2.2rem)] leading-snug tracking-[-.02em]">Wir sind eine Webagentur aus der Schweiz für Betriebe jeder Grösse, vom Coiffeursalon bis zum Bauunternehmen. <em className="accent">Wir hören zuerst zu</em> und gestalten danach.</p><p className="lead mt-6 text-stone">Du hast eine Ansprechperson, bekommst verständliche Antworten und bezahlst nur, was dein Auftritt wirklich braucht.</p><div className="mt-8"><Cta href="/ueber-uns" variant="btn-line">Mehr über uns</Cta></div></div>
    </div>
    <ul data-rows className="mt-24 border-t border-ink">{reasons.map(([t, d]) => <li key={t} className="grid12 items-baseline gap-y-2 border-b border-line py-7"><h3 className="col-span-12 text-2xl font-[450] tracking-[-.03em] sm:text-4xl md:col-span-6">{t}</h3><p className="col-span-12 text-stone md:col-span-5 md:col-start-8">{d}</p></li>)}</ul>
  </div></section>;
}

export function Faq() {
  return <section id="fragen" className="section"><div className="wrap grid12 gap-y-12">
    <h2 className="col-span-12 text-4xl font-[450] leading-[1.04] tracking-[-.04em] sm:text-5xl lg:col-span-4">Website erstellen lassen: <em className="accent">häufige Fragen</em></h2>
    <div data-rows className="col-span-12 border-t border-line lg:col-span-7 lg:col-start-6">{faq.map(([q, a]) => <details key={q} className="group border-b border-line"><summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-7 text-lg sm:text-2xl sm:tracking-[-.02em] [&::-webkit-details-marker]:hidden">{q}<Plus strokeWidth={1.25} className="shrink-0 text-silver transition-transform duration-500 ease-lux group-open:rotate-45" /></summary><p className="max-w-xl pb-8 pr-10 text-mute">{a}</p></details>)}</div>
  </div></section>;
}
