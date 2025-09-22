"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Calendar, Clock, Search, Tag } from "lucide-react"
import { SearchHighlight } from "@/components/search-highlight"

const blogPosts = [
  {
    id: 1,
    title: "React 18 新特性深度解析",
    excerpt:
      "深入了解 React 18 带来的并发特性、自动批处理和新的 Hooks。这些新特性将如何改变我们的开发方式，以及如何在现有项目中逐步采用这些特性。",
    date: "2025-09-22",
    tags: ["React", "JavaScript", "前端"],
    readTime: "5 分钟阅读",
    image: "/blog-react18.jpg",
    category: "技术分享",
  },
  {
    id: 2,
    title: "Next.js 14 App Router 最佳实践",
    excerpt: "探索 Next.js 14 App Router 的最佳实践，包括路由设计、数据获取策略、缓存优化等。",
    date: "2025-09-18",
    tags: ["Next.js", "React", "全栈"],
    readTime: "8 分钟阅读",
    image: "/blog-nextjs.jpg",
    category: "框架教程",
  },
  {
    id: 3,
    title: "TypeScript 高级类型技巧",
    excerpt: "掌握 TypeScript 的高级类型系统，提升代码的类型安全性和开发效率。",
    date: "2025-09-15",
    tags: ["TypeScript", "类型系统"],
    readTime: "6 分钟阅读",
    image: "/blog-typescript.jpg",
    category: "语言特性",
  },
  {
    id: 4,
    title: "CSS Grid 布局完全指南",
    excerpt: "从基础到高级，全面掌握 CSS Grid 布局系统。包含实际案例和最佳实践，让你的布局技能更上一层楼。",
    date: "2025-09-12",
    tags: ["CSS", "布局", "前端"],
    readTime: "10 分钟阅读",
    image: "/blog-css-grid.jpg",
    category: "样式设计",
  },
  {
    id: 5,
    title: "Node.js 性能优化实战",
    excerpt: "分享 Node.js 应用性能优化的实战经验，包括内存管理、异步处理、数据库优化等方面。",
    date: "2025-09-08",
    tags: ["Node.js", "性能优化", "后端"],
    readTime: "12 分钟阅读",
    image: "/blog-nodejs.jpg",
    category: "后端开发",
  },
  {
    id: 6,
    title: "设计系统构建指南",
    excerpt: "如何从零开始构建一个完整的设计系统，包括组件库、设计规范和开发工具链。",
    date: "2025-09-05",
    tags: ["设计系统", "UI/UX", "组件库"],
    readTime: "15 分钟阅读",
    image: "/blog-design-system.jpg",
    category: "设计开发",
  },
  {
    id: 7,
    title: "微前端架构实践",
    excerpt: "探讨微前端架构的设计理念、技术选型和实施策略，以及在大型项目中的应用经验。",
    date: "2025-09-01",
    tags: ["微前端", "架构设计", "工程化"],
    readTime: "18 分钟阅读",
    image: "/blog-microfrontend.jpg",
    category: "架构设计",
  },
  {
    id: 8,
    title: "Web 性能监控与优化",
    excerpt: "建立完整的 Web 性能监控体系，从指标收集到性能优化的全流程实践。",
    date: "2025-08-28",
    tags: ["性能优化", "监控", "Web"],
    readTime: "14 分钟阅读",
    image: "/blog-performance.jpg",
    category: "性能优化",
  },
  {
    id: 9,
    title: "如何更新个人网站博客",
    excerpt: "详细说明如何更新个人网站的博客内容，包括文章添加、图片管理和部署流程。",
    date: "2025-08-25",
    tags: ["教程", "网站管理", "博客"],
    readTime: "3 分钟阅读",
    image: "/blog-tutorial.jpg",
    category: "教程指南",
  },
]

const categories = [
  "全部",
  "技术分享",
  "框架教程",
  "语言特性",
  "样式设计",
  "后端开发",
  "设计开发",
  "架构设计",
  "性能优化",
  "教程指南",
]

export function BlogMasonry() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("全部")
  const [selectedTag, setSelectedTag] = useState("")
  const [sortBy, setSortBy] = useState<"date" | "title" | "readTime">("date")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")
  const [filteredPosts, setFilteredPosts] = useState(blogPosts)
  const [showAdvancedSearch, setShowAdvancedSearch] = useState(false)

  // 获取所有标签
  const allTags = Array.from(new Set(blogPosts.flatMap(post => post.tags)))

  useEffect(() => {
    let filtered = blogPosts

    // 按分类筛选
    if (selectedCategory !== "全部") {
      filtered = filtered.filter((post) => post.category === selectedCategory)
    }

    // 按标签筛选
    if (selectedTag) {
      filtered = filtered.filter((post) => post.tags.includes(selectedTag))
    }

    // 按搜索词筛选
    if (searchTerm) {
      filtered = filtered.filter(
        (post) =>
          post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
          post.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase())),
      )
    }

    // 排序
    filtered.sort((a, b) => {
      let aValue: string | number
      let bValue: string | number

      switch (sortBy) {
        case "title":
          aValue = a.title
          bValue = b.title
          break
        case "readTime":
          aValue = parseInt(a.readTime)
          bValue = parseInt(b.readTime)
          break
        case "date":
        default:
          aValue = new Date(a.date).getTime()
          bValue = new Date(b.date).getTime()
          break
      }

      if (sortOrder === "asc") {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0
      }
    })

    setFilteredPosts(filtered)
  }, [searchTerm, selectedCategory, selectedTag, sortBy, sortOrder])

  return (
    <div className="space-y-8">
      {/* 搜索和筛选 */}
      <div className="space-y-6">
        {/* 搜索栏 */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="搜索文章标题、内容、标签..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
                   <Button
                     variant="outline"
                     onClick={() => setShowAdvancedSearch(!showAdvancedSearch)}
                     className="w-full sm:w-auto hover:bg-primary hover:text-primary-foreground transition-colors duration-200"
                   >
                     {showAdvancedSearch ? "隐藏高级搜索" : "高级搜索"}
                   </Button>
        </div>

        {/* 高级搜索选项 */}
        {showAdvancedSearch && (
          <div className="bg-muted/50 p-4 rounded-lg space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* 排序选项 */}
              <div className="space-y-2">
                <label className="text-sm font-medium">排序方式</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as "date" | "title" | "readTime")}
                  className="w-full p-2 border rounded-md bg-background"
                >
                  <option value="date">发布日期</option>
                  <option value="title">标题</option>
                  <option value="readTime">阅读时间</option>
                </select>
              </div>

              {/* 排序顺序 */}
              <div className="space-y-2">
                <label className="text-sm font-medium">排序顺序</label>
                <select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value as "asc" | "desc")}
                  className="w-full p-2 border rounded-md bg-background"
                >
                  <option value="desc">降序</option>
                  <option value="asc">升序</option>
                </select>
              </div>

              {/* 标签筛选 */}
              <div className="space-y-2">
                <label className="text-sm font-medium">标签筛选</label>
                <select
                  value={selectedTag}
                  onChange={(e) => setSelectedTag(e.target.value)}
                  className="w-full p-2 border rounded-md bg-background"
                >
                  <option value="">全部标签</option>
                  {allTags.map((tag) => (
                    <option key={tag} value={tag}>
                      {tag}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* 清除筛选 */}
            <div className="flex justify-end">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearchTerm("")
                  setSelectedCategory("全部")
                  setSelectedTag("")
                  setSortBy("date")
                  setSortOrder("desc")
                }}
                className="hover:bg-destructive hover:text-destructive-foreground transition-colors duration-200"
              >
                清除所有筛选
              </Button>
            </div>
          </div>
        )}

                 {/* 分类筛选 */}
                 <div className="flex flex-wrap gap-2">
                   {categories.map((category) => (
                     <Button
                       key={category}
                       variant={selectedCategory === category ? "default" : "outline"}
                       size="sm"
                       onClick={() => setSelectedCategory(category)}
                       className="text-sm hover:scale-105 transition-transform duration-200"
                     >
                       {category}
                     </Button>
                   ))}
                 </div>

        {/* 搜索结果统计 */}
        {filteredPosts.length !== blogPosts.length && (
          <div className="text-sm text-muted-foreground">
            找到 {filteredPosts.length} 篇文章
            {(searchTerm || selectedCategory !== "全部" || selectedTag) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchTerm("")
                  setSelectedCategory("全部")
                  setSelectedTag("")
                }}
                className="ml-2 text-xs hover:bg-destructive hover:text-destructive-foreground transition-colors duration-200"
              >
                清除筛选
              </Button>
            )}
          </div>
        )}
      </div>

      {/* 瀑布流布局 */}
      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {filteredPosts.map((post) => (
          <div key={post.id} className="break-inside-avoid mb-6">
            <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group cursor-pointer">
              <div className="aspect-video bg-muted rounded-t-lg overflow-hidden">
                <img
                  src={`/abstract-geometric-shapes.png?height=200&width=400&query=${encodeURIComponent(post.title + " blog post illustration")}`}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <CardHeader className="pb-3">
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                  <div className="flex items-center space-x-2 group-hover:text-primary transition-colors">
                    <Calendar className="h-4 w-4" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center space-x-1 group-hover:text-primary transition-colors">
                    <Clock className="h-4 w-4" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <Badge variant="secondary" className="w-fit mb-2 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  {post.category}
                </Badge>

                <CardTitle className="text-xl leading-tight text-balance">
                  <Link href={`/blog/${post.id}`} className="hover:text-primary transition-colors group-hover:underline">
                    <SearchHighlight text={post.title} query={searchTerm} />
                  </Link>
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-pretty leading-relaxed group-hover:text-foreground transition-colors">
                  <SearchHighlight text={post.excerpt} query={searchTerm} />
                </p>

                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs group-hover:border-primary group-hover:text-primary transition-colors">
                      <Tag className="h-3 w-3 mr-1" />
                      <SearchHighlight text={tag} query={searchTerm} />
                    </Badge>
                  ))}
                </div>

                <Link href={`/blog/${post.id}`}>
                  <Button variant="ghost" className="w-full justify-start group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-200">
                    阅读全文
                    <span className="ml-auto group-hover:translate-x-1 transition-transform duration-200">→</span>
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">没有找到匹配的文章</p>
          <Button
            variant="outline"
            onClick={() => {
              setSearchTerm("")
              setSelectedCategory("全部")
            }}
            className="mt-4 hover:bg-destructive hover:text-destructive-foreground transition-colors duration-200"
          >
            清除筛选条件
          </Button>
        </div>
      )}
    </div>
  )
}
