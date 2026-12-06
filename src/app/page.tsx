import type { Metadata } from "next";
import { Transform } from "@/components/Transform";
import { Compare } from "@/components/Compare";
import { Analysis, Configurator } from "@/components/Forms";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/fx";
import { Proof } from "@/components/Proof";
import { Industries } from "@/components/Industries";
import { Portfolio } from "@/components/Portfolio";
import { Band, Faq, Pricing, Process, Why } from "@/components/Sections";
import { Services } from "@/components/Services";
import { faq } from "@/config/content";
import { packages } from "@/config/pricing";
import { site } from "@/config/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const ld = [
  { "@context": "https://schema.org", "@type": "ProfessionalService", name: site.name, url: site.url, areaServed: [{ "@type": "City", name: "Bern" }, { "@type": "Country", name: "Schweiz" }],
    description: "Webdesign, Website-Redesign, Online-Shops und SEO für Unternehmen in der Schweiz.",
    makesOffer: packages.map((p) => ({ "@type": "Offer", name: `${p.name}-Website`, priceSpecification: { "@type": "PriceSpecification", minPrice: p.price, priceCurrency: "CHF" } })) },
  { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
];

export default function Home() {
  return <main id="inhalt">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
    <Hero /><Marquee items={["Webdesign", "Redesign", "Online-Shops", "Suchmaschinen", "Betreuung"]} /><Proof /><Services /><Portfolio /><Why /><Industries /><Transform /><Compare /><Pricing /><Band /><Process /><Analysis /><Faq /><Configurator />
  </main>;
}
