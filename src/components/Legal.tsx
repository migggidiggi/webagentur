import type { ReactNode } from "react";
export const P = ({ children }: { children: string }) => <mark className="bg-[#ffe27a] px-1 text-ink">{children}</mark>;
export const Legal = ({ title, children }: { title: string; children: ReactNode }) => <main id="inhalt" className="wrap !max-w-3xl break-words pb-28 pt-40 [&_h2]:mb-3 [&_h2]:mt-12 [&_h2]:text-2xl [&_h2]:font-semibold [&_p]:mb-3 [&_p]:leading-relaxed [&_p]:text-mute">
  <h1 className="hyphens-manual text-4xl font-semibold tracking-tight sm:text-6xl">{title}</h1>
  <p className="mt-6 border-l-2 border-[#ffe27a] pl-4">Gelb markierte Angaben sind Platzhalter und müssen vor der Veröffentlichung ergänzt werden.</p>{children}</main>;
