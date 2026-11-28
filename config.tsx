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

export const siteName = "Midknight"
export const siteOwner = siteName
export const siteTitle = siteName
export const siteDescription = "An umbrella organization bringing promising projects and ideas together through open development and collaboration."
export const siteTagline = "Innovating convenience and royalty free automations."
export const siteImage = "/logo.svg"
export const organizationUrl = "https://github.com/everhush"
// The website repository remains under its current owner until migration.
export const sourceUrl = "https://github.com/midknight-org/site"

// Set a URL (or mailto: address) to show the corresponding social button.
export const socials: { id: "github" | "mail" | "twitter" | "discord"; label: string; href: string | null }[] = [
  { id: "github", label: "GitHub", href: organizationUrl },
  { id: "mail", label: "Email", href: null },
  { id: "twitter", label: "X / Twitter", href: null },
  { id: "discord", label: "Discord", href: null },
]

export const routes: routesType[] = [
  { name: "Posts", link: "/posts" },
  { name: "Projects", link: "/projects" },
  { name: "Ideas", link: "/ideas" },
  { name: "RSS", link: "/rss.xml" },
]

export function About() {
  return (
    <div className="space-y-5">
      <p className="text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">{siteTagline}</p>
      <p className="leading-relaxed text-base-content/85 sm:text-base">
        {siteName} was formed to bring promising projects and ideas that were previously pursued independently, often without the support or attention they deserved, under one umbrella. We aim to create a shared place where people can discover these projects, collaborate and combine their efforts to build on them. We also welcome other promising projects that could benefit from greater visibility and community support.
      </p>
      <p className="leading-relaxed text-base-content/85 sm:text-base">
        Our aim is to liberate software and make useful technology more accessible through open development and thoughtful automation. Beyond software, we want to support early-stage entrepreneurs, researchers and artists. If your ideas align with our direction and we have the relevant expertise and capacity, we will do our best to help.
      </p>
    </div>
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
