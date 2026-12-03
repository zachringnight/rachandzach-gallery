import type { MetadataRoute } from "next";

// Crawlers need access to read the site-wide noindex response header.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" } };
}
