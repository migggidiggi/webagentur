"use client";
import { MotionConfig } from "motion/react";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { motionKey } from "@/lib/motion";

const Ctx = createContext({ on: false, toggle: () => {} });
export const useMotion = () => useContext(Ctx);

export function MotionProvider({ children }: { children: ReactNode }) {
  const [on, setOn] = useState(false);
  useEffect(() => setOn(document.documentElement.dataset.motion === "on"), []);
  const toggle = () => {
    const next = !on; setOn(next);
    document.documentElement.dataset.motion = next ? "on" : "off";
    try { localStorage.setItem(motionKey, next ? "on" : "off"); } catch {}
  };
  return <Ctx.Provider value={{ on, toggle }}><MotionConfig reducedMotion={on ? "never" : "always"}>{children}</MotionConfig></Ctx.Provider>;
}
export function MotionToggle({ className = "" }: { className?: string }) {
  const { on, toggle } = useMotion();
  return <button type="button" onClick={toggle} aria-pressed={on} className={`inline-flex min-h-11 items-center gap-2 text-sm ${className}`}>
    <span className={`size-2 rounded-full ${on ? "bg-blue-soft" : "border border-current"}`} />Animationen {on ? "an" : "aus"}</button>;
}
export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.classList.add("reveal-wait");
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.remove("reveal-wait"); io.disconnect(); } }, { rootMargin: "0px 0px -8% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

/** Wer am System weniger Bewegung eingestellt hat, sieht die ruhige Seite und kann die Animationen hier einschalten. */
export function MotionNotice() {
  const { on, toggle } = useMotion();
  const [show, setShow] = useState(false);
  useEffect(() => { try { setShow(localStorage.getItem(motionKey) === null && matchMedia("(prefers-reduced-motion: reduce)").matches); } catch {} }, []);
  if (!show || on) return null;
  const close = () => { try { localStorage.setItem(motionKey, "off"); } catch {} setShow(false); };
  return <div role="region" aria-label="Animationen" className="fixed inset-x-4 bottom-4 z-[70] flex flex-wrap items-center gap-x-5 gap-y-2 rounded-2xl border border-line bg-coal/95 px-5 py-4 text-sm shadow-2xl sm:left-6 sm:right-auto sm:w-[30rem]">
    <p className="flex-1 text-silver">Dein Gerät ist auf weniger Bewegung eingestellt. Die Seite zeigt deshalb keine Animationen.</p>
    <button type="button" onClick={() => { toggle(); setShow(false); }} className="btn !min-h-10 !px-4 text-sm">Animationen einschalten</button>
    <button type="button" onClick={close} className="min-h-10 px-2 text-mute hover:text-paper">Nein danke</button>
  </div>;
}
