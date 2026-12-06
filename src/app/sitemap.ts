import type { MetadataRoute } from "next";
import { site } from "@/config/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap { return ["/", "/ueber-uns", "/impressum", "/datenschutz"].map((p) => ({ url: new URL(p, site.url).href })); }
