export type routesType = { name: string; link: string }
export type ProjectType = {
  title: string
  featured?: boolean
  href?: string
  source?: string
  description: string
  techstack: string[]
}

export const siteOwner = "Migknight"
export const siteName = "Migknight"
export const siteTitle = "Migknight"
export const siteDescription = "Building open software and useful automation."
export const siteTagline = "Innovating convenience and royalty free automations."
export const siteImage = "/logo.svg"
export const organizationUrl = "https://github.com/migknight"
export const sourceUrl = "https://github.com/migknight/site"

export const routes: routesType[] = [
  { name: "Posts", link: "/posts" },
  { name: "Projects", link: "/projects" },
  { name: "RSS", link: "/rss.xml" },
]

export const projects: ProjectType[] = []
