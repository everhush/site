import { organizationUrl, siteName, siteTagline } from "@/config"
export default function Hero() {
  return (
    <section className="hero min-h-[50vh] py-12">
      <div className="hero-content flex-col text-center">
        <img src="/logo.svg" alt="Migknight Nightglyph logo" width={180} height={180} className="size-44" />
        <h1 className="text-5xl font-bold">{siteName}</h1>
        <p className="max-w-xl text-lg">{siteTagline}</p>
        <a href={organizationUrl} className="btn btn-primary">GitHub organization</a>
      </div>
    </section>
  )
}
