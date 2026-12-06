"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { nav, site } from "@/config/site";
import { MotionToggle } from "./Motion";
import { Cta, Title } from "./fx";

export const Logo = () => <span className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
  <span className="grid size-[18px] grid-cols-2" aria-hidden><span className="border border-r-0 border-current" /><span className="bg-[linear-gradient(#f2f0eb,#8d8e94)]" /></span>{site.name}</span>;

const ease = [0.16, 1, 0.3, 1] as const;

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("start");
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(scrollY > 40);
    f(); addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -54% 0px" });
    nav.forEach(([, id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [path]);
  useEffect(() => {
    if (!open) return;
    const rest = [document.getElementById("inhalt"), document.querySelector("footer")];
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = () => innerWidth >= 1120 && setOpen(false);
    document.documentElement.style.overflow = "hidden";
    rest.forEach((el) => el?.setAttribute("inert", ""));
    addEventListener("keydown", esc); addEventListener("resize", wide);
    return () => { document.documentElement.style.overflow = ""; rest.forEach((el) => el?.removeAttribute("inert")); removeEventListener("keydown", esc); removeEventListener("resize", wide); };
  }, [open]);
  if (path.startsWith("/demo/")) return null;
  const close = () => setOpen(false);
  const bar = scrolled && !open;
  return <>
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[60] text-paper">
      <div className={`pointer-events-auto mx-auto flex items-center justify-between gap-4 border transition-all duration-700 ease-lux ${bar ? "mt-3 h-[60px] w-[min(100%-1.5rem,68rem)] rounded-full border-white/12 bg-[#0c0c0e]/90 pl-5 pr-2 shadow-[0_20px_50px_-25px_#000] backdrop-blur-xl" : "mt-0 h-[76px] w-[min(100%-2.5rem,86rem)] rounded-none border-transparent border-b-white/10 px-0"}`}>
        <Link href="/#start" onClick={close}><Logo /></Link>
        <nav aria-label="Hauptnavigation" className="hidden min-[1120px]:flex">
          {nav.slice(1).map(([label, id]) => { const here = path === "/" && active === id; return <Link key={id} href={`/#${id}`} aria-current={here ? "true" : undefined} className="relative px-3 py-3 text-sm text-silver/75 transition-colors duration-300 hover:text-paper aria-[current]:text-paper">
            <span className="link">{label}</span>{here && <motion.span layoutId="nav-here" className="absolute left-1/2 top-[calc(100%-6px)] -ml-0.5 size-1 rounded-full bg-blue" transition={{ duration: .6, ease }} />}</Link>; })}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/#kontakt" onClick={close} data-magnetic className={`btn !min-h-11 !px-5 text-sm max-[420px]:!hidden ${bar ? "" : "btn-line"}`}><span className="roll"><span>Projekt starten</span><span aria-hidden>Projekt starten</span></span></Link>
          <button type="button" className="flex h-11 items-center gap-3 rounded-full pl-3 pr-2 text-sm min-[1120px]:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
            <span className="grid h-5 overflow-hidden text-right">{["Menü", "Schliessen"].map((t, i) => <span key={t} aria-hidden={open !== !!i} className="col-start-1 row-start-1 leading-5 transition-transform duration-500 ease-lux" style={{ transform: `translateY(${(i - Number(open)) * 100}%)` }}>{t}</span>)}</span>
            <span className="relative block h-3 w-7" aria-hidden>
              <span className={`absolute left-0 h-px bg-current transition-all duration-500 ease-lux ${open ? "top-1.5 w-7 rotate-[18deg]" : "top-0.5 w-7"}`} />
              <span className={`absolute right-0 h-px bg-current transition-all duration-500 ease-lux ${open ? "top-1.5 w-7 -rotate-[18deg]" : "top-2.5 w-4"}`} />
            </span>
          </button>
        </div>
      </div>
    </header>
    <AnimatePresence>{open && <motion.nav id="menu" data-lenis-prevent aria-label="Mobile Navigation" className="fixed inset-0 z-[55] flex flex-col overflow-y-auto bg-coal px-5 pb-8 pt-24"
      initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: .7, ease }} onClick={(e) => { if ((e.target as Element).closest("a")) setTimeout(close); }}>
      <div aria-hidden className="beam -right-24 top-10 h-96 w-96 bg-[radial-gradient(closest-side,#315cff3d,transparent)]" />
      <ul className="relative my-auto">{nav.map(([label, id], i) => <li key={id} className="overflow-hidden border-b border-line">
        <motion.div initial={{ y: "110%" }} animate={{ y: "0%" }} transition={{ duration: .8, delay: .15 + i * .06, ease }}>
          <Link href={`/#${id}`} className="flex items-baseline justify-between py-2.5 text-[clamp(1.9rem,8.5vw,3.5rem)] font-[450] leading-tight tracking-[-.04em]">
            <span className={active === id ? "accent" : ""}>{label}</span><span className="text-xs tracking-normal text-mute">0{i + 1}</span></Link>
        </motion.div></li>)}</ul>
      <div className="relative mt-6 grid shrink-0 gap-3"><Cta href="/#kontakt" className="w-full">Projekt starten</Cta>
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-mute"><a href={`mailto:${site.email}`} className="link break-all">{site.email}</a><MotionToggle /></div></div>
    </motion.nav>}</AnimatePresence>
  </>;
}

export function Footer() {
  const path = usePathname();
  if (path.startsWith("/demo/")) return null;
  return <footer className="relative overflow-clip border-t border-line bg-ink pb-8">
    <div className="relative isolate flex min-h-[88svh] items-center py-28">
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden"><div data-speed="9" className="absolute -inset-y-[10%] inset-x-0"><Image src="/fotos/immobilien-1.jpg" alt="" fill sizes="100vw" className="object-cover" /></div><div className="absolute inset-0 bg-[linear-gradient(#080808,#08080899_40%,#080808cc_75%,#080808)]" /></div>
      <div className="wrap flex flex-col items-center text-center">
        <p className="eyebrow">Projekt starten</p>
        <Title className="mt-8 !text-[clamp(2.8rem,9.5vw,9.5rem)]">Bereit für einen Auftritt, der *bleibt?*</Title>
        <p className="lead mt-8 text-silver">Ein kostenloses Erstgespräch genügt, um herauszufinden, was deine Website leisten soll.</p>
        <div className="mt-10 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap"><Cta href="/#kontakt">Projekt starten</Cta><Cta href="/#kontakt" variant="btn-light">Kostenlosen Designentwurf anfragen</Cta></div>
      </div>
    </div>
    <div className="wrap grid gap-12 border-t border-line pt-16 md:grid-cols-[2fr_1fr_1fr]">
      <div><Logo /><p className="mt-5 max-w-sm text-mute">Webdesign und Website-Redesign für KMU und grössere Unternehmen in {site.region}.</p><a href={`mailto:${site.email}`} className="link mt-5 inline-block break-all">{site.email}</a></div>
      <nav aria-label="Fussnavigation"><ul className="space-y-2">{nav.map(([l, id]) => <li key={id}><Link href={`/#${id}`} className="link inline-block py-1 text-mute hover:text-paper">{l}</Link></li>)}</ul></nav>
      <div className="flex flex-col items-start gap-3 text-mute"><Link href="/#analyse" className="link py-1">Website-Analyse</Link><Link href="/impressum" className="link py-1">Impressum</Link><Link href="/datenschutz" className="link py-1">Datenschutz</Link><MotionToggle /></div>
    </div>
    <p className="wrap mt-16 border-t border-line pt-6 text-sm text-mute">© {new Date().getFullYear()} {site.name}. Alle gezeigten Projekte sind Designkonzepte mit erfundenen Marken. Fotos: Unsplash.</p>
  </footer>;
}

/** Drehendes Siegel unten rechts, führt zum Erstgespräch. */
export function Seal() {
  return <Link href="/#kontakt" aria-label="Erstgespräch anfragen" className="fixed bottom-6 right-6 z-[60] hidden size-28 place-items-center rounded-full bg-paper text-ink shadow-2xl transition-transform duration-500 ease-lux hover:scale-110 md:grid">
    <svg viewBox="0 0 120 120" aria-hidden className="seal absolute inset-0"><defs><path id="ring" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" /></defs>
      <text fontSize="11.5" letterSpacing="3.2" fill="currentColor" className="uppercase"><textPath href="#ring">Erstgespräch · kostenlos · unverbindlich ·</textPath></text></svg>
    <span aria-hidden className="text-2xl">↗</span>
  </Link>;
}
