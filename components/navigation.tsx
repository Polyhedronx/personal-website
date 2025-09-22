"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Github, Play, Heart, Home, BookOpen, HelpCircle, Search, Settings, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { ThemeToggle } from "@/components/theme-toggle"
import { FontSizeToggle } from "@/components/font-size-toggle"
import { GlobalSearch } from "@/components/global-search"
import { cn } from "@/lib/utils"
import { useState } from "react"

const navigation = [
  { name: "首页", href: "/", icon: Home, tooltip: "返回网站首页，查看最新内容" },
  { name: "博客", href: "/blog", icon: BookOpen, tooltip: "浏览技术博客文章，学习编程知识" },
  { name: "Q&A", href: "/qa", icon: HelpCircle, tooltip: "常见问题解答，快速找到答案" },
  { name: "搜索", href: "/search", icon: Search, tooltip: "搜索中心，查看搜索统计和热门查询" },
  { name: "设置", href: "/settings", icon: Settings, tooltip: "个人设置和缓存管理" },
]

const socialLinks = [
  { name: "GitHub", href: "https://github.com/Polyhedronx", icon: Github, tooltip: "访问我的GitHub主页，查看开源项目" },
  { name: "Bilibili", href: "https://b23.tv/3QQPcio", icon: Play, tooltip: "访问我的哔哩哔哩主页，观看技术视频" },
  { name: "小红书", href: "https://www.xiaohongshu.com/user/profile/62a046820000000019029bf2", icon: Heart, tooltip: "访问我的小红书主页，分享生活点滴" },
]

export function Navigation() {
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center space-x-8">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Link href="/" className="flex items-center space-x-2 ml-4 group">
                  <span className="font-bold text-lg group-hover:text-primary transition-colors">polyhedron.top</span>
                </Link>
              </TooltipTrigger>
              <TooltipContent>
                <p>个人网站首页 - 探索我的技术世界</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          {/* 桌面端导航 */}
          <nav className="hidden md:flex items-center space-x-6">
            <TooltipProvider>
              {navigation.map((item) => (
                <Tooltip key={item.name}>
                  <TooltipTrigger asChild>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center space-x-2 text-sm font-medium transition-all duration-200 hover:text-primary hover:scale-105",
                        pathname === item.href ? "text-primary" : "text-muted-foreground",
                      )}
                    >
                      <item.icon className="h-4 w-4" />
                      <span>{item.name}</span>
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{item.tooltip}</p>
                  </TooltipContent>
                </Tooltip>
              ))}
            </TooltipProvider>
          </nav>
        </div>

        <div className="flex items-center space-x-2">
          {/* 社交媒体链接 - 桌面端 */}
          <div className="hidden sm:flex items-center space-x-1">
            <TooltipProvider>
              {socialLinks.map((link) => (
                <Tooltip key={link.name}>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" className="w-9 h-9 hover:scale-110 transition-transform duration-200" asChild>
                      <Link href={link.href} target="_blank" rel="noopener noreferrer">
                        <link.icon className="h-4 w-4" />
                        <span className="sr-only">{link.name}</span>
                      </Link>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{link.tooltip}</p>
                  </TooltipContent>
                </Tooltip>
              ))}
            </TooltipProvider>
          </div>

          {/* 功能按钮 */}
          <TooltipProvider>
            <div className="flex items-center space-x-1">
              <Tooltip>
                <TooltipTrigger asChild>
                  <div>
                    <GlobalSearch />
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>全局搜索 (Ctrl+K) - 快速查找文章和内容</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <div>
                    <FontSizeToggle />
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>调整字体大小 - 选择适合的阅读体验</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <div>
                    <ThemeToggle />
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>切换主题 - 在明亮和暗黑模式间切换</p>
                </TooltipContent>
              </Tooltip>

              {/* 移动端菜单按钮 */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="md:hidden w-9 h-9 hover:scale-110 transition-transform duration-200"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  >
                    {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                    <span className="sr-only">切换菜单</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{isMobileMenuOpen ? "关闭菜单" : "打开菜单"}</p>
                </TooltipContent>
              </Tooltip>
            </div>
          </TooltipProvider>
        </div>
      </div>

      {/* 移动端菜单 */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t bg-background/95 backdrop-blur">
          <div className="container py-4 space-y-4">
            {/* 移动端导航链接 */}
            <nav className="space-y-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 hover:bg-accent hover:text-accent-foreground",
                    pathname === item.href ? "bg-accent text-accent-foreground" : "text-muted-foreground",
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.name}</span>
                </Link>
              ))}
            </nav>

            {/* 移动端社交媒体链接 */}
            <div className="pt-4 border-t">
              <p className="text-xs text-muted-foreground mb-2 px-3">社交媒体</p>
              <div className="flex space-x-2">
                {socialLinks.map((link) => (
                  <Button
                    key={link.name}
                    variant="ghost"
                    size="sm"
                    className="flex-1 justify-start"
                    asChild
                  >
                    <Link href={link.href} target="_blank" rel="noopener noreferrer">
                      <link.icon className="h-4 w-4 mr-2" />
                      {link.name}
                    </Link>
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
