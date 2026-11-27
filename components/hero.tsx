import Image from "next/image"
import { About, organizationUrl, siteImage, siteName } from "@/config"

export default function Hero() {
  return (
    <div className="hero min-h-[50vh] pb-24">
      <div className="hero-content w-full flex-col md:flex-row-reverse">
        <div className="flex w-full justify-center md:w-3/5">
          <Image
            src={siteImage}
            alt={siteName + " Nightglyph logo"}
            className="h-70 w-70 object-contain"
            width={280}
            height={280}
            priority
          />
        </div>
        <div className="w-full rounded-2xl shadow-xl">
          <About />
          <div className="my-2">
            <a href={organizationUrl} className="btn btn-outline">GitHub</a>
          </div>
        </div>
      </div>
    </div>
  )
}
