import type { MetadataRoute } from "next"
import { siteName, siteDescription, siteImage } from "@/config"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteName,
    short_name: siteName,
    description: siteDescription,
    icons: [{ src: siteImage, sizes: "any", type: "image/svg+xml", purpose: "any" }],
    theme_color: "#171321",
    background_color: "#171321",
    start_url: "/",
    display: "standalone",
  }
}
