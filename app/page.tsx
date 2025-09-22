import { HeroSection } from "@/components/hero-section"
import { RecentPosts } from "@/components/recent-posts"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <RecentPosts />
    </div>
  )
}
