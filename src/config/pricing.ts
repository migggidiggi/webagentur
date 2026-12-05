// Preise und Leistungsmerkmale: nur hier anpassen.
export const packages = [
  { name: "Starter", price: 399, line: "Der saubere Einstieg auf einer Seite.", featured: false,
    features: ["Professionelle Onepage-Website", "Mobile Optimierung", "Kontaktformular", "Grundlegende SEO-Optimierung"] },
  { name: "Business", price: 799, line: "Für KMU, die online mehr zeigen wollen.", featured: true,
    features: ["Individuelles Webdesign", "Mehrere Unterseiten", "Professionelle Animationen", "Erweiterte SEO-Optimierung", "Kontakt- und Anfragefunktionen"] },
  { name: "Premium", price: 1499, line: "Für grosse Ansprüche und eigene Funktionen.", featured: false,
    features: ["Vollständig individuelles Premium-Design", "Erweiterte Animationen", "Individuelle Funktionen", "Komplexere Seitenstruktur", "Umfassende Performance-Optimierung"] },
];
export const redesign = { name: "Website-Redesign", price: "Individuelles Angebot", line: "Wir schauen uns deine bestehende Website an und offerieren nach Umfang." };
export const priceNote = "Alle Preise sind Ab-Preise. Der endgültige Preis hängt vom Projektumfang ab und steht in deiner Offerte, bevor wir beginnen.";
export const chf = (n: number) => "CHF " + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "'");
