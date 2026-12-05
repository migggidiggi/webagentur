"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** Zeigt eine Seite in fester Entwurfsbreite massstäblich an und rendert sie erst in Sichtnähe. */
export function Stage({ width = 1200, height = 750, children, className = "" }: { width?: number; height?: number; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current!;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / width));
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { rootMargin: "400px" });
    ro.observe(el); io.observe(el);
    return () => { ro.disconnect(); io.disconnect(); };
  }, [width]);
  return <div ref={ref} className={`relative w-full overflow-hidden ${className}`} style={{ aspectRatio: `${width}/${height}` }} aria-hidden inert>
    {seen && scale > 0 && <div className="absolute left-0 top-0 flex origin-top-left flex-col text-left" style={{ width, height, transform: `scale(${scale})` }}>{children}</div>}
  </div>;
}

export function Laptop({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-[14px] border border-white/15 bg-[#17181c] p-[6px] shadow-[0_40px_90px_-30px_#000] ${className}`}>
    <div className="flex gap-1.5 px-2 pb-[7px] pt-0.5">{[0, 1, 2].map((i) => <span key={i} className="size-1.5 rounded-full bg-white/25" />)}</div>
    <Stage className="rounded-[8px]">{children}</Stage>
  </div>;
}
export function Phone({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-[26px] border border-white/20 bg-[#17181c] p-[5px] shadow-[0_30px_70px_-20px_#000] ${className}`}>
    <Stage width={390} height={800} className="rounded-[21px]">{children}</Stage>
  </div>;
}
