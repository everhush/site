import Link from "next/link"
import type { ReactNode } from "react"

export default function BackLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <div className="back-navigation">
      <Link href={href} className="inline-flex min-h-10 max-w-full items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium no-underline hover:bg-base-200">
        <svg aria-hidden="true" className="size-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        <span>{children}</span>
      </Link>
    </div>
  )
}
