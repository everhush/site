import Link from "next/link"
import ThemeToggle from "@/components/themeToggle"
import { routes, siteName } from "@/config"

export default function FloatingNavbar() {
  return (
    <div className="fixed bottom-2 z-50 left-1/2 w-[calc(100%-2rem)] max-w-5xl -translate-x-1/2 rounded-xl border border-base-content/10 bg-base-100/75 backdrop-blur-xl">
      <div className="navbar shadow-lg">
        {/* Left: siteName */}
        <Link href={"/"} className="flex flex-1 items-center gap-2 px-2 text-xl font-bold">
          <img src="/logo.svg" alt="" width={32} height={32} />
          {siteName}
        </Link>

        {/* Center (hidden on mobile) */}
        <div className="hidden md:flex">
          <ul className="menu menu-horizontal px-4 text-xl">
            {routes.map((route) => (
              <li key={route.link}>
                <a href={route.link}>{route.name}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Theme toggle + Mobile menu */}
        <div className="flex-none gap-2">
          <ThemeToggle />

          {/* Mobile dropdown */}
          <div className="dropdown dropdown-top dropdown-end px-2 md:hidden">
            <div tabIndex={0} role="button" aria-label="Open navigation" className="btn btn-ghost btn-circle">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-12 w-12"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <title>Menu</title>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-xl dropdown-content bg-base-200 rounded-box mt-3 w-40 shadow-lg"
            >
              {routes.map((route) => (
                <li key={route.link}>
                  <a href={route.link}>{route.name}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
