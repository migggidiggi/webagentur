import type { Metadata } from "next";
import Image from "next/image";
import { Assemble, Count, Cta, Marquee, Title, Words } from "@/components/fx";
import { P } from "@/components/Legal";
import { packages } from "@/config/pricing";
import { process, projects } from "@/config/content";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "Über uns", description: `So arbeitet ${site.name}: persönlich, klar und mit Gestaltung, die zu deinem Betrieb passt.`, alternates: { canonical: "/ueber-uns" } };

const facts: [number, string, string, string][] = [
  [projects.length, "", "Designkonzepte", "Eigene Welten für acht Branchen, jede mit eigener Schrift und eigenem Aufbau."],
  [process.length, "", "Schritte bis online", "Vom Erstgespräch bis zur Veröffentlichung, jederzeit nachvollziehbar."],
  [packages.length, "", "Pakete", "Starter, Business und Premium, mit Preis vor Beginn der Arbeit."],
  [Math.min(...packages.map((p) => p.price)), "ab CHF ", "Einstiegspreis", "Eine saubere Onepage-Website, fair und transparent gerechnet."],
];
const values = [
  ["Klarheit", "Du verstehst, was wir tun, was es kostet und was als Nächstes passiert. Ohne Fachchinesisch."],
  ["Handwerk", "Schrift, Abstände, Tempo: Wir kümmern uns um Details, die man erst bemerkt, wenn sie fehlen."],
  ["Verlässlichkeit", "Wir sagen, was wir können, und liefern, was wir zugesagt haben. Auch nach dem Start."],
];
const how = [
  ["Zuerst dein Betrieb", "Wir beginnen mit deinen Kunden und deinem Ziel, nicht mit einer Vorlage."],
  ["Eine Ansprechperson", "Du erklärst dein Anliegen einmal und sprichst mit der Person, die dein Projekt gestaltet."],
  ["Du siehst es vorher", "Du erhältst einen Entwurf, bevor die Entwicklung beginnt. So entscheidest du mit Blick auf das Ergebnis."],
  ["Schnell und sauber gebaut", "Die Seite funktioniert auf Handy und Computer, lädt zügig und lässt sich später erweitern."],
];

export default function Page() {
  return <main id="inhalt">
    <section className="section pb-16 pt-44"><div className="wrap grid12 gap-y-10">
      <p className="eyebrow col-span-12 justify-self-start text-silver">Über uns</p>
      <Title as="h1" className="col-span-12 !text-[clamp(2.8rem,8.5vw,8.5rem)] lg:col-span-11">Wir hören zuerst zu. *Dann* gestalten wir.</Title>
      <p className="lead col-span-12 text-mute lg:col-span-4 lg:col-start-9">{site.name} ist ein unabhängiges Digitalstudio aus der Schweiz. Wir bauen Websites, die zu einem Betrieb passen, statt in eine Vorlage zu passen.</p>
    </div>
    </section>
    <div data-expand className="relative h-[85svh] min-h-[480px] overflow-hidden"><div data-speed="10" className="absolute -inset-y-[12%] inset-x-0"><Image src="/fotos/immobilien-1.jpg" alt="Hell eingerichteter Wohnraum mit grossen Fenstern" fill sizes="100vw" className="object-cover" priority /></div></div>

    <Marquee items={["Webdesign", "Redesign", "Online-Shops", "Suchmaschinen", "Betreuung"]} />

    <section className="section"><div className="wrap">
      <div className="grid12 items-end gap-y-8"><p className="eyebrow col-span-12 justify-self-start text-silver">In Zahlen</p><Title className="col-span-12 lg:col-span-8">Was du *prüfen* kannst.</Title></div>
      <div data-line className="mt-14 h-px bg-paper/60" />
      <dl data-stagger className="grid sm:grid-cols-2 lg:grid-cols-4">{facts.map(([n, pre, t, d]) => <div key={t} className="border-b border-line py-10 sm:pr-8">
        <dt className="text-sm uppercase tracking-[.2em] text-mute">{t}</dt>
        <dd><span className="mt-6 block text-[clamp(3.4rem,6vw,6rem)] font-[450] leading-none tracking-[-.05em]">{pre && <span className="accent mr-2 text-[.4em] tracking-normal">{pre}</span>}<Count to={n} /></span><span className="mt-4 block text-mute">{d}</span></dd>
      </div>)}</dl>
    </div></section>

    <section className="section light"><div className="wrap grid12 gap-y-10">
      <p className="eyebrow col-span-12 justify-self-start text-stone">Haltung</p>
      <Words className="col-span-12 text-[clamp(2rem,4.6vw,4.4rem)] font-[450] leading-[1.08] tracking-[-.04em] lg:col-span-11">Eine Website ist kein Selbstzweck. Sie soll dir Anfragen bringen, Vertrauen aufbauen und zeigen, was dein Betrieb wirklich kann.</Words>
    </div></section>

    <section className="section"><div className="wrap grid gap-6 lg:grid-cols-2">
      {[["Was uns antreibt", "Ein Auftritt, der Vertrauen weckt, bevor das erste Gespräch stattfindet.", -60], ["Wohin wir wollen", "Websites, die Betriebe jeder Grösse langfristig begleiten und nicht nach zwei Jahren ersetzt werden müssen.", 60]].map(([t, d, x]) =>
        <div key={String(t)} data-slide={x} className="aurora flex min-h-[26rem] flex-col justify-between rounded-3xl border border-line p-8 sm:p-12"><p className="eyebrow">{t}</p><p className="text-[clamp(1.7rem,3vw,2.8rem)] leading-tight tracking-[-.03em]">{d}</p></div>)}
    </div></section>

    <Assemble word={site.name} sub="Ein Name, eine Ansprechperson, ein Ziel: deine Website." />

    <section className="section light overflow-x-clip"><div className="wrap">
      <div className="grid12 items-end gap-y-8"><p className="eyebrow col-span-12 justify-self-start text-stone">Werte</p><Title className="col-span-12 lg:col-span-8">Woran wir uns *halten.*</Title></div>
      <div data-fan className="mt-20 grid gap-6 md:grid-cols-3">{values.map(([t, d], i) => <div key={t} className="flex min-h-80 flex-col justify-between rounded-3xl bg-ink p-8 text-paper [--color-line:#f2f0eb1f]"><span className="accent text-5xl text-silver">{String(i + 1).padStart(2, "0")}</span><div><h3 className="text-3xl font-[450] tracking-[-.03em]">{t}</h3><p className="mt-3 text-mute">{d}</p></div></div>)}</div>
    </div></section>

    <section className="section"><div className="wrap">
      <div className="grid12 items-end gap-y-8"><p className="eyebrow col-span-12 justify-self-start text-silver">Arbeitsweise</p><Title className="col-span-12 lg:col-span-8">Anders als *üblich.*</Title></div>
      <div data-fan className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{how.map(([t, d]) => <div key={t} className="rounded-3xl border border-line bg-coal p-8"><h3 className="text-2xl font-[450] tracking-[-.03em]">{t}</h3><p className="mt-3 text-mute">{d}</p></div>)}</div>
    </div></section>

    <section className="section light"><div className="wrap grid12 gap-y-10">
      <p className="eyebrow col-span-12 justify-self-start text-stone">Eine Botschaft</p>
      <Words className="col-span-12 text-[clamp(1.6rem,3.4vw,3.2rem)] leading-[1.15] tracking-[-.03em] lg:col-span-9">Wir bauen nicht, was gerade Mode ist, sondern was deinen Kunden hilft. Genau darauf arbeiten wir hin, vom ersten Gespräch bis lange nach dem Start.</Words>
      <div className="col-span-12"><p className="text-xl font-medium"><P>[Vor- und Nachname]</P></p><p className="mt-1 text-stone"><P>[Funktion, zum Beispiel Gründung und Gestaltung]</P></p><a href={`mailto:${site.email}`} className="link mt-4 inline-block break-all text-stone">{site.email}</a></div>
    </div></section>

    <section className="section"><div className="wrap grid12 items-end gap-y-8">
      <Title className="col-span-12 !text-[clamp(2.6rem,7vw,7rem)] lg:col-span-8">Lass uns über dein Projekt *reden.*</Title>
      <div className="col-span-12 lg:col-span-4"><p className="lead text-silver">Das Erstgespräch ist kostenlos und unverbindlich.</p><div className="mt-8"><Cta href="/#kontakt" className="max-sm:w-full">Projekt starten</Cta></div></div>
    </div></section>
  </main>;
}
