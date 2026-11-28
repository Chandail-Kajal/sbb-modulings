import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Pages listed here are submitted to search engines. Blog is left out until
// it has real articles.
const pages: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
  { path: "/", priority: 1.0, changeFrequency: "monthly" },
  { path: "/injection-moulding", priority: 0.9, changeFrequency: "monthly" },
  { path: "/assembly", priority: 0.9, changeFrequency: "monthly" },
  { path: "/manufacturing-capabilities", priority: 0.9, changeFrequency: "monthly" },
  { path: "/industries", priority: 0.9, changeFrequency: "monthly" },
  { path: "/contact-us", priority: 0.9, changeFrequency: "yearly" },
  { path: "/packaging-traceability", priority: 0.7, changeFrequency: "monthly" },
  { path: "/about-us", priority: 0.7, changeFrequency: "monthly" },
  { path: "/quality-certifications", priority: 0.7, changeFrequency: "monthly" },
  { path: "/our-work", priority: 0.7, changeFrequency: "monthly" },
  { path: "/careers", priority: 0.5, changeFrequency: "weekly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return pages.map((p) => ({
    url: `${site.url}${p.path === "/" ? "" : p.path}`,
    lastModified,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));
}
