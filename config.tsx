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

export const siteName = "Everhush"
export const siteOwner = siteName
export const siteTitle = siteName
export const siteDescription = "An umbrella organization bringing promising projects and ideas together through open development and collaboration."
export const siteTagline = "Evolving in silence"
export const siteImage = "/logo.svg"
export const organizationUrl = "https://github.com/everhush"
export const sourceUrl = "https://github.com/everhush/site"

// Set a URL (or mailto: address) to show the corresponding social button.
export const socials: { id: "github" | "mail" | "twitter" | "discord"; label: string; href: string | null }[] = [
  { id: "github", label: "GitHub", href: organizationUrl },
  { id: "discord", label: "Discord", href: "https://discord.gg/w9Bv83aex3" },
  { id: "mail", label: "Email", href: null },
  { id: "twitter", label: "X / Twitter", href: null },
]
export const discordUrl = socials.find(social => social.id === "discord")!.href!

export const routes: routesType[] = [
  { name: "Posts", link: "/posts" },
  { name: "Projects", link: "/projects" },
  { name: "Ideas", link: "/ideas" },
  { name: "AI policy", link: "/ai-policy" },
  { name: "RSS", link: "/rss.xml" },
]

export function About() {
  return (
    <div className="space-y-5">
      <p className="text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">{siteTagline}</p>
      <p className="leading-relaxed text-base-content/85 sm:text-base">
        Everhush grew out of open collaborations dating back a few years. Here we try to bring promising projects and ideas that were previously pursued independently, often without the support or attention they deserved, under one umbrella. We aim to create a shared space where people can discover these projects, collaborate and build on them. We also welcome other projects that could benefit from greater visibility and community support.
      </p>
      <p className="leading-relaxed text-base-content/85 sm:text-base">
        Our aim is to automate for convenience by developing in the open. Beyond software, we want to support individuals pursuing ideas of their own, including early-stage entrepreneurs, researchers and artists. Wherever our interests and expertise align, we hope to help them grow and grow alongside them.
      </p>
    </div>
  )
}

// Public projects, including explicitly selected projects hosted by other organizations.
export const projects: ProjectType[] = [
  {
    title: "Ogh",
    featured: true,
    description: "Stream your Android screen or camera to YouTube, Twitch and multiple RTMP destinations simultaneously, without ads, watermarks or an intermediary streaming service.",
    source: "https://github.com/everhush/Ogh",
    techstack: [],
  },
  {
    title: "Rein",
    featured: true,
    description: "Access and control your Windows or Linux desktop from any compatible browser. Use your phone as a wireless trackpad, keyboard or gamepad, with screen sharing, audio and file transfer over your local network.",
    source: "https://github.com/AOSSIE-Org/Rein",
    techstack: [],
  },
  {
    title: "Nix Ship",
    featured: true,
    description: "An agentic platform for hosting SaaS applications and services from GitHub or Harbur using Nix flakes on desktops, servers and Android devices, with zero-downtime deployments, automatic updates and public access through Cloudflare Tunnels.",
    source: "https://github.com/everhush/nixship",
    techstack: [],
  },
  {
    title: "Nix Ship Android",
    featured: false,
    description: "Turn your Android phone into a personal application server. Deploy and manage compatible applications and services directly on your device without requiring a dedicated VPS.",
    source: "https://github.com/everhush/nixship-android",
    techstack: [],
  },
  {
    title: "DOC",
    featured: true,
    description: "A general-purpose computing model that uses dependencies to determine what needs to be computed, reuse unchanged results and execute independent computations in parallel across CPUs and supported GPUs.",
    source: "https://github.com/everhush/DOC",
    techstack: [],
  },
  {
    title: "Harbur",
    featured: true,
    description: "A lightweight platform for sharing code, tracking issues and reviewing pull requests using your own Google Drive storage, without requiring Git expertise or a separate database.",
    source: "https://github.com/everhush/harbur",
    href: "https://harbur.vercel.app/repo/rb/harbur",
    techstack: [],
  },
  {
    title: "WebIDE",
    featured: true,
    description: "A browser-based development environment with a real Linux system, a VS Code-based editor, an integrated terminal and application previews, running directly on your device without a remote execution server.",
    source: "https://github.com/everhush/WebIDE",
    href: "https://webide.everhush.org",
    techstack: [],
  },
  {
    title: "Kitsy",
    featured: false,
    description: "An offline browser toolbox for editing and converting images, PDFs, videos, audio and everyday files without uploading them to a processing server.",
    source: "https://github.com/everhush/kitsy",
    href: "https://kitsy.everhush.org",
    techstack: [],
  },
  {
    title: "Agent Platform",
    featured: false,
    description: "A platform for building custom AI agents for personal assistance, customer support and task automation, with separate workspaces for individuals and organizations and connected web and messaging interfaces.",
    source: "https://github.com/everhush/AgentPlatform",
    techstack: [],
  },
  {
    title: "VM Interface",
    featured: false,
    description: "An API-first platform for provisioning and managing persistent virtual machines on Kubernetes, with remote desktop access, file sharing and networking.",
    source: "https://github.com/everhush/vm_interface",
    techstack: [],
  },
  {
    title: "Cloud-OGH",
    featured: false,
    description: "A cloud service in development to extend local-first streaming applications with optional hosted capabilities while keeping core broadcasting on the user's device.",
    source: "https://github.com/everhush/cloud-ogh/tree/main",
    techstack: [],
  },
]
