import type { Metadata } from "next";
import { Legal, P } from "@/components/Legal";
import { site } from "@/config/site";
export const metadata: Metadata = { title: "Impressum", description: "Angaben zum Betreiber dieser Website.", alternates: { canonical: "/impressum" } };
const l = site.legal;
export default function Page() {
  return <Legal title="Impressum">
    <h2>Betreiber</h2><p><P>{l.company}</P><br /><P>{l.street}</P><br /><P>{l.city}</P><br />Schweiz</p>
    <h2>Verantwortlich</h2><p><P>{l.person}</P></p>
    <h2>Kontakt</h2><p>E-Mail: <P>{site.email}</P><br />Telefon: <P>{l.phone}</P></p>
    <h2>Unternehmensnummer</h2><p><P>{l.uid}</P></p>
    <h2>Designkonzepte</h2><p>Die gezeigten Demo-Webseiten sind eigene Designkonzepte mit erfundenen Marken. Sie stellen keine Kundenprojekte dar.</p>
    <h2>Haftung</h2><p>Die Inhalte werden mit Sorgfalt erstellt. Für Richtigkeit, Vollständigkeit und verlinkte Seiten Dritter wird, soweit gesetzlich zulässig, keine Haftung übernommen.</p>
  </Legal>;
}
