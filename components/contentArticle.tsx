import type { ReactNode } from "react"
import Image from "next/image"
import BackLink from "./backLink"
import MDXContent from "./mdx-content"
import { formatDate } from "@/lib/utils"

export default function ContentArticle({ title, description, date, readtime, image, placeholder, tags, content, backHref, backLabel, guidance, blog = false }: {
  title: string; description?: string; date?: string; readtime?: number; image?: string; placeholder?: boolean; tags?: string[];
  content: string; backHref: string; backLabel: string; guidance?: ReactNode; blog?: boolean;
}) {
  return (
    <main className="mx-auto max-w-3xl space-y-6 py-10">
      <BackLink href={backHref}>{backLabel}</BackLink>
      {image && <div className="relative aspect-video overflow-hidden rounded-xl"><Image src={image} alt="" fill unoptimized={image.startsWith("https://images.unsplash.com/")} className="object-contain" sizes="(max-width: 768px) 100vw, 768px" /></div>}
      <header className="space-y-3">
        <h1 className="text-4xl font-bold tracking-tight break-words">{title}</h1>
        {!!tags?.length && <div className="flex flex-wrap items-start gap-2">
          {tags.map(tag => <span className="badge badge-outline content-badge" key={tag}>{tag}</span>)}
        </div>}
        {placeholder && <p className="text-sm text-base-content/80">Placeholder — not a finalized proposal</p>}
        {description && <p>{description}</p>}
        {(date || readtime !== undefined) && <p className="text-sm text-base-content/70">{[date && formatDate(date), readtime !== undefined && readtime + " min read"].filter(Boolean).join(" · ")}</p>}
      </header>
      {guidance}
      <article className={`prose max-w-none border-t border-base-content/15 pt-6${blog ? " blog-article sm:prose-lg" : ""}`}><MDXContent source={content} /></article>
    </main>
  )
}
