"use client"

import { useState, useEffect } from "react"
import { Search, Clock, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface SearchStatsProps {
  className?: string
}

interface SearchStat {
  query: string
  count: number
  timestamp: number
}

export function SearchStats({ className }: SearchStatsProps) {
  const [stats, setStats] = useState<SearchStat[]>([])
  const [totalSearches, setTotalSearches] = useState(0)

  useEffect(() => {
    // 从localStorage加载搜索统计
    const savedStats = localStorage.getItem('search-stats')
    if (savedStats) {
      const parsedStats = JSON.parse(savedStats)
      setStats(parsedStats)
      setTotalSearches(parsedStats.reduce((sum: number, stat: SearchStat) => sum + stat.count, 0))
    }
  }, [])

  // 获取热门搜索词
  const popularSearches = stats
    .sort((a, b) => b.count - a.count)
    .slice(0, 5)

  // 获取最近搜索
  const recentSearches = stats
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, 5)

  if (stats.length === 0) {
    return null
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {/* 搜索统计概览 */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Search className="h-5 w-5" />
            搜索统计
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{totalSearches}</div>
              <div className="text-sm text-muted-foreground">总搜索次数</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{stats.length}</div>
              <div className="text-sm text-muted-foreground">不同搜索词</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 热门搜索 */}
      {popularSearches.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              热门搜索
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {popularSearches.map((stat, index) => (
                <div key={stat.query} className="flex items-center justify-between">
                  <span className="text-sm font-medium">{stat.query}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-16 bg-muted rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full"
                        style={{
                          width: `${(stat.count / popularSearches[0].count) * 100}%`
                        }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground w-8 text-right">
                      {stat.count}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* 最近搜索 */}
      {recentSearches.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Clock className="h-4 w-4" />
              最近搜索
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              {recentSearches.map((stat) => (
                <div key={stat.query} className="flex items-center justify-between text-sm">
                  <span>{stat.query}</span>
                  <span className="text-xs text-muted-foreground">
                    {new Date(stat.timestamp).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
