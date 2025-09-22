import { BlogMasonry } from "@/components/blog-masonry"

export default function BlogPage() {
  return (
    <div className="min-h-screen py-12 px-4">
      <div className="container max-w-6xl mx-auto">
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-4xl font-bold tracking-tight">技术博客</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-balance">
            记录我的技术学习历程，分享开发经验和思考。希望这些内容能对你有所帮助。
          </p>
        </div>

        <BlogMasonry />
      </div>
    </div>
  )
}
