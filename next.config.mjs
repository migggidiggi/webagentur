/** @type {import('next').NextConfig} */
export default { poweredByHeader: false, devIndicators: false,
  // Nur für das Server-Paket auf GitHub: fertige App samt benötigten Modulen.
  ...(process.env.STANDALONE ? { output: "standalone", outputFileTracingRoot: import.meta.dirname } : {}) };
