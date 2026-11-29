import type { Metadata } from "next"
import { siteName } from "@/config"
import { siteOrigin } from "@/lib/site-origin"
import BackLink from "@/components/backLink"
import { notFound } from "next/navigation"
import ContentArticle from "@/components/contentArticle"
import ContentSearch from "@/components/contentSearch"
import { contentHref, folderLabel } from "@/lib/content-tree"
import { getPostBySlug, getPosts, postEntry } from "@/lib/posts"

export async function generateStaticParams() {
  const paths = new Map<string, string[]>()
  for (const post of await getPosts()) {
    const segments = post.slug.split("/")
    for (let n = 1; n <= segments.length; n++) {
      const slug = segments.slice(0, n)
      paths.set(slug.join("/"), slug)
    }
  }
  return Array.from(paths.values(), slug => ({ slug }))
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const { slug } = await params
  const href = contentHref("posts", slug)
  const post = getPostBySlug(slug.join("/"))
  const title = post?.metadata.title ?? folderLabel(slug.at(-1) ?? "Posts")
  const description = post?.metadata.description
  if (!post && !(await getPosts()).some(item => item.slug.startsWith(slug.join("/") + "/"))) {
    return { title: "Not found", robots: { index: false, follow: false } }
  }
  const url = new URL(href, siteOrigin()).href
  return {
    title, description, alternates: { canonical: url },
    openGraph: {
      type: post ? "article" : "website", title, description, url, siteName,
      ...(post?.metadata.date ? { publishedTime: post.metadata.date } : {}),
      ...(post?.metadata.updated ? { modifiedTime: post.metadata.updated } : {}),
      ...(post?.metadata.image ? { images: [new URL(post.metadata.image, siteOrigin()).href] } : {}),
    },
  }
}

export default async function PostPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params
  const joined = slug.join("/")
  const post = getPostBySlug(joined)
  const related = (await getPosts()).filter(item => item.slug.startsWith(joined + "/"))
  if (!post && !related.length) notFound()
  const parent = slug.slice(0, -1)
  if (post) return (
    <>
      <ContentArticle {...post.metadata} title={post.metadata.title ?? slug.at(-1) ?? joined} content={post.content}
        backHref={parent.length ? contentHref("posts", parent) : "/posts"} backLabel={parent.length ? folderLabel(parent.at(-1)!) : "All posts"} />
      {!!related.length && <section className="mx-auto max-w-3xl space-y-6 pb-10"><h2 className="text-2xl font-semibold">In this series</h2><ContentSearch entries={related.map(postEntry)} prefix={slug} label="posts" columns={1} /></section>}
    </>
  )
  return (
    <main className="space-y-8 py-10">
      <BackLink href={parent.length ? contentHref("posts", parent) : "/posts"}>{parent.length ? folderLabel(parent.at(-1)!) : "All posts"}</BackLink>
      <h1 className="text-4xl font-bold">{folderLabel(slug.at(-1) ?? "")}</h1>
      <ContentSearch entries={related.map(postEntry)} prefix={slug} label="posts" columns={1} />
    </main>
  )
}
