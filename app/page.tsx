import FeaturedProjects from "@/components/featuredProjects"
import Hero from "@/components/hero"
import RecentPosts from "@/components/recent-posts"
import FeaturedIdeas from "@/components/featuredIdeas"

export default function Home() {
  return (
    <main>
      <Hero />
      <RecentPosts />
      <FeaturedProjects />
      <FeaturedIdeas />
    </main>
  )
}
