import { getRSS } from "@/lib/rss"
export const dynamic = "force-dynamic"
export async function GET(request: Request) {
  const configured = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL : undefined)
  const origin = new URL(configured || request.url).origin
  return new Response(await getRSS(origin), { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } })
}
