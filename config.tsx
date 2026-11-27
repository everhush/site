export type routesType = { name: string; link: string }
export type ProjectType = {
  title: string
  featured?: boolean
  placeholder?: boolean
  href?: string
  source?: string
  description: string
  techstack: string[]
}

export const siteOwner = "Migknight"
export const siteName = "Migknight"
export const siteTitle = "Migknight"
export const siteDescription = "Building open software and useful automation, while supporting early entrepreneurs, research and artistic work."
export const siteTagline = "Innovating convenience and royalty free automations."
export const siteImage = "/logo.svg"
export const organizationUrl = "https://github.com/migknight"
export const sourceUrl = "https://github.com/migknight/site"

export const routes: routesType[] = [
  { name: "Posts", link: "/posts" },
  { name: "Projects", link: "/projects" },
  { name: "Ideas", link: "/ideas" },
  { name: "RSS", link: "/rss.xml" },
]

export function About() {
  return (
    <section className="mx-auto space-y-6">
      <h1 className="text-3xl font-extrabold sm:text-4xl">{siteName}</h1>
      <p className="text-lg font-medium">{siteTagline}</p>
      <p className="leading-relaxed sm:text-lg">
        Migknight aims to liberate software and make useful technology more
        accessible through open development and thoughtful automation.
        We welcome early entrepreneurs, researchers, developers and artists.
      </p>
      <p className="leading-relaxed sm:text-lg">
        If your idea aligns with our direction and we have the expertise and
        capacity to contribute, we will do our best to help.
      </p>
    </section>
  )
}

// Temporary project data. Replace with verified organization projects.
export const projects: ProjectType[] = [
  {
    title: "Agent platform",
    description: "Sample project entry for a reusable human-in-the-loop agent platform. Repository and scope to be confirmed.",
    techstack: ["TypeScript", "AI"],
    featured: true,
    placeholder: true,
  },
  {
    title: "Collaboration workspace",
    description: "Sample project entry for a lightweight collaborative workspace with version history. Repository and scope to be confirmed.",
    techstack: ["TypeScript", "Serverless"],
    featured: true,
    placeholder: true,
  },
]
