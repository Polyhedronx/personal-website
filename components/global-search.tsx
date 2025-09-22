"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { Search, X, Clock, Tag, Calendar, Trash2 } from "lucide-react"
import { SearchSuggestions } from "@/components/search-suggestions"
import { SearchEmptyState } from "@/components/search-empty-state"
import { useSearchShortcut } from "@/hooks/use-search-shortcut"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { toast } from "sonner"

// 搜索数据类型
interface SearchResult {
  id: number
  title: string
  excerpt: string
  date: string
  tags: string[]
  category: string
  type: 'blog' | 'qa'
  url: string
}

// 搜索历史类型
interface SearchHistory {
  id: string
  query: string
  timestamp: number
  resultCount: number
}

export function GlobalSearch() {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<SearchResult[]>([])
  const [history, setHistory] = useState<SearchHistory[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  // 使用搜索快捷键
  useSearchShortcut({ onOpen: () => setIsOpen(true), isOpen })

  // 搜索数据 - 与博客数据保持一致
  const searchData: SearchResult[] = [
    // 博客文章 - 与 app/blog/[id]/page.tsx 中的 blogPosts 保持一致
    {
      id: 1,
      title: "React 18 新特性深度解析",
      excerpt: "深入了解 React 18 带来的并发特性、自动批处理和新的 Hooks。这些新特性将如何改变我们的开发方式，以及如何在现有项目中逐步采用这些特性。",
      date: "2025-09-22",
      tags: ["React", "JavaScript", "前端"],
      category: "技术分享",
      type: "blog",
      url: "/blog/1"
    },
    {
      id: 2,
      title: "Next.js 14 App Router 最佳实践",
      excerpt: "探索 Next.js 14 App Router 的最佳实践，包括路由设计、数据获取策略、缓存优化等。",
      date: "2025-09-18",
      tags: ["Next.js", "React", "全栈"],
      category: "框架教程",
      type: "blog",
      url: "/blog/2"
    },
    {
      id: 3,
      title: "TypeScript 高级类型技巧",
      excerpt: "掌握 TypeScript 的高级类型系统，提升代码的类型安全性和开发效率。",
      date: "2025-09-15",
      tags: ["TypeScript", "类型系统"],
      category: "语言特性",
      type: "blog",
      url: "/blog/3"
    },
    {
      id: 4,
      title: "CSS Grid 布局完全指南",
      excerpt: "从基础到高级，全面掌握 CSS Grid 布局系统。包含实际案例和最佳实践，让你的布局技能更上一层楼。",
      date: "2025-09-12",
      tags: ["CSS", "布局", "前端"],
      category: "样式设计",
      type: "blog",
      url: "/blog/4"
    },
    {
      id: 5,
      title: "Node.js 性能优化实战",
      excerpt: "分享 Node.js 应用性能优化的实战经验，包括内存管理、异步处理、数据库优化等方面。",
      date: "2025-09-08",
      tags: ["Node.js", "性能优化", "后端"],
      category: "后端开发",
      type: "blog",
      url: "/blog/5"
    },
    {
      id: 6,
      title: "设计系统构建指南",
      excerpt: "如何从零开始构建一个完整的设计系统，包括组件库、设计规范和开发工具链。",
      date: "2025-09-05",
      tags: ["设计系统", "UI/UX", "组件库"],
      category: "设计开发",
      type: "blog",
      url: "/blog/6"
    },
    {
      id: 7,
      title: "微前端架构实践",
      excerpt: "探讨微前端架构的设计理念、技术选型和实施策略，以及在大型项目中的应用经验。",
      date: "2025-09-01",
      tags: ["微前端", "架构设计", "工程化"],
      category: "架构设计",
      type: "blog",
      url: "/blog/7"
    },
    {
      id: 8,
      title: "Web 性能监控与优化",
      excerpt: "建立完整的 Web 性能监控体系，从指标收集到性能优化的全流程实践。",
      date: "2025-08-28",
      tags: ["性能优化", "监控", "Web"],
      category: "性能优化",
      type: "blog",
      url: "/blog/8"
    },
    {
      id: 9,
      title: "如何更新个人网站博客",
      excerpt: "详细说明如何更新个人网站的博客内容，包括文章添加、图片管理和部署流程。",
      date: "2025-08-25",
      tags: ["教程", "网站管理", "博客"],
      category: "教程指南",
      type: "blog",
      url: "/blog/9"
    },
    // Q&A 数据
    {
      id: "qa-1",
      title: "如何开始学习前端开发？",
      excerpt: "从HTML、CSS、JavaScript基础开始，逐步学习框架和工具。",
      date: "2025-08-20",
      tags: ["前端", "学习路线"],
      category: "学习建议",
      type: "qa",
      url: "/qa#qa-1"
    },
    {
      id: "qa-2",
      title: "React 和 Vue 哪个更适合新手？",
      excerpt: "React生态更广，Vue上手更快，选择取决于个人偏好和项目需求。",
      date: "2025-08-19",
      tags: ["React", "Vue", "框架选择"],
      category: "技术选型",
      type: "qa",
      url: "/qa#qa-2"
    },
    {
      id: "qa-3",
      title: "如何提高代码质量？",
      excerpt: "编写清晰的注释、遵循编码规范、进行代码审查和自动化测试。",
      date: "2025-08-17",
      tags: ["代码质量", "最佳实践"],
      category: "代码质量",
      type: "qa",
      url: "/qa#qa-3"
    }
  ]

  // 加载搜索历史
  useEffect(() => {
    const savedHistory = localStorage.getItem('search-history')
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory))
    }
  }, [])

  // 搜索功能 - 只执行搜索，不记录历史
  const performSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([])
      return []
    }

    setIsLoading(true)
    
    // 模拟搜索延迟
    await new Promise(resolve => setTimeout(resolve, 300))
    
    const filteredResults = searchData.filter(item => 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase())
    )

    setResults(filteredResults)
    setIsLoading(false)
    
    return filteredResults
  }

  // 保存搜索历史 - 只有用户主动提交时才调用
  const saveSearchHistory = (searchQuery: string, resultCount: number) => {
    const newHistoryItem: SearchHistory = {
      id: Date.now().toString(),
      query: searchQuery,
      timestamp: Date.now(),
      resultCount: resultCount
    }
    
    const updatedHistory = [
      newHistoryItem,
      ...history.filter(item => item.query !== searchQuery)
    ].slice(0, 10) // 只保留最近10条

    setHistory(updatedHistory)
    localStorage.setItem('search-history', JSON.stringify(updatedHistory))

    // 更新搜索统计
    const savedStats = localStorage.getItem('search-stats')
    const stats = savedStats ? JSON.parse(savedStats) : []
    const existingStat = stats.find((stat: any) => stat.query === searchQuery)
    
    if (existingStat) {
      existingStat.count += 1
      existingStat.timestamp = Date.now()
    } else {
      stats.push({
        query: searchQuery,
        count: 1,
        timestamp: Date.now()
      })
    }
    
    localStorage.setItem('search-stats', JSON.stringify(stats))
  }

  // 处理搜索输入 - 实时搜索，不记录历史
  const handleSearch = (value: string) => {
    setQuery(value)
    if (value.trim()) {
      performSearch(value)
      setShowSuggestions(true)
    } else {
      setResults([])
      setShowSuggestions(false)
    }
  }

  // 处理搜索提交 - 用户主动提交时记录历史
  const handleSearchSubmit = async (searchQuery: string) => {
    if (!searchQuery.trim()) return
    
    const searchResults = await performSearch(searchQuery)
    saveSearchHistory(searchQuery, searchResults.length)
    setShowSuggestions(false)
  }

  // 处理搜索结果点击
  const handleResultClick = (result: SearchResult) => {
    // 点击搜索结果时也记录搜索历史
    if (query.trim()) {
      saveSearchHistory(query, results.length)
    }
    
    router.push(result.url)
    setIsOpen(false)
    setQuery("")
    setResults([])
    setShowSuggestions(false)
  }

  // 处理历史记录点击
  const handleHistoryClick = (historyItem: SearchHistory) => {
    setQuery(historyItem.query)
    performSearch(historyItem.query)
    setShowSuggestions(true)
    // 点击历史记录时不重复记录，因为已经是历史记录了
  }

  // 清除搜索历史
  const clearHistory = () => {
    setHistory([])
    localStorage.removeItem('search-history')
    toast.success('搜索历史已清除')
  }

  // 清除所有搜索相关数据
  const clearAllSearchData = () => {
    localStorage.removeItem('search-history')
    localStorage.removeItem('search-stats')
    setHistory([])
    setQuery("")
    setResults([])
    setShowSuggestions(false)
    toast.success('所有搜索数据已清除')
  }

  // 键盘事件处理
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setIsOpen(false)
      setQuery("")
      setResults([])
      setShowSuggestions(false)
    } else if (e.key === 'Enter') {
      // 用户按Enter键时提交搜索并记录历史
      handleSearchSubmit(query)
    }
  }

  // 高亮搜索词
  const highlightText = (text: string, query: string) => {
    if (!query.trim()) return text
    
    const regex = new RegExp(`(${query})`, 'gi')
    const parts = text.split(regex)
    
    return parts.map((part, index) => 
      regex.test(part) ? (
        <mark key={index} className="bg-yellow-200 dark:bg-yellow-800 px-1 rounded">
          {part}
        </mark>
      ) : part
    )
  }

  return (
    <>
      {/* 搜索按钮 */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsOpen(true)}
        className="relative group w-9 h-9 hover:scale-110 transition-transform duration-200"
        title="搜索 (Ctrl+K)"
      >
        <Search className="h-4 w-4 group-hover:scale-110 transition-transform duration-200" />
        <span className="sr-only">搜索</span>
        {/* 快捷键提示 */}
        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-popover text-popover-foreground text-xs px-2 py-1 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
          Ctrl+K
        </div>
      </Button>

      {/* 搜索对话框 */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-start justify-center pt-20 px-4">
          <div className="bg-background border rounded-lg shadow-lg w-full max-w-2xl max-h-[80vh] overflow-hidden">
            {/* 搜索输入 */}
            <div className="p-4 border-b">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  ref={inputRef}
                  placeholder="搜索文章、问题..."
                  value={query}
                  onChange={(e) => handleSearch(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="pl-10 pr-10"
                  autoFocus
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsOpen(false)}
                  className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* 搜索结果 */}
            <div className="max-h-96 overflow-y-auto">
              {isLoading ? (
                <div className="p-8 text-center text-muted-foreground">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
                  搜索中...
                </div>
              ) : query.trim() ? (
                results.length > 0 ? (
                  <div className="p-2">
                    <div className="text-sm text-muted-foreground mb-2 px-2">
                      找到 {results.length} 个结果
                    </div>
                    {results.map((result) => (
                      <Card
                        key={`${result.type}-${result.id}`}
                        className="mb-2 cursor-pointer hover:bg-accent transition-colors"
                        onClick={() => handleResultClick(result)}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="font-medium text-sm line-clamp-1">
                              {highlightText(result.title, query)}
                            </h3>
                            <Badge variant="secondary" className="text-xs ml-2">
                              {result.type === 'blog' ? '文章' : '问答'}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                            {highlightText(result.excerpt, query)}
                          </p>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {result.date}
                            </div>
                            <div className="flex items-center gap-1">
                              <Tag className="h-3 w-3" />
                              {result.category}
                            </div>
                            <div className="flex gap-1">
                              {result.tags.slice(0, 2).map((tag) => (
                                <Badge key={tag} variant="outline" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <SearchEmptyState
                    query={query}
                    onClearSearch={() => {
                      setQuery("")
                      setResults([])
                      setShowSuggestions(false)
                    }}
                    onTrySuggestion={handleSearch}
                  />
                )
              ) : (
                <div className="p-4">
                  {/* 搜索历史 */}
                  {history.length > 0 && (
                    <div className="mb-6">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-sm font-medium">最近搜索</h3>
                        <div className="flex gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={clearHistory}
                            className="text-xs text-muted-foreground hover:text-foreground"
                          >
                            清除历史
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={clearAllSearchData}
                            className="text-xs text-destructive hover:text-destructive flex items-center gap-1"
                          >
                            <Trash2 className="h-3 w-3" />
                            清除所有
                          </Button>
                        </div>
                      </div>
                      <div className="space-y-1">
                        {history.slice(0, 5).map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center justify-between p-2 rounded hover:bg-accent cursor-pointer"
                            onClick={() => handleHistoryClick(item)}
                          >
                            <div className="flex items-center gap-2">
                              <Clock className="h-3 w-3 text-muted-foreground" />
                              <span className="text-sm">{item.query}</span>
                            </div>
                            <span className="text-xs text-muted-foreground">
                              {item.resultCount} 个结果
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 搜索建议 */}
                  <SearchSuggestions
                    query={query}
                    onSuggestionClick={handleSearch}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
