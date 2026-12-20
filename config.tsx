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
  { id: "discord", label: "Discord", href: "https://discord.gg/5HkAwUjNR" },
  { id: "mail", label: "Email", href: null },
  { id: "twitter", label: "X / Twitter", href: null },
]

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
        Everhush grew out of open collaborations dating back to 2024. Our members include GSoC alumni, friends and contributors from our wider network.
      </p>
      <p className="leading-relaxed text-base-content/85 sm:text-base">
        Everhush was formed to bring promising projects and ideas that were previously pursued independently, often without the support or attention they deserved, under one umbrella. We aim to create a shared space where people can discover these projects, collaborate and build on them. We also welcome other projects that could benefit from greater visibility and community support.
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
    title: "Nix Ship",
    featured: true,
    description: "An agentic self-hosting and application management platform for trusted Nix flake applications, with release management, routing, diagnostics and approval-gated natural language operations.",
    source: "https://github.com/everhush/nixship",
    techstack: [],
  },
  {
    title: "Nix Ship Android",
    featured: true,
    description: "An Android application that bundles the Nix Ship control plane and Nix-on-Droid to run and manage self-hosted applications directly on an ARM64 device.",
    source: "https://github.com/everhush/nixship-android",
    techstack: [],
  },
  {
    title: "Ogh",
    featured: true,
    description: "A local-first Android broadcasting app for camera and screen capture with audio and simultaneous RTMP or RTMPS streams, including YouTube and Twitch integration.",
    source: "https://github.com/AOSSIE-Org/Ogh",
    techstack: [],
  },
  {
    title: "Rein",
    featured: true,
    description: "A cross-platform remote desktop tool for Windows and Linux with browser-based screen mirroring, audio, mouse and keyboard control, touch gestures, virtual gamepad, clipboard and file sharing over a local network.",
    source: "https://github.com/AOSSIE-Org/Rein",
    techstack: [],
  },
  {
    title: "Harbur",
    featured: true,
    description: "A serverless code collaboration workspace for publishing snapshots, tracking issues, reviewing pull requests and controlling access through user-owned Google Drive storage.",
    source: "https://github.com/everhush/harbur",
    href: "https://harbur.vercel.app/repo/rb/harbur",
    techstack: [],
  },
  {
    title: "WebIDE",
    featured: true,
    description: "A browser IDE that runs a real Linux environment on your device, with a familiar Code-OSS editor, terminal and application previews. It is designed for configurable Nix environments without a remote execution server.",
    source: "https://github.com/everhush/WebIDE",
    href: "https://webide.everhush.org",
    techstack: [],
  },
  {
    title: "Kitsy",
    featured: true,
    description: "An offline-capable browser toolbox for files, images, PDFs, media, recording and tasks that processes files locally and offers optional Google Drive integration.",
    source: "https://github.com/everhush/kitsy",
    href: "https://kitsy.everhush.org",
    techstack: [],
  },
  {
    title: "Agent Platform",
    featured: true,
    description: "A multi-tenant platform under development for configuring and running reusable chat agents across browser and messaging interfaces.",
    source: "https://github.com/everhush/AgentPlatform",
    techstack: [],
  },
  {
    title: "DOC",
    featured: true,
    description: "A typed programming language and native compiler for dependency-oriented computation, with demand-driven incremental evaluation and parallel CPU and GPU execution on supported workloads.",
    source: "https://github.com/everhush/DOC",
    techstack: [],
  },
  {
    title: "VM Interface",
    featured: true,
    description: "An API-first virtualization platform for provisioning and operating persistent virtual machines on Kubernetes, with authorized console access, storage, file transfer and networking.",
    source: "https://github.com/everhush/vm_interface",
    techstack: [],
  },
  {
    title: "Cloud-OGH",
    featured: true,
    description: "An independent cloud service project for local-first streaming applications, exploring authorized provider integrations and hosted features.",
    source: "https://github.com/everhush/cloud-ogh/tree/main",
    techstack: [],
  },
]
