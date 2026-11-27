"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef } from "react"
import ThemeToggle from "@/components/themeToggle"
import { routes, siteImage, siteName } from "@/config"

export default function FloatingNavbar() {
  const pathname = usePathname()
  const mobile = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Node && !mobile.current?.contains(event.target)) mobile.current?.removeAttribute("open")
    }
    document.addEventListener("pointerdown", dismiss)
    return () => document.removeEventListener("pointerdown", dismiss)
  }, [])
  const active = (link: string) => pathname === link || pathname.startsWith(link + "/")
  return (
    <nav aria-label="Main navigation" className="floating-nav fixed z-50 left-1/2 w-[calc(100%-1.5rem)] max-w-5xl -translate-x-1/2 rounded-2xl border border-base-content/15 bg-base-100/85 backdrop-blur-xl shadow-lg">
      <div className="flex min-h-14 items-center gap-2 px-3 sm:gap-4 sm:px-4">
        <Link href="/" aria-label={siteName + " home"} aria-current={pathname === "/" ? "page" : undefined} className="flex flex-1 items-center gap-2 rounded-lg py-2 font-semibold">
          <Image src={siteImage} alt="" width={32} height={32} />
          <span>{siteName}</span>
        </Link>
        <div className="hidden items-center gap-1 md:flex">
          {routes.map(route => (
            <Link key={route.link} href={route.link} aria-current={active(route.link) ? "page" : undefined} className={"btn btn-ghost btn-sm rounded-xl " + (active(route.link) ? "bg-base-200 font-semibold" : "font-normal")}>{route.name}</Link>
          ))}
        </div>
        <div className="flex items-center gap-1 border-l border-base-content/10 pl-2">
          <ThemeToggle />
          <details ref={mobile} className="dropdown dropdown-top dropdown-end md:hidden" onKeyDown={event => {
            if (event.key === "Escape") { mobile.current?.removeAttribute("open"); mobile.current?.querySelector("summary")?.focus() }
          }}>
            <summary aria-label="Open navigation" className="btn btn-ghost btn-sm btn-square rounded-xl list-none">
              <svg aria-hidden="true" className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
            </summary>
            <ul className="menu dropdown-content mb-3 w-40 rounded-2xl border border-base-content/15 bg-base-100 p-2 shadow-xl">
              {routes.map(route => <li key={route.link}><Link href={route.link} aria-current={active(route.link) ? "page" : undefined} onClick={() => mobile.current?.removeAttribute("open")}>{route.name}</Link></li>)}
            </ul>
          </details>
        </div>
      </div>
    </nav>
  )
}
