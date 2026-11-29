import { productionSiteUrl } from "@/config"
// The repository's verified production homepage is the fallback.
export function siteOrigin() {
  const configured = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL : productionSiteUrl)
  const url = new URL(configured)
  if (!["http:", "https:"].includes(url.protocol) || url.username || url.password) throw new Error("Invalid site origin")
  return url.origin
}
