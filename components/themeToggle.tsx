"use client"

import { useEffect, useRef, useState } from "react"
import { useTheme } from "next-themes"

const themes = [
  { id: "dracula", label: "Dracula", colors: ["#282a36", "#ff79c6", "#bd93f9"] },
  { id: "dim", label: "Dim", colors: ["#2a303c", "#9fe88d", "#ff7d5c"] },
  { id: "night", label: "Night", colors: ["#0f172a", "#38bdf8", "#818cf8"] },
  { id: "cupcake", label: "Cupcake", colors: ["#faf7f5", "#65c3c8", "#ef9fbc"] },
  { id: "light", label: "Light", colors: ["#ffffff", "#422ad5", "#f43098"] },
]

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const menu = useRef<HTMLDetailsElement>(null)
  useEffect(() => setMounted(true), [])
  useEffect(() => {
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Node && !menu.current?.contains(event.target)) menu.current?.removeAttribute("open")
    }
    document.addEventListener("pointerdown", dismiss)
    return () => document.removeEventListener("pointerdown", dismiss)
  }, [])
  const selected = mounted ? themes.find(item => item.id === theme) ?? themes[0] : themes[0]
  return (
    <details ref={menu} className="dropdown dropdown-top dropdown-end" onKeyDown={event => {
      if (event.key === "Escape") { menu.current?.removeAttribute("open"); menu.current?.querySelector("summary")?.focus() }
    }}>
      <summary aria-label={"Theme: " + selected.label} className="btn btn-ghost btn-sm gap-2 rounded-xl list-none">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" className="size-5"><path d="M12 3a9 9 0 1 0 0 18h1.5a2 2 0 0 0 1.4-3.4 1.6 1.6 0 0 1 1.1-2.7H18a3 3 0 0 0 3-3A9 9 0 0 0 12 3Z"/><path d="M7.5 10h.01M11 7h.01M16 8h.01M7 14h.01" strokeWidth="3"/></svg>
        <span className="hidden sm:inline">{selected.label}</span>
        <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-3 opacity-70"><path d="m4 10 4-4 4 4"/></svg>
      </summary>
      <div className="dropdown-content mb-3 w-48 rounded-2xl border border-base-content/15 bg-base-100 p-2 shadow-xl">
        <p className="px-3 py-2 text-xs font-medium opacity-70">Color theme</p>
        {themes.map(item => (
          <button key={item.id} type="button" aria-pressed={selected.id === item.id} className={"flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-base-200 " + (selected.id === item.id ? "bg-base-200 font-semibold" : "")} onClick={() => {
            setTheme(item.id); menu.current?.removeAttribute("open"); menu.current?.querySelector("summary")?.focus()
          }}>
            <span className="flex overflow-hidden rounded-md border border-base-content/20" aria-hidden="true">{item.colors.map(color => <span key={color} className="h-5 w-2" style={{ backgroundColor: color }} />)}</span>
            <span className="flex-1">{item.label}</span>
            {selected.id === item.id && <span aria-hidden="true">✓</span>}
          </button>
        ))}
      </div>
    </details>
  )
}
