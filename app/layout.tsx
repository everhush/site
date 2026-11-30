import "@/app/globals.css"
import type { Metadata } from "next"
import { siteOrigin } from "@/lib/site-origin"
import { Geist, Geist_Mono } from "next/font/google"
import { ThemeProvider } from "next-themes"
import FloatingNavbar from "@/components/navbar"
import { siteDescription, siteName, siteTitle, siteImage } from "@/config"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin()),
  applicationName: siteName,
  title: {
    default: siteTitle,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: siteTitle,
  },
  formatDetection: {
    telephone: false,
  },
  icons: {
    icon: siteImage,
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
        className={`${geistSans.variable} ${geistMono.variable} site-shell mx-auto max-w-5xl px-4 pt-12 pb-32 antialiased sm:px-6 md:pt-16`}
      >
        <ThemeProvider attribute="data-theme" defaultTheme="dracula" enableSystem={false} themes={["dracula", "dim", "night", "coffee", "cupcake", "light"]}>
          {children}
          <FloatingNavbar />
        </ThemeProvider>
      </body>
    </html>
  )
}
