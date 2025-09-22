"use client"

import { Search, RefreshCw, Lightbulb } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

interface SearchEmptyStateProps {
  query: string
  onClearSearch: () => void
  onTrySuggestion?: (suggestion: string) => void
}

const suggestions = [
  "React 18",
  "TypeScript",
  "Next.js",
  "CSS Grid",
  "性能优化",
  "设计系统"
]

export function SearchEmptyState({ query, onClearSearch, onTrySuggestion }: SearchEmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="mb-6">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4 mx-auto">
          <Search className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold mb-2">没有找到相关结果</h3>
        <p className="text-muted-foreground mb-4">
          没有找到与 "<span className="font-medium">{query}</span>" 相关的内容
        </p>
      </div>

      <div className="space-y-4 max-w-md">
        {/* 建议操作 */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <Lightbulb className="h-5 w-5 text-yellow-500 mt-0.5" />
              <div className="text-left">
                <h4 className="font-medium mb-2">搜索建议</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• 检查拼写是否正确</li>
                  <li>• 尝试使用更简单的关键词</li>
                  <li>• 使用同义词或相关词汇</li>
                  <li>• 减少搜索词的数量</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 推荐搜索 */}
        {onTrySuggestion && (
          <div>
            <h4 className="text-sm font-medium mb-3">试试这些热门搜索</h4>
            <div className="flex flex-wrap gap-2 justify-center">
              {suggestions.map((suggestion) => (
                <Button
                  key={suggestion}
                  variant="outline"
                  size="sm"
                  onClick={() => onTrySuggestion(suggestion)}
                  className="text-xs"
                >
                  {suggestion}
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* 清除搜索 */}
        <Button
          variant="ghost"
          onClick={onClearSearch}
          className="text-muted-foreground hover:text-foreground"
        >
          <RefreshCw className="h-4 w-4 mr-2" />
          清除搜索条件
        </Button>
      </div>
    </div>
  )
}
