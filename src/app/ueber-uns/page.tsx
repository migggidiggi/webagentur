import type { Metadata } from "next";
import Image from "next/image";
import { Cta, Title } from "@/components/fx";
import { P } from "@/components/Legal";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "Über uns", description: `So arbeitet ${site.name}: persönlich, klar und mit Gestaltung, die zu deinem Betrieb passt.`, alternates: { canonical: "/ueber-uns" } };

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
    <section className="section pb-0 pt-44"><div className="wrap grid12 gap-y-10">
      <p className="eyebrow col-span-12 justify-self-start text-silver">Über uns</p>
      <Title as="h1" className="col-span-12 !text-[clamp(2.8rem,8vw,8rem)] lg:col-span-10">Wir hören zuerst zu. *Dann* gestalten wir.</Title>
      <p className="lead col-span-12 text-mute lg:col-span-5 lg:col-start-8">{site.name} ist ein unabhängiges Digitalstudio aus der Schweiz. Wir bauen Websites, die zu einem Betrieb passen, statt in eine Vorlage zu passen.</p>
    </div></section>

    <section className="section"><div className="wrap grid12 gap-y-14">
      <div data-wipe className="relative col-span-12 aspect-[4/5] overflow-hidden lg:col-span-5"><div data-speed="7" className="absolute -inset-y-[10%] inset-x-0"><Image src="/fotos/garage-2.jpg" alt="Sorgfältig gearbeitetes Detail eines Fahrzeugs" fill sizes="(max-width: 1023px) 100vw, 40vw" className="object-cover" /></div></div>
      <div data-stagger className="col-span-12 grid content-center gap-14 lg:col-span-6 lg:col-start-7">
        <div><p className="eyebrow text-silver">Was uns antreibt</p><p className="mt-5 text-[clamp(1.4rem,2.5vw,2.3rem)] leading-snug tracking-[-.02em]">Ein Auftritt, der <em className="accent">Vertrauen</em> weckt, bevor das erste Gespräch stattfindet.</p></div>
        <div><p className="eyebrow text-silver">Wohin wir wollen</p><p className="mt-5 text-[clamp(1.4rem,2.5vw,2.3rem)] leading-snug tracking-[-.02em]">Websites, die Betriebe jeder Grösse <em className="accent">langfristig</em> begleiten und nicht nach zwei Jahren ersetzt werden müssen.</p></div>
      </div>
    </div></section>

    <section className="section light"><div className="wrap">
      <div className="grid12 items-end gap-y-8"><p className="eyebrow col-span-12 justify-self-start text-stone">Werte</p><Title className="col-span-12 lg:col-span-8">Woran wir uns *halten.*</Title></div>
      <ul className="mt-16 border-t border-ink">{values.map(([t, d], i) => <li key={t} className="grid12 items-baseline gap-y-2 border-b border-line py-8"><span className="accent col-span-12 text-3xl text-stone md:col-span-1">{String(i + 1).padStart(2, "0")}</span><h3 className="col-span-12 text-3xl font-[450] tracking-[-.03em] sm:text-5xl md:col-span-5">{t}</h3><p className="col-span-12 text-stone md:col-span-5 md:col-start-8">{d}</p></li>)}</ul>
    </div></section>

    <section className="section"><div className="wrap">
      <div className="grid12 items-end gap-y-8"><p className="eyebrow col-span-12 justify-self-start text-silver">Arbeitsweise</p><Title className="col-span-12 lg:col-span-8">Anders als *üblich.*</Title></div>
      <div data-line className="mt-16 h-px bg-paper/60" />
      <div data-stagger className="grid sm:grid-cols-2 lg:grid-cols-4">{how.map(([t, d]) => <div key={t} className="border-b border-line py-10 sm:pr-8"><h3 className="text-2xl font-[450] tracking-[-.03em]">{t}</h3><p className="mt-3 text-mute">{d}</p></div>)}</div>
    </div></section>

    <section className="section light"><div className="wrap grid12 gap-y-10">
      <p className="eyebrow col-span-12 justify-self-start text-stone">Eine Botschaft</p>
      <blockquote className="col-span-12 lg:col-span-8"><p className="text-[clamp(1.6rem,3.2vw,3rem)] leading-[1.15] tracking-[-.03em]">Eine Website ist kein Selbstzweck. Sie soll dir Anfragen bringen und zeigen, was dein Betrieb <em className="accent">wirklich</em> kann. Genau darauf arbeiten wir hin.</p></blockquote>
      <div className="col-span-12 self-end lg:col-span-3 lg:col-start-10"><p className="text-xl font-medium"><P>[Vor- und Nachname]</P></p><p className="mt-1 text-stone"><P>[Funktion, zum Beispiel Gründung und Gestaltung]</P></p><a href={`mailto:${site.email}`} className="link mt-4 inline-block break-all text-stone">{site.email}</a></div>
    </div></section>

    <section className="section"><div className="wrap grid12 items-end gap-y-8">
      <Title className="col-span-12 !text-[clamp(2.6rem,7vw,7rem)] lg:col-span-8">Lass uns über dein Projekt *reden.*</Title>
      <div className="col-span-12 lg:col-span-4"><p className="lead text-silver">Das Erstgespräch ist kostenlos und unverbindlich.</p><div className="mt-8"><Cta href="/#kontakt" className="max-sm:w-full">Projekt starten</Cta></div></div>
    </div></section>
  </main>;
}
