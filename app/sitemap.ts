import type { MetadataRoute } from "next";
import { nav, products, siteOrigin } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteOrigin();
  const pages: MetadataRoute.Sitemap = nav.map((item) => ({
    url: item.href === "/" ? origin : `${origin}${item.href}`,
    changeFrequency: item.href === "/" ? "weekly" : "monthly",
    priority: item.href === "/" ? 1 : 0.8,
  }));

  const productPages: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${origin}/productos/${product.slug}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...pages, ...productPages];
}
