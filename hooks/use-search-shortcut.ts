"use client"

import { useEffect } from "react"

interface UseSearchShortcutProps {
  onOpen: () => void
  isOpen: boolean
}

export function useSearchShortcut({ onOpen, isOpen }: UseSearchShortcutProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Ctrl/Cmd + K 打开搜索
      if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
        event.preventDefault()
        if (!isOpen) {
          onOpen()
        }
      }
      
      // ESC 关闭搜索
      if (event.key === 'Escape' && isOpen) {
        // 这个逻辑在组件内部处理
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onOpen, isOpen])
}
