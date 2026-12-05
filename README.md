# Webagentur-Website

    npm install
    npm run build
    npm start        # zeigt das fertige Paket: http://localhost:3100
    npm test

Die Website läuft als fertige HTML-Dateien mit einem PHP-Skript für die Formulare. Infomaniak und Login: siehe `DEPLOYMENT.md`.

## Vor dem Veröffentlichen
1. `src/config/site.ts`: Name, E-Mail, Domain, Impressumsangaben.
2. Auf dem Server `api/mail.config.php` für den E-Mail-Versand anlegen (`DEPLOYMENT.md`).
3. Platzhalter in Impressum und Datenschutz ergänzen (gelb markiert) und rechtlich prüfen.
4. Texte unter "Über uns" und Preise prüfen.
5. Fotos in `public/fotos/` sind Platzhalter von Unsplash (Unsplash-Lizenz), keine Kundenprojekte. Durch eigene ersetzen; auf `garage-1` und `coiffeur-1` sind fremde Markennamen sichtbar.

## Anpassen
- Farben, Knöpfe, Auftakt-Animation: `src/app/globals.css`; Scroll-Effekte (GSAP, per data-Attribut): `src/components/fx.tsx`
- Preise: `src/config/pricing.ts`
- Texte, Branchen, Projekte, Fragen: `src/config/content.ts` (Preise in den Fragen mitändern)
- Branchen-Designs: `src/components/designs/mocks.tsx`, Demo-Unterseiten: `src/app/demo/[slug]/sections.tsx`

`_entwurf-alt/` enthält den ersten statischen Entwurf.
