import type { Metadata } from "next"
import ContentArticle from "@/components/contentArticle"
import bundled from "@/lib/generated/content.json"

export const metadata: Metadata = {
  title: "AI usage policy",
  description: "Our policy for responsible AI-assisted development, pull requests, review and open-source contributions.",
}

export default function AiPolicyPage() {
  return <ContentArticle title="AI usage policy" content={bundled.aiPolicy.replace(/^# AI usage policy\s*\n/, "")} backHref="/" backLabel="Home" />
}
