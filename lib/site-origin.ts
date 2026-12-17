import bundled from "@/lib/generated/content.json"

// Prefer the configured deployment origin; local development needs no public hostname.
export function siteOrigin() {
  const configured = process.env.SITE_URL || bundled.siteUrl || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL : "http://localhost:3000")
  const url = new URL(configured)
  if (!["http:", "https:"].includes(url.protocol) || url.username || url.password) throw new Error("Invalid site origin")
  return url.origin
}
