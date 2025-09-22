import { SearchStats } from "@/components/search-stats"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Search, BarChart3, TrendingUp } from "lucide-react"

export default function SearchPage() {
  return (
    <div className="min-h-screen py-12 px-4">
      <div className="container max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight mb-4">搜索中心</h1>
          <p className="text-muted-foreground text-lg">
            查看搜索统计和热门内容
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 搜索统计 */}
          <div className="lg:col-span-2">
            <SearchStats />
          </div>

          {/* 搜索功能说明 */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="h-5 w-5" />
                  搜索功能
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">全局搜索</h4>
                  <p className="text-sm text-muted-foreground">
                    使用 <kbd className="px-2 py-1 bg-muted rounded text-xs">Ctrl+K</kbd> 或点击搜索图标打开全局搜索
                  </p>
                </div>
                <div>
                  <h4 className="font-medium mb-2">博客搜索</h4>
                  <p className="text-sm text-muted-foreground">
                    在博客页面使用高级搜索功能，支持按分类、标签、排序等筛选
                  </p>
                </div>
                <div>
                  <h4 className="font-medium mb-2">搜索建议</h4>
                  <p className="text-sm text-muted-foreground">
                    智能搜索建议，包括热门搜索和最近搜索
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  搜索技巧
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm">
                  <h4 className="font-medium mb-1">关键词搜索</h4>
                  <p className="text-muted-foreground">
                    使用相关技术关键词，如 "React"、"TypeScript"、"性能优化"
                  </p>
                </div>
                <div className="text-sm">
                  <h4 className="font-medium mb-1">标签筛选</h4>
                  <p className="text-muted-foreground">
                    使用标签快速找到特定主题的文章
                  </p>
                </div>
                <div className="text-sm">
                  <h4 className="font-medium mb-1">分类浏览</h4>
                  <p className="text-muted-foreground">
                    按技术分类浏览，如 "前端"、"后端"、"设计"
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  内容统计
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>博客文章</span>
                  <span className="font-medium">9 篇</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>技术分类</span>
                  <span className="font-medium">8 个</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>标签总数</span>
                  <span className="font-medium">25+ 个</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>问答内容</span>
                  <span className="font-medium">10+ 个</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
