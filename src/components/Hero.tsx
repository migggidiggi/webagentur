"use client";
import type { CSSProperties } from "react";
import { Mock } from "./designs/mocks";
import { Laptop, Phone } from "./Stage";
import { Cta } from "./fx";
import { MotionToggle } from "./Motion";

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const deep = (s: number) => ({ "--d": `${s}s`, perspective: 2200 }) as CSSProperties;

export function Hero() {
  return <section id="start" className="relative isolate overflow-clip pt-[84px]">
    {/* Licht und Raster */}
    <div aria-hidden className="light-in absolute inset-0 -z-10">
      <div className="hairgrid absolute inset-0" />
      <div className="beam -top-[30%] left-[48%] h-[110%] w-[22%] rotate-[28deg] bg-[linear-gradient(transparent,#c8c9ce2e,transparent)]" />
      <div className="beam -top-[20%] left-[70%] h-[90%] w-[7%] rotate-[28deg] bg-[linear-gradient(transparent,#f2f0eb2b,transparent)]" />
      <div className="beam left-[-10%] top-[45%] h-[55%] w-[60%] bg-[radial-gradient(closest-side,#315cff30,transparent)]" />
      <div className="beam right-[-5%] top-[50%] h-[50%] w-[55%] bg-[radial-gradient(closest-side,#b98a5a24,transparent)]" />
    </div>

    <div className="wrap grid12 items-end gap-y-6 pt-8 sm:pt-12">
      <p className="fade-up eyebrow col-span-12 text-silver max-sm:!text-[.6rem] max-sm:!tracking-[.14em]" style={d(0.1)}>Independent Digital Studio — Switzerland</p>
      <h1 className="col-span-12 text-[clamp(2.4rem,12.5vw,4.4rem)] font-[450] leading-[.96] tracking-[-.045em] sm:text-[clamp(4.4rem,8.4vw,8.2rem)] lg:col-span-8">
        <span className="line-mask"><span style={d(0.2)}>Digital. Aber</span></span>
        <span className="line-mask"><span style={d(0.3)}><em className="accent metal pr-[.08em]">aussergewöhnlich.</em></span></span>
      </h1>
      <div className="col-span-12 lg:col-span-4 lg:pb-3">
        <p className="fade-up max-w-sm text-base leading-relaxed text-mute sm:text-lg" style={d(0.55)}>Individuelles Webdesign und hochwertige Redesigns für Schweizer Unternehmen. Präzise gestaltet. Modern entwickelt.</p>
        <div className="fade-up mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={d(0.65)}>
          <Cta href="/#kontakt">Kostenloses Erstgespräch</Cta>
          <Cta href="/#referenzen" variant="btn-line">Projekte ansehen</Cta>
        </div>
      </div>
    </div>

    {/* Bühne mit Designkonzepten verschiedener Branchen */}
    <div data-hero-stage className="relative mx-auto mt-10 aspect-[1/1.02] w-[min(100%,104rem)] sm:mt-12 sm:aspect-[16/8.2]">
      <div className="stage-in absolute left-[-9%] top-[16%] hidden w-[40%] sm:block" style={deep(0.7)}>
        <div data-hero-left style={{ transform: "rotateY(24deg)" }} className="brightness-[.62]"><Laptop><Mock id="restaurant" /></Laptop></div>
      </div>
      <div className="stage-in absolute right-[-9%] top-[16%] hidden w-[40%] sm:block" style={deep(0.78)}>
        <div data-hero-right style={{ transform: "rotateY(-24deg)" }} className="brightness-[.62]"><Laptop><Mock id="immobilien" /></Laptop></div>
      </div>
      <div className="stage-in absolute left-[4%] top-0 z-10 w-[92%] sm:left-[20%] sm:w-[60%]" style={deep(0.55)}>
        <div data-hero-main className="relative"><div className="glint rounded-[14px]" /><Laptop><Mock id="garage" /></Laptop>
          <div aria-hidden className="mx-[-3.5%] h-[10px] rounded-b-[14px] bg-[linear-gradient(#a9aaaf,#3a3b40_45%,#141518)] sm:h-[14px]" />
        </div>
      </div>
      <div className="stage-in absolute right-[3%] top-[30%] z-20 w-[31%] sm:right-[13%] sm:top-[20%] sm:w-[13.5%]" style={deep(0.85)}><div data-hero-phone><Phone><Mock id="coiffeur" /></Phone></div></div>
      <div className="stage-in absolute left-[3%] top-[38%] z-20 w-[31%] sm:hidden" style={d(0.9)}><Phone><Mock id="fitness" /></Phone></div>
      <div aria-hidden className="absolute inset-x-0 bottom-0 z-30 h-[22%] bg-[linear-gradient(transparent,var(--color-ink))]" />
    </div>
    <div className="wrap relative z-30 flex flex-wrap items-center justify-between gap-2 border-t border-line py-3 text-sm text-mute">
      <span>Ansichten: Designkonzepte mit erfundenen Marken</span><MotionToggle />
    </div>
  </section>;
}
