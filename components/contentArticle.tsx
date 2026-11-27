import Image from "next/image"
import Link from "next/link"
import MDXContent from "./mdx-content"
import { formatDate } from "@/lib/utils"

export default function ContentArticle({ title, description, date, readtime, image, placeholder, content, backHref, backLabel }: {
  title: string; description?: string; date?: string; readtime?: number; image?: string; placeholder?: boolean;
  content: string; backHref: string; backLabel: string;
}) {
  return (
    <main className="mx-auto max-w-3xl space-y-6 py-10">
      <Link href={backHref} className="link">← {backLabel}</Link>
      {image && <div className="relative aspect-video overflow-hidden rounded-xl"><Image src={image} alt="" fill className="object-contain" sizes="(max-width: 768px) 100vw, 768px" /></div>}
      <header className="space-y-3">
        <h1 className="text-4xl font-bold tracking-tight break-words">{title}</h1>
        {placeholder && <p className="text-sm text-base-content/80">Placeholder — not a finalized proposal</p>}
        {description && <p>{description}</p>}
        {(date || readtime !== undefined) && <p className="text-sm text-base-content/70">{[date && formatDate(date), readtime !== undefined && readtime + " min read"].filter(Boolean).join(" · ")}</p>}
      </header>
      <article className="prose max-w-none border-t border-base-content/15 pt-6"><MDXContent source={content} /></article>
    </main>
  )
}
