import type { Metadata } from "next";
import { Legal, P } from "@/components/Legal";
import { site } from "@/config/site";
export const metadata: Metadata = { title: "Datenschutzerklärung", description: "Wie diese Website mit Personendaten umgeht.", alternates: { canonical: "/datenschutz" } };
const l = site.legal;
export default function Page() {
  return <Legal title={"Datenschutz­erklärung"}>
    <h2>Verantwortliche Stelle</h2><p><P>{l.company}</P>, <P>{l.street}</P>, <P>{l.city}</P>, E-Mail: <P>{site.email}</P></p>
    <h2>Anfragen über die Formulare</h2><p>Beim Anfrageformular und bei der Website-Analyse bearbeiten wir die Angaben, die du eingibst (zum Beispiel Name, Firma, E-Mail-Adresse, Telefonnummer, Website-Adresse und Projektbeschreibung), um deine Anfrage zu beantworten und eine Offerte zu erstellen. Die Angaben werden per E-Mail an uns übermittelt. E-Mail-Dienst: <P>[Anbieter und Land]</P>.</p>
    <h2>Hosting und Protokolldaten</h2><p>Beim Aufruf fallen technisch notwendige Daten wie IP-Adresse, Zeitpunkt und aufgerufene Seite an. Zum Schutz vor Missbrauch wird die IP-Adresse beim Absenden eines Formulars kurzzeitig im Arbeitsspeicher gezählt. Hosting: <P>{l.host}</P>.</p>
    <h2>Cookies und lokale Speicherung</h2><p>Diese Website setzt keine Cookies zu Analyse- oder Werbezwecken ein. Wenn du die Animationen umschaltest, merkt sich dein Browser diese Einstellung lokal. Schriften werden von unserem eigenen Server geladen.</p>
    <h2>Aufbewahrung</h2><p>Anfragen bewahren wir so lange auf, wie es für die Bearbeitung und gesetzliche Pflichten nötig ist: <P>[Aufbewahrungsdauer]</P>.</p>
    <h2>Deine Rechte</h2><p>Nach dem Schweizer Datenschutzgesetz kannst du Auskunft, Berichtigung, Herausgabe oder Löschung deiner Daten verlangen. Schreib dazu an die oben genannte Adresse.</p>
    <h2>Stand</h2><p><P>[Datum der letzten Prüfung]</P></p>
  </Legal>;
}
