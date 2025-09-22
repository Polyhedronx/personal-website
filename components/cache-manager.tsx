"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trash2, RefreshCw, Database, Clock, Search, Settings } from "lucide-react"
import { toast } from "sonner"

interface CacheItem {
  key: string
  name: string
  description: string
  size: number
  lastModified: number
  icon: React.ComponentType<{ className?: string }>
}

export function CacheManager() {
  const [cacheItems, setCacheItems] = useState<CacheItem[]>([])
  const [isClearing, setIsClearing] = useState(false)

  // 获取缓存信息
  const getCacheInfo = () => {
    const items: CacheItem[] = []

    // 搜索历史
    const searchHistory = localStorage.getItem('search-history')
    if (searchHistory) {
      const history = JSON.parse(searchHistory)
      items.push({
        key: 'search-history',
        name: '搜索历史',
        description: `最近 ${history.length} 次搜索记录`,
        size: new Blob([searchHistory]).size,
        lastModified: history[0]?.timestamp || 0,
        icon: Search
      })
    }

    // 搜索统计
    const searchStats = localStorage.getItem('search-stats')
    if (searchStats) {
      const stats = JSON.parse(searchStats)
      items.push({
        key: 'search-stats',
        name: '搜索统计',
        description: `${stats.length} 个搜索关键词统计`,
        size: new Blob([searchStats]).size,
        lastModified: Math.max(...stats.map((s: any) => s.timestamp), 0),
        icon: Database
      })
    }

    // 字体大小设置
    const fontSize = localStorage.getItem('font-size')
    if (fontSize) {
      items.push({
        key: 'font-size',
        name: '字体设置',
        description: `当前字体大小: ${fontSize}`,
        size: new Blob([fontSize]).size,
        lastModified: Date.now(),
        icon: Settings
      })
    }

    // 主题设置
    const theme = localStorage.getItem('theme')
    if (theme) {
      items.push({
        key: 'theme',
        name: '主题设置',
        description: `当前主题: ${theme}`,
        size: new Blob([theme]).size,
        lastModified: Date.now(),
        icon: Settings
      })
    }

    // 其他可能的缓存项
    const otherKeys = ['recent-searches', 'user-preferences', 'app-settings']
    otherKeys.forEach(key => {
      const value = localStorage.getItem(key)
      if (value) {
        items.push({
          key,
          name: key.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()),
          description: `缓存数据`,
          size: new Blob([value]).size,
          lastModified: Date.now(),
          icon: Database
        })
      }
    })

    return items
  }

  // 加载缓存信息
  useEffect(() => {
    setCacheItems(getCacheInfo())
  }, [])

  // 清除单个缓存项
  const clearCacheItem = (key: string) => {
    try {
      localStorage.removeItem(key)
      setCacheItems(getCacheInfo())
      toast.success(`已清除 ${key} 缓存`)
    } catch (error) {
      toast.error('清除缓存失败')
    }
  }

  // 清除所有缓存
  const clearAllCache = async () => {
    setIsClearing(true)
    
    try {
      // 清除所有localStorage
      localStorage.clear()
      
      // 清除sessionStorage
      sessionStorage.clear()
      
      // 清除Service Worker缓存（如果存在）
      if ('caches' in window) {
        const cacheNames = await caches.keys()
        await Promise.all(
          cacheNames.map(cacheName => caches.delete(cacheName))
        )
      }
      
      // 重新加载页面以清除内存缓存
      setTimeout(() => {
        window.location.reload()
      }, 1000)
      
      toast.success('所有缓存已清除，页面将重新加载')
    } catch (error) {
      toast.error('清除缓存失败')
      setIsClearing(false)
    }
  }

  // 刷新缓存信息
  const refreshCacheInfo = () => {
    setCacheItems(getCacheInfo())
    toast.success('缓存信息已刷新')
  }

  // 格式化文件大小
  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 B'
    const k = 1024
    const sizes = ['B', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  // 格式化时间
  const formatTime = (timestamp: number) => {
    if (timestamp === 0) return '未知'
    const date = new Date(timestamp)
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    
    if (diff < 60000) return '刚刚'
    if (diff < 3600000) return `${Math.floor(diff / 60000)} 分钟前`
    if (diff < 86400000) return `${Math.floor(diff / 3600000)} 小时前`
    return date.toLocaleDateString()
  }

  // 计算总大小
  const totalSize = cacheItems.reduce((sum, item) => sum + item.size, 0)

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5" />
              缓存管理
            </CardTitle>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={refreshCacheInfo}
                className="flex items-center gap-2"
              >
                <RefreshCw className="h-4 w-4" />
                刷新
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={clearAllCache}
                disabled={isClearing || cacheItems.length === 0}
                className="flex items-center gap-2"
              >
                <Trash2 className="h-4 w-4" />
                {isClearing ? '清除中...' : '清除所有缓存'}
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* 缓存统计 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-muted/50 p-4 rounded-lg">
                <div className="text-2xl font-bold">{cacheItems.length}</div>
                <div className="text-sm text-muted-foreground">缓存项数量</div>
              </div>
              <div className="bg-muted/50 p-4 rounded-lg">
                <div className="text-2xl font-bold">{formatSize(totalSize)}</div>
                <div className="text-sm text-muted-foreground">总缓存大小</div>
              </div>
              <div className="bg-muted/50 p-4 rounded-lg">
                <div className="text-2xl font-bold">
                  {cacheItems.filter(item => item.key.includes('search')).length}
                </div>
                <div className="text-sm text-muted-foreground">搜索相关</div>
              </div>
            </div>

            {/* 缓存项列表 */}
            {cacheItems.length > 0 ? (
              <div className="space-y-3">
                <h3 className="text-lg font-semibold">缓存项详情</h3>
                {cacheItems.map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <div className="font-medium">{item.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {item.description}
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className="text-xs">
                            {formatSize(item.size)}
                          </Badge>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {formatTime(item.lastModified)}
                          </div>
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => clearCacheItem(item.key)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Database className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>暂无缓存数据</p>
              </div>
            )}

            {/* 清除说明 */}
            <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg">
              <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">
                清除缓存说明
              </h4>
              <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
                <li>• 清除搜索历史：删除所有搜索记录和统计</li>
                <li>• 清除设置：重置字体大小、主题等个人设置</li>
                <li>• 清除所有缓存：删除所有本地数据并重新加载页面</li>
                <li>• 清除后需要重新设置个人偏好</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
