import { socials } from "@/config"

export const dynamic = "force-dynamic"

async function readMemberCount(url: string, field: "memberCount" | "approximate_member_count"): Promise<number | null> {
  try {
    const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(5000) })
    if (!response.ok) return null
    const data = await response.json()
    const count = data?.[field]
    return typeof count === "number" && Number.isSafeInteger(count) && count >= 0 ? count : null
  } catch {
    return null
  }
}

export async function GET() {
  const inviteUrl = socials.find(social => social.id === "discord")?.href
  const inviteCode = inviteUrl && new URL(inviteUrl).pathname.split("/").filter(Boolean).pop()
  let count: number | null = null

  if (inviteCode) {
    // A deployment may use an existing count endpoint when its network cannot reach Discord.
    const upstream = process.env.NEXT_PUBLIC_DISCORD_COUNT_FALLBACK_URL
    if (upstream) count = await readMemberCount(upstream, "memberCount")

    if (count === null) {
      count = await readMemberCount(
        `https://discord.com/api/v10/invites/${encodeURIComponent(inviteCode)}?with_counts=true`,
        "approximate_member_count",
      )
    }
  }

  return Response.json({ memberCount: count }, {
    headers: { "Cache-Control": count === null ? "no-store" : "public, max-age=300, s-maxage=300" },
  })
}
