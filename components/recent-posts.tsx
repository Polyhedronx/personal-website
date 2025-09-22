import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, ArrowRight } from "lucide-react"

const recentPosts = [
  {
    id: 1,
    title: "React 18 新特性深度解析",
    excerpt: "深入了解 React 18 带来的并发特性、自动批处理和新的 Hooks...",
    date: "2025-09-22",
    tags: ["React", "JavaScript"],
    readTime: "5 分钟阅读",
  },
  {
    id: 2,
    title: "Next.js 14 App Router 最佳实践",
    excerpt: "探索 Next.js 14 App Router 的最佳实践，包括路由设计、数据获取...",
    date: "2025-09-18",
    tags: ["Next.js", "React"],
    readTime: "8 分钟阅读",
  },
  {
    id: 3,
    title: "TypeScript 高级类型技巧",
    excerpt: "掌握 TypeScript 的高级类型系统，提升代码的类型安全性...",
    date: "2025-09-15",
    tags: ["TypeScript"],
    readTime: "6 分钟阅读",
  },
]

export function RecentPosts() {
  return (
    <section className="py-16 px-4 bg-muted/30">
      <div className="container max-w-6xl mx-auto">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold tracking-tight">最新文章</h2>
          <p className="text-muted-foreground text-lg">分享我的技术学习心得和开发经验</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {recentPosts.map((post) => (
            <Card key={post.id} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader className="pb-3">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-2">
                  <Calendar className="h-4 w-4" />
                  <span>{post.date}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>
                <CardTitle className="text-xl leading-tight text-balance">{post.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-pretty">{post.excerpt}</p>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <Link href={`/blog/${post.id}`} className="block">
                  <Button variant="ghost" className="w-full justify-between group">
                    阅读更多
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button asChild size="lg">
            <Link href="/blog">
              查看所有文章
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
