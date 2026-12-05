/** @type {import('next').NextConfig} */
// Fertige HTML-Dateien für ein normales Apache/PHP-Hosting. Bildgrössen erzeugt scripts/bilder.mjs.
export default { output: "export", trailingSlash: true, devIndicators: false,
  images: { loader: "custom", loaderFile: "./src/lib/image.ts", deviceSizes: [640, 1200, 2000], imageSizes: [384] } };
