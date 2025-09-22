"use client"

import * as React from "react"
import { Type } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const fontSizes = [
  { label: "小", value: "font-size-sm", size: "text-xs" },
  { label: "中", value: "font-size-base", size: "text-sm" },
  { label: "大", value: "font-size-lg", size: "text-base" },
  { label: "特大", value: "font-size-xl", size: "text-lg" },
  { label: "超大", value: "font-size-2xl", size: "text-xl" },
]

export function FontSizeToggle() {
  const [fontSize, setFontSize] = React.useState("font-size-base")

  React.useEffect(() => {
    // 从localStorage获取保存的字体大小
    const savedFontSize = localStorage.getItem("font-size")
    if (savedFontSize) {
      setFontSize(savedFontSize)
    }
  }, [])

  React.useEffect(() => {
    // 移除所有字体大小类
    fontSizes.forEach((size) => {
      document.body.classList.remove(size.value)
    })
    // 添加当前选择的字体大小类
    document.body.classList.add(fontSize)
    // 保存到localStorage
    localStorage.setItem("font-size", fontSize)
  }, [fontSize])

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="w-9 h-9 hover:scale-110 transition-transform duration-200 group">
          <Type className="h-4 w-4 group-hover:scale-110 transition-transform duration-200" />
          <span className="sr-only">调整字体大小</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-32">
        {fontSizes.map((size) => (
          <DropdownMenuItem
            key={size.value}
            onClick={() => setFontSize(size.value)}
            className={`flex items-center justify-between transition-colors duration-200 hover:bg-accent/50 ${fontSize === size.value ? "bg-accent" : ""}`}
          >
            <span>{size.label}</span>
            <span className={`${size.size} text-muted-foreground transition-all duration-200`}>Aa</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
