"use client"

import { useState, useEffect } from "react"
import { Search, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface SearchSuggestionsProps {
  query: string
  onSuggestionClick: (suggestion: string) => void
  className?: string
}

// 搜索建议数据
const suggestions = [
  { text: "React", category: "框架", popular: true },
  { text: "TypeScript", category: "语言", popular: true },
  { text: "Next.js", category: "框架", popular: true },
  { text: "CSS Grid", category: "样式", popular: false },
  { text: "性能优化", category: "技术", popular: true },
  { text: "设计系统", category: "设计", popular: false },
  { text: "微前端", category: "架构", popular: false },
  { text: "Node.js", category: "后端", popular: true },
  { text: "JavaScript", category: "语言", popular: true },
  { text: "前端开发", category: "技术", popular: false },
  { text: "Web 性能", category: "技术", popular: false },
  { text: "组件库", category: "开发", popular: false }
]

// 热门搜索
const trendingSearches = [
  "React 18",
  "TypeScript 类型",
  "Next.js 14",
  "CSS 布局",
  "性能监控"
]

export function SearchSuggestions({ query, onSuggestionClick, className }: SearchSuggestionsProps) {
  const [filteredSuggestions, setFilteredSuggestions] = useState(suggestions)

  // 过滤建议
  useEffect(() => {
    if (query.trim()) {
      const filtered = suggestions.filter(suggestion =>
        suggestion.text.toLowerCase().includes(query.toLowerCase())
      )
      setFilteredSuggestions(filtered)
    } else {
      setFilteredSuggestions(suggestions)
    }
  }, [query])

  // 处理建议点击
  const handleSuggestionClick = (suggestion: string) => {
    onSuggestionClick(suggestion)
  }

  if (!query.trim()) {
    return (
      <div className={`space-y-4 ${className}`}>
        {/* 热门搜索 */}
        <div>
          <h3 className="text-sm font-medium text-muted-foreground mb-2">热门搜索</h3>
          <div className="flex flex-wrap gap-2">
            {trendingSearches.map((search, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                onClick={() => handleSuggestionClick(search)}
                className="text-xs"
              >
                <TrendingUp className="h-3 w-3 mr-1" />
                {search}
              </Button>
            ))}
          </div>
        </div>

        {/* 搜索建议 */}
        <div>
          <h3 className="text-sm font-medium text-muted-foreground mb-2">搜索建议</h3>
          <div className="flex flex-wrap gap-2">
            {suggestions.slice(0, 8).map((suggestion, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                onClick={() => handleSuggestionClick(suggestion.text)}
                className="text-xs"
              >
                {suggestion.text}
                {suggestion.popular && (
                  <Badge variant="secondary" className="ml-1 text-xs">
                    热门
                  </Badge>
                )}
              </Button>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`space-y-2 ${className}`}>
      <h3 className="text-sm font-medium text-muted-foreground">搜索建议</h3>
      <div className="flex flex-wrap gap-2">
        {filteredSuggestions.slice(0, 6).map((suggestion, index) => (
          <Button
            key={index}
            variant="outline"
            size="sm"
            onClick={() => handleSuggestionClick(suggestion.text)}
            className="text-xs"
          >
            <Search className="h-3 w-3 mr-1" />
            {suggestion.text}
            <Badge variant="secondary" className="ml-1 text-xs">
              {suggestion.category}
            </Badge>
          </Button>
        ))}
      </div>
    </div>
  )
}
