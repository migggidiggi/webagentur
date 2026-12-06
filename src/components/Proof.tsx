import { packages } from "@/config/pricing";
import { process, projects } from "@/config/content";
import { Count, Title, Words } from "./fx";

// Nur Angaben, die auf dieser Website nachprüfbar sind (keine erfundenen Zahlen).
const facts: [number, string, string, string][] = [
  [projects.length, "", "Designkonzepte", "Eigene Welten für acht Branchen, jede mit eigener Schrift und eigenem Aufbau."],
  [process.length, "", "Schritte bis online", "Vom Erstgespräch bis zur Veröffentlichung, jederzeit nachvollziehbar."],
  [packages.length, "", "Pakete", "Starter, Business und Premium, mit Preis vor Beginn der Arbeit."],
  [Math.min(...packages.map((p) => p.price)), "ab CHF ", "Einstiegspreis", "Eine saubere Onepage-Website, fair und transparent gerechnet."],
];

export const Facts = () => <>
  <div data-line className="mt-14 h-px bg-paper/60" />
  <dl data-stagger className="grid sm:grid-cols-2 lg:grid-cols-4">{facts.map(([n, pre, t, d]) => <div key={t} className="border-b border-line py-10 sm:pr-8">
    <dt className="text-sm uppercase tracking-[.2em] text-mute">{t}</dt>
    <dd><span className="mt-6 block text-[clamp(3.4rem,6vw,6rem)] font-[450] leading-none tracking-[-.05em]">{pre && <span className="accent mr-2 text-[.4em] tracking-normal">{pre}</span>}<Count to={n} /></span><span className="mt-4 block text-mute">{d}</span></dd>
  </div>)}</dl>
</>;

/** Aussage mit Wort-Enthüllung und nachprüfbaren Kennzahlen. */
export const Proof = () => <section className="section"><div className="wrap">
  <p className="eyebrow text-silver">Unser Anspruch</p>
  <Words className="mt-8 text-[clamp(2.1rem,5vw,5rem)] font-[450] leading-[1.05] tracking-[-.045em] lg:max-w-[88%]">Wir gestalten Websites, die aussehen wie dein Betrieb und nicht wie alle anderen.</Words>
  <div className="mt-24"><Title className="!text-[clamp(2rem,4vw,3.6rem)]">Was du *prüfen* kannst.</Title></div>
  <Facts />
</div></section>;
