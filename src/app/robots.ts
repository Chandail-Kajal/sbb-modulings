import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/**
 * Set NEXT_PUBLIC_ALLOW_INDEXING=false on preview/staging deployments to keep
 * them out of search results. Production allows indexing by default.
 */
export default function robots(): MetadataRoute.Robots {
  const allow = process.env.NEXT_PUBLIC_ALLOW_INDEXING !== "false";
  return {
    rules: allow ? { userAgent: "*", allow: "/", disallow: ["/api/"] } : { userAgent: "*", disallow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
