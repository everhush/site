import { socials } from "@/config"

export const dynamic = "force-dynamic"

export async function GET() {
  try {
    const inviteUrl = socials.find(social => social.id === "discord")?.href
    const inviteCode = inviteUrl && new URL(inviteUrl).pathname.split("/").filter(Boolean).pop()
    if (inviteCode) {
      const response = await fetch(
        `https://discord.com/api/v10/invites/${encodeURIComponent(inviteCode)}?with_counts=true`,
        { cache: "no-store", signal: AbortSignal.timeout(5000) },
      )
      if (response.ok) {
        const { approximate_member_count: count } = await response.json()
        if (typeof count === "number" && Number.isSafeInteger(count) && count >= 0) {
          return Response.json({ memberCount: count }, {
            headers: { "Cache-Control": "public, max-age=300, s-maxage=300" },
          })
        }
      }
    }
  } catch {
    // A missing count should never prevent access to the community.
  }

  return Response.json({ memberCount: null }, {
    headers: { "Cache-Control": "no-store" },
  })
}
