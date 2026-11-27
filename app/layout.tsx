import "@/app/globals.css"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { ThemeProvider } from "next-themes"
import FloatingNavbar from "@/components/navbar"
import { siteDescription, siteName, siteTitle, sourceUrl } from "@/config"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  applicationName: siteName,
  title: {
    default: siteTitle,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: siteTitle,
  },
  formatDetection: {
    telephone: false,
  },
  icons: {
    icon: "/logo.svg",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} mx-auto max-w-5xl px-4 py-20 antialiased md:px-6`}
      >
        <ThemeProvider defaultTheme="dracula" enableSystem={false}>
          {children}
          <footer className="mt-12 mb-24 text-center text-sm opacity-80">
            <a className="link" href={sourceUrl}>Source code (AGPL)</a>
          </footer>
          <FloatingNavbar />
        </ThemeProvider>
      </body>
    </html>
  )
}
