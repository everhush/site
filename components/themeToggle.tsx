"use client"
import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
const themes = ["dracula", "dim", "night", "cupcake", "light"]
export default function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  return (
    <select aria-label="Color theme" className="select select-sm w-24" value={mounted && theme && themes.includes(theme) ? theme : "dracula"} onChange={event => setTheme(event.target.value)}>
      {themes.map(value => <option key={value} value={value}>{value}</option>)}
    </select>
  )
}
