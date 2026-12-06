import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Serif, Inter_Tight, Oswald, Playfair_Display } from "next/font/google";
import { Footer, Header, Seal } from "@/components/Chrome";
import { MotionNotice, MotionProvider } from "@/components/Motion";
import { motionScript } from "@/lib/motion";
import { Effects } from "@/components/fx";
import { site } from "@/config/site";
import "./globals.css";

const sans = Inter_Tight({ subsets: ["latin"], variable: "--f-sans" });
const accent = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--f-accent" });
const serif = Playfair_Display({ subsets: ["latin"], style: ["normal", "italic"], variable: "--f-serif", preload: false });
const cond = Oswald({ subsets: ["latin"], variable: "--f-cond", preload: false });
const soft = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], variable: "--f-soft", preload: false });

const title = "Webdesign Schweiz: Website erstellen & Redesign für KMU";
const description = "Webagentur aus der Schweiz: individuelle Webseiten, Website-Redesign und Online-Shops für KMU in Bern und der ganzen Schweiz. Ab CHF 399.";
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${title} | ${site.name}`, template: `%s | ${site.name}` },
  description,
  openGraph: { type: "website", locale: "de_CH", siteName: site.name, title, description },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#080808" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="de-CH" className={`${sans.variable} ${accent.variable} ${serif.variable} ${cond.variable} ${soft.variable}`} suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: motionScript }} /></head>
    <body>
      <a href="#inhalt" className="fixed left-3 top-3 z-[100] -translate-y-24 bg-blue px-4 py-3 text-white focus:translate-y-0">Zum Inhalt springen</a>
      <MotionProvider><Effects /><Header />{children}<Footer /><Seal /><MotionNotice /></MotionProvider>
    </body>
  </html>;
}
