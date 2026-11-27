import Image from "next/image"
import { About, siteImage, siteName } from "@/config"
import SocialButtons from "./socialButtons"

export default function Hero() {
  return (
    <section aria-labelledby="organization-name" className="hero-panel mb-16 rounded-3xl border border-base-content/10 px-5 py-9 sm:px-9 md:mb-20 md:py-12">
      <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:gap-12">
        <div className="order-2 md:order-1"><About /></div>
        <div className="order-1 flex flex-col items-center justify-center text-center md:order-2">
          <div className="logo-stage relative grid aspect-square w-full max-w-[280px] place-items-center">
            <svg aria-hidden="true" viewBox="0 0 300 300" className="pointer-events-none absolute inset-0 size-full text-primary">
              <circle cx="150" cy="150" r="137" fill="none" stroke="currentColor" strokeWidth=".7" opacity=".16" />
              <circle cx="150" cy="150" r="119" fill="none" stroke="currentColor" strokeWidth=".7" opacity=".10" strokeDasharray="2 6" />
              <g className="orbit-accent"><circle cx="150" cy="13" r="3" fill="currentColor" opacity=".7" /><circle cx="150" cy="287" r="2" fill="currentColor" opacity=".45" /></g>
            </svg>
            <Image src={siteImage} alt="" className="relative z-10 size-[76%] object-contain" width={240} height={240} priority />
          </div>
          <h1 id="organization-name" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{siteName}</h1>
        </div>
      </div>
      <div className="mt-8 border-t border-base-content/10 pt-6"><SocialButtons /></div>
    </section>
  )
}
