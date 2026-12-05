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
