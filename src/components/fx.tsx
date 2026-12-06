"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { useMotion } from "./Motion";

gsap.registerPlugin(ScrollTrigger);
const lite = () => !!document.documentElement.dataset.lite;

/** Weiches Scrollen, magnetische Knöpfe und der Zeiger-Hinweis über Projekten. */
export function Effects() {
  const { on } = useMotion();
  const [label, setLabel] = useState<string | null>(null);
  const x = useMotionValue(-200), y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 280, damping: 34 }), sy = useSpring(y, { stiffness: 280, damping: 34 });

  useEffect(() => {
    if (!on || lite()) return;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.09 });
    lenis.on("scroll", ScrollTrigger.update);
    // Sprungmarken selbst anfahren; next/link hält sich zurück, wenn preventDefault schon gesetzt ist.
    const jump = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.pathname !== location.pathname) return;
      const target = document.getElementById(a.hash.slice(1));
      if (!target) return;
      e.preventDefault();
      history.pushState(null, "", a.hash);
      requestAnimationFrame(() => lenis.scrollTo(target, { duration: 1.4 }));
      if (a.hash === "#inhalt") target.focus();
    };
    document.addEventListener("click", jump, true);
    return () => { document.removeEventListener("click", jump, true); lenis.destroy(); };
  }, [on]);

  useEffect(() => {
    if (!on || !matchMedia("(pointer: fine)").matches) { setLabel(null); return; }
    let magnet: HTMLElement | null = null;
    const hint = (t: Element | null) => setLabel(t?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor ?? null);
    const move = (e: PointerEvent) => {
      x.set(e.clientX); y.set(e.clientY);
      const t = e.target as Element;
      hint(t.closest("a.btn,button") ? null : t);
      const btn = t.closest<HTMLElement>("[data-magnetic]");
      if (magnet && magnet !== btn) magnet.style.translate = "";
      magnet = btn;
      if (btn) { const r = btn.getBoundingClientRect(); btn.style.translate = `${(e.clientX - r.x - r.width / 2) * 0.14}px ${(e.clientY - r.y - r.height / 2) * 0.24}px`; }
    };
    const scrolled = () => hint(document.elementFromPoint(x.get(), y.get()));
    addEventListener("pointermove", move); addEventListener("scroll", scrolled, { passive: true });
    return () => { removeEventListener("pointermove", move); removeEventListener("scroll", scrolled); if (magnet) magnet.style.translate = ""; };
  }, [on, x, y]);

  return <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[90]" style={{ x: sx, y: sy }}>
    <motion.div className="grid size-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-paper/95 text-sm font-medium text-ink" initial={false} animate={{ scale: label ? 1 : 0 }} transition={{ duration: .3, ease: [.16, 1, .3, 1] }}>{label}</motion.div>
  </motion.div>;
}

/**
 * Globales Scroll-System (GSAP): Elemente melden sich per data-Attribut an.
 * data-wipe Bild enthüllen · data-speed Parallaxe · data-expand Fläche öffnet sich · data-tilt Perspektive
 * data-slide seitlich einfahren · data-line Linie zeichnen · data-stagger Kinder versetzt
 */
export function Scenes() {
  const { on } = useMotion();
  useEffect(() => {
    if (!on) return;
    // Kein once: true: Trigger, die sich während refresh() selbst löschen, werfen in GSAP einen Fehler.
    const ease = "expo.out";
    const ctx = gsap.context(() => {
      const each = (s: string, fn: (el: HTMLElement) => void) => gsap.utils.toArray<HTMLElement>(s).forEach(fn);
      const scrub = (el: Element, start = "top bottom", end = "bottom top") => ({ trigger: el, start, end, scrub: 0.6 });
      each("[data-wipe]", (el) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 88%" } });
        tl.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease, clearProps: "clipPath" })
          .fromTo(el.querySelectorAll("img"), { scale: 1.3 }, { scale: 1, duration: 1.5, ease, clearProps: "transform" }, 0);
      });
      each("[data-stagger]", (el) => gsap.from(el.children, { y: 44, opacity: 0, duration: 1, ease, stagger: 0.07, clearProps: "all", scrollTrigger: { trigger: el, start: "top 85%" } }));
      each("[data-line]", (el) => gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, transformOrigin: "left", ease: "none", scrollTrigger: scrub(el, "top 95%", "top 45%") }));
      each("[data-count]", (el) => {
        const to = Number(el.dataset.count), o = { v: 0 };
        el.textContent = "0";
        ScrollTrigger.create({ trigger: el, start: "top 92%", onEnter: () => gsap.to(o, { v: to, duration: 2, ease: "power3.out", onUpdate: () => { el.textContent = String(Math.round(o.v)); } }) });
      });
      each("[data-words]", (el) => gsap.fromTo(el.querySelectorAll("[data-w]"), { opacity: 0.14 }, { opacity: 1, stagger: 0.12, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 50%", scrub: 0.5 } }));
      if (lite()) return;
      // Listenzeilen gleiten einzeln und zeitlich an das Scrollen gekoppelt herein
      each("[data-rows]", (el) => [...el.children].forEach((c) => gsap.fromTo(c, { opacity: 0, x: -60, rotateZ: -1.5 }, { opacity: 1, x: 0, rotateZ: 0, ease: "power3.out", scrollTrigger: scrub(c, "top 95%", "top 70%") })));
      // Karten fächern sich beim Scrollen aus einer schrägen Lage auf
      each("[data-fan]", (el) => [...el.children].forEach((c, i, a) => { const m = i - (a.length - 1) / 2;
        gsap.fromTo(c, { rotate: m * 8, rotateY: m * -22, xPercent: m * 16, yPercent: 30 + Math.abs(m) * 10, opacity: 0, transformPerspective: 1200 }, { rotate: 0, rotateY: 0, xPercent: 0, yPercent: 0, opacity: 1, ease: "none", scrollTrigger: scrub(el, "top 95%", "top 30%") }); }));
      // Festgehaltene Szene: die Buchstaben fliegen zum Namen zusammen
      each("[data-assemble]", (el) => {
        const ls = el.querySelectorAll("[data-l]"), n = ls.length;
        gsap.timeline({ scrollTrigger: { trigger: el, start: "top top", end: "+=140%", pin: true, scrub: 0.8, refreshPriority: 1 } })
          .fromTo(ls, { x: (i: number) => (i - (n - 1) / 2) * innerWidth * 0.1, y: (i: number) => (i % 2 ? 1 : -1) * innerHeight * 0.3, rotate: (i: number) => (i % 2 ? 1 : -1) * 50, opacity: 0, scale: 0.4 },
            { x: 0, y: 0, rotate: 0, opacity: 1, scale: 1, stagger: 0.05, ease: "power3.out" })
          .fromTo(el.querySelector("[data-sub]"), { opacity: 0, y: 30 }, { opacity: 1, y: 0 }, ">-0.1")
          .to({}, { duration: 0.6 });
      });
      each("[data-speed]", (el) => { const v = Number(el.dataset.speed); gsap.fromTo(el, { yPercent: v }, { yPercent: -v, ease: "none", scrollTrigger: scrub(el.parentElement!) }); });
      each("[data-expand]", (el) => gsap.fromTo(el, { clipPath: "inset(16% 18% 16% 18% round 24px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: scrub(el, "top 95%", "top 5%") }));
      each("[data-tilt]", (el) => gsap.fromTo(el, { rotateX: 22, scale: 0.9, transformPerspective: 1600 }, { rotateX: 0, scale: 1, ease: "none", scrollTrigger: scrub(el, "top bottom", "center 55%") }));
      each("[data-slide]", (el) => gsap.fromTo(el, { xPercent: Number(el.dataset.slide) }, { xPercent: 0, ease: "none", scrollTrigger: scrub(el, "top bottom", "center 60%") }));
      each("[data-hero-stage]", (el) => {
        const t = scrub(el, "top 45%", "bottom top");
        gsap.to(el.querySelector("[data-hero-main]"), { rotateX: 14, scale: 1.08, yPercent: 6, ease: "none", scrollTrigger: t });
        gsap.to(el.querySelector("[data-hero-left]"), { xPercent: -16, rotateY: 10, ease: "none", scrollTrigger: t });
        gsap.to(el.querySelector("[data-hero-right]"), { xPercent: 16, rotateY: -10, ease: "none", scrollTrigger: t });
        gsap.to(el.querySelector("[data-hero-phone]"), { yPercent: -32, ease: "none", scrollTrigger: t });
      });
    });
    const refresh = setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => { clearTimeout(refresh); ctx.revert(); document.querySelectorAll<HTMLElement>("[data-count]").forEach((e) => { e.textContent = e.dataset.count!; }); };
  }, [on]);
  return null;
}

/** Hochwertiger Link-Knopf: Text rollt, Pfeil wechselt, Lichtreflex. */
export function Cta({ href, children, variant = "", className = "" }: { href: string; children: ReactNode; variant?: "" | "btn-line" | "btn-light"; className?: string }) {
  return <Link href={href} data-magnetic className={`btn ${variant} ${className}`}>
    <span className="roll"><span>{children}</span><span aria-hidden>{children}</span></span>
    <span className="arrow" aria-hidden><ArrowUpRight size={18} /><ArrowUpRight size={18} /></span>
  </Link>;
}

/** Überschrift, deren Wörter beim Erscheinen aus einer Maske steigen. *Wort* wird als Serifen-Akzent gesetzt. */
export function Title({ children, className = "", as: Tag = "h2", style }: { children: string; className?: string; as?: "h1" | "h2" | "h3"; style?: React.CSSProperties }) {
  const [el, setEl] = useState<HTMLHeadingElement | null>(null);
  useEffect(() => {
    if (!el || el.getBoundingClientRect().top < innerHeight) return;
    el.classList.add("title-wait");
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.remove("title-wait"); io.disconnect(); } }, { rootMargin: "0px 0px -10% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [el]);
  return <Tag ref={setEl} style={style} className={`display ${className}`}>{children.split(" ").map((w, i) => {
    const accent = w.startsWith("*");
    return <span key={i}><span className="word"><span style={{ transitionDelay: `${i * 70}ms` }} className={accent ? "accent" : undefined}>{w.replaceAll("*", "")}</span></span>{" "}</span>;
  })}</Tag>;
}

/** Grosser Satz, dessen Wörter beim Scrollen eines nach dem anderen aufleuchten. */
export function Words({ children, className = "" }: { children: string; className?: string }) {
  return <p data-words className={className}>{children.split(" ").map((w, i) => <span key={i} data-w>{w}{" "}</span>)}</p>;
}

/** Zahl, die beim Erscheinen hochzählt. Ohne Animation steht sofort der Endwert da. */
export const Count = ({ to }: { to: number }) => <span data-count={to}>{to}</span>;

/** Szene, die beim Scrollen stehen bleibt, während die Buchstaben des Namens zusammenfinden. */
export function Assemble({ word, sub }: { word: string; sub: string }) {
  return <section data-assemble aria-label={word} className="relative grid min-h-[100svh] place-items-center overflow-hidden bg-coal">
    <div aria-hidden className="beam left-1/2 top-1/2 size-[60vmin] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,#315cff55,transparent)]" />
    <div className="wrap relative text-center">
      <p aria-hidden className="text-[clamp(2.6rem,12vw,11rem)] font-[450] uppercase leading-none tracking-[-.04em]">{[...word].map((c, i) => <span key={i} data-l className="inline-block whitespace-pre">{c}</span>)}</p>
      <p data-sub className="mx-auto mt-8 max-w-xl text-lg text-silver">{sub}</p>
    </div>
  </section>;
}

/** Endlos laufendes Textband. */
export function Marquee({ items }: { items: string[] }) {
  const row = <ul className="flex shrink-0 items-center">{items.map((t) => <li key={t} className="flex items-center whitespace-nowrap text-[clamp(2.2rem,6vw,5.5rem)] font-[450] tracking-[-.04em]">{t}<span aria-hidden className="mx-[.6em] size-2 rounded-full bg-blue" /></li>)}</ul>;
  return <div className="overflow-hidden border-y border-line py-6"><div className="marquee flex w-max">{row}<div aria-hidden className="flex">{row}</div></div></div>;
}
