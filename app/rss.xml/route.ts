import { getRSS } from "@/lib/rss"
import { siteOrigin } from "@/lib/site-origin"
export const dynamic = "force-dynamic"
export async function GET() {
  const origin = siteOrigin()
  return new Response(await getRSS(origin), { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } })
}
