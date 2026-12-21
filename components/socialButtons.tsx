"use client"

import { useEffect, useState } from "react"
import { socials } from "@/config"

function SocialIcon({ id }: { id: (typeof socials)[number]["id"] }) {
  const common = { className: "size-5 shrink-0", viewBox: "0 0 24 24", "aria-hidden": true as const }
  if (id === "github") return <svg {...common} fill="currentColor"><path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.12.68-3.78-1.32-3.78-1.32-.51-1.3-1.24-1.64-1.24-1.64-1.02-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15 1 .1 2.65.76 3.27.23.1-.72.39-1.2.71-1.48-2.49-.28-5.1-1.24-5.1-5.54 0-1.22.43-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.31-2.62 5.26-5.12 5.54.4.35.76 1.03.76 2.08v3.37c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z"/></svg>
  if (id === "mail") return <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>
  if (id === "twitter") return <svg {...common} fill="currentColor"><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-7.4L5.5 22H2.3l7.3-8.4L1 2h6.5l4.4 6.7L18.9 2ZM17.8 20h1.7L6.5 3.9H4.7L17.8 20Z"/></svg>
  return <svg {...common} fill="currentColor"><path d="M19.7 5.1a18 18 0 0 0-4.4-1.4l-.6 1.2a16 16 0 0 0-5.4 0l-.6-1.2a18 18 0 0 0-4.4 1.4C1.5 9.2.7 13.2 1.1 17.2a18 18 0 0 0 5.4 2.7l1.2-2a12 12 0 0 1-1.8-.9l.4-.3a13.7 13.7 0 0 0 11.4 0l.4.3a12 12 0 0 1-1.8.9l1.2 2a18 18 0 0 0 5.4-2.7c.5-4.6-.8-8.5-3.2-12.1ZM8.3 14.7c-1.1 0-2-1-2-2.2s.9-2.2 2-2.2 2 1 2 2.2-.9 2.2-2 2.2Zm7.4 0c-1.1 0-2-1-2-2.2s.9-2.2 2-2.2 2 1 2 2.2-.9 2.2-2 2.2Z"/></svg>
}

export default function SocialButtons() {
  const active = socials.filter(social => social.href)
  const hasDiscord = active.some(social => social.id === "discord")
  const [discordMemberCount, setDiscordMemberCount] = useState<number | null>(null)

  useEffect(() => {
    if (!hasDiscord) return
    const controller = new AbortController()
    async function loadCount() {
      try {
        const response = await fetch("/api/discord-count", { signal: controller.signal })
        if (!response.ok) return
        const { memberCount: count } = await response.json()
        if (!controller.signal.aborted && typeof count === "number" && Number.isSafeInteger(count) && count >= 0) {
          setDiscordMemberCount(count)
        }
      } catch {
        // Keep the Discord link usable without a count.
      }
    }
    void loadCount()
    return () => controller.abort()
  }, [hasDiscord])

  if (!active.length) return null

  return (
    <div aria-label="Community links" className={`mx-auto grid w-fit max-w-full grid-cols-1 items-center gap-3 ${active.length > 1 ? "min-[380px]:grid-cols-2" : ""}`}>
      {active.map(social => {
        const count = social.id === "discord" ? discordMemberCount : null
        const formattedCount = count?.toLocaleString("en-US")
        return (
          <a key={social.id} href={social.href!}
            aria-label={formattedCount !== undefined ? `${social.label} (${formattedCount} ${count === 1 ? "member" : "members"})` : undefined}
            className="btn btn-outline w-full min-w-32 gap-2 rounded-xl border-base-content/20 hover:border-primary hover:bg-primary/10 hover:text-base-content">
            <SocialIcon id={social.id} />{social.label}
            {formattedCount !== undefined && (
              <span className="text-sm font-normal text-base-content/70">({formattedCount})</span>
            )}
          </a>
        )
      })}
    </div>
  )
}
