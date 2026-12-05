import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { industries, projects } from "@/config/content";
import { Mock } from "./designs/mocks";
import { Laptop, Phone } from "./Stage";
import { Cta, Title } from "./fx";

type Project = (typeof projects)[number];
const fonts: Record<Project["font"], CSSProperties> = {
  serif: { fontFamily: "var(--f-serif), Georgia, serif", fontWeight: 400 },
  cond: { fontFamily: "var(--f-cond), sans-serif", fontWeight: 600, textTransform: "uppercase", letterSpacing: "-.01em" },
  soft: { fontFamily: "var(--f-soft), Georgia, serif", fontWeight: 300 },
  sans: { fontWeight: 500 },
};
const brandOf = (p: Project) => industries.find((b) => b.id === p.id)!.brand;

const Photo = ({ n, brand, className, speed = 8 }: { n: string; brand: string; className: string; speed?: number }) =>
  <div data-wipe className={`overflow-hidden ${className.includes("absolute") ? "" : "relative"} ${className}`}><div data-speed={speed} className="absolute -inset-y-[10%] inset-x-0"><Image src={`/fotos/${n}.jpg`} alt={`Bildwelt des Designkonzepts ${brand}`} fill sizes="(max-width: 1023px) 100vw, 70vw" className="object-cover" /></div></div>;

function Info({ p, n, className = "" }: { p: Project; n: number; className?: string }) {
  const brand = brandOf(p);
  return <div className={className}>
    <p className="eyebrow" style={{ color: p.world[2] }}>{String(n + 1).padStart(2, "0")} · {brand}</p>
    <Title as="h3" className="mt-6 hyphens-manual !text-[clamp(2.6rem,4.8vw,4.4rem)]" style={fonts[p.font]}>{p.title}</Title>
    <p className="mt-6 max-w-md text-lg leading-relaxed opacity-85">{p.concept}</p>
    <p className="mt-4 text-sm opacity-70">{p.text} · Designkonzept</p>
    <div className="mt-8"><Cta href={`/demo/${p.id}`} variant="btn-line">Live-Demo öffnen<span className="sr-only">: {brand}</span></Cta></div>
  </div>;
}

const Desk = ({ p, className = "" }: { p: Project; className?: string }) => <div className={className} data-cursor="Ansehen"><Link href={`/demo/${p.id}`} prefetch={false} tabIndex={-1} aria-hidden className="block"><Laptop><Mock id={p.id} /></Laptop></Link></div>;
const Hand = ({ p, className = "" }: { p: Project; className?: string }) => <div className={className}><Phone><Mock id={p.id} /></Phone></div>;

const layouts: Record<Project["layout"], (p: Project, n: number) => ReactNode> = {
  bleed: (p, n) => <>
    <Photo n={`${p.id}-1`} brand={brandOf(p)} className="h-[72svh] min-h-96" speed={10} />
    <div className="wrap grid12 gap-y-14 pb-28">
      <div className="relative z-10 col-span-12 -mt-24 lg:col-span-7 lg:-mt-56"><div className="relative"><Desk p={p} /><Hand p={p} className="absolute -bottom-10 -right-2 w-[24%] sm:-right-5" /></div></div>
      <Info p={p} n={n} className="col-span-12 pt-8 lg:col-span-4 lg:col-start-9 lg:pt-24" />
    </div>
  </>,
  split: (p, n) => <div className="wrap grid12 gap-y-14 py-28">
    <div className="col-span-12 lg:col-span-4"><Info p={p} n={n} className="lg:sticky lg:top-32" /></div>
    <div className="col-span-12 space-y-10 lg:col-span-7 lg:col-start-6">
      <Photo n={`${p.id}-2`} brand={brandOf(p)} className="aspect-[4/5] sm:aspect-[5/4]" />
      <Desk p={p} className="relative z-10 lg:-ml-16" />
      <div className="flex items-end gap-6"><Hand p={p} className="w-[38%]" /><Photo n={`${p.id}-1`} brand={brandOf(p)} className="mb-12 aspect-square flex-1" speed={14} /></div>
    </div>
  </div>,
  stage: (p, n) => <div className="relative py-28">
    <div aria-hidden className="beam inset-x-[10%] top-0 h-[55%]" style={{ background: `radial-gradient(closest-side, ${p.world[2]}45, transparent)` }} />
    <div className="wrap relative"><div data-tilt className="relative mx-auto max-w-5xl"><Desk p={p} /><Hand p={p} className="absolute -bottom-12 right-0 w-[23%] sm:-right-16 sm:w-[19%]" /></div>
      <div className="grid12 mt-28 items-center gap-y-12"><Info p={p} n={n} className="col-span-12 lg:col-span-5" /><Photo n={`${p.id}-1`} brand={brandOf(p)} className="col-span-12 aspect-[16/10] lg:col-span-7" /></div></div>
  </div>,
  column: (p, n) => <div className="wrap grid12 items-start gap-y-14 py-28">
    <div className="col-span-12 lg:col-span-5"><Photo n={`${p.id}-1`} brand={brandOf(p)} className="aspect-[4/3] lg:aspect-[3/4]" /><Info p={p} n={n} className="mt-12" /></div>
    <div className="col-span-12 lg:col-span-7 lg:pt-40"><div data-slide="14"><Desk p={p} className="lg:-mr-[10%]" /></div><div data-slide="-10" className="mt-12 flex items-start gap-6"><Hand p={p} className="w-[40%]" /><Photo n={`${p.id}-2`} brand={brandOf(p)} className="mt-20 aspect-[4/5] flex-1" /></div></div>
  </div>,
};

export function Portfolio() {
  return <section id="referenzen" className="relative">
    <div data-expand className="relative flex h-[100svh] min-h-[560px] items-end overflow-hidden">
      <div data-speed="8" className="absolute -inset-y-[10%] inset-x-0"><Image src="/fotos/garage-1.jpg" alt="Heck eines Sportwagens" fill sizes="100vw" className="object-cover" /></div>
      <div className="absolute inset-0 bg-[linear-gradient(#08080855,#08080855_35%,#080808f2)]" />
      <div className="wrap grid12 relative items-end gap-y-6 pb-14">
        <p className="eyebrow col-span-12 justify-self-start">Ausgewählte Konzepte</p>
        <Title className="col-span-12 !text-[clamp(2.9rem,9vw,9rem)] lg:col-span-9">Acht Welten. *Keine* Vorlage.</Title>
        <p className="col-span-12 text-silver lg:col-span-3">Eigene Marken, eigene Typografie, eigener Aufbau. Die Firmen sind erfunden, es sind keine Kundenprojekte.</p>
      </div>
    </div>
    {projects.map((p, n) => <article key={p.id} className="relative overflow-clip" style={{ background: p.world[0], color: p.world[1] }}>{layouts[p.layout](p, n)}</article>)}
  </section>;
}
