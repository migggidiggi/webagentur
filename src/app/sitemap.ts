import type { MetadataRoute } from "next";
import { site } from "@/config/site";
export default function sitemap(): MetadataRoute.Sitemap { return ["/", "/impressum", "/datenschutz"].map((p) => ({ url: new URL(p, site.url).href })); }
