import type { MetadataRoute } from "next"
import { siteOrigin } from "@/lib/site-origin"

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/~offline" }, sitemap: siteOrigin() + "/sitemap.xml" }
}
