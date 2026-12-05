import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Mock } from "@/components/designs/mocks";
import { industries, projects } from "@/config/content";
import { sections } from "./sections";

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.id }));
type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.id === slug);
  return { title: p ? `Designkonzept: ${p.title}` : "Designkonzept", robots: { index: false, follow: true } };
}

export default async function Demo({ params }: P) {
  const { slug } = await params;
  const project = projects.find((x) => x.id === slug);
  if (!project) notFound();
  const brand = industries.find((i) => i.id === project.id)!.brand;
  return <main id="inhalt">
    <div className="sticky top-0 z-50 flex h-14 items-center justify-between gap-3 border-b border-white/15 bg-ink px-4 text-sm">
      <Link href="/#referenzen" className="py-3 hover:text-blue-soft">← Zurück</Link>
      <span className="truncate text-mute"><span className="max-sm:hidden">Designkonzept mit erfundener Marke: </span><span className="sm:hidden">Konzept: </span>{brand}</span>
      <Link href="/#kontakt" className="rounded-sm bg-blue px-3 py-2 font-semibold text-white">Anfragen</Link>
    </div>
    <h1 className="sr-only">Designkonzept: {project.title}</h1>
    <div className="flex h-[calc(100svh-3.5rem)] min-h-[640px] flex-col [&>*]:flex-1"><Mock id={project.id} /></div>
    {sections[project.id]}
  </main>;
}
