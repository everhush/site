import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Offline",
}

export default function Page() {
  return (
    <main className="space-y-4 py-10">
      <h1 className="text-4xl font-bold">You are offline</h1>
      <p>This page is not available offline. Reconnect to the internet and try again.</p>
      <a href="/" className="link">Home</a>
    </main>
  )
}
