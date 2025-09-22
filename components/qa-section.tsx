"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ChevronDown, ChevronUp, Search, MessageCircle } from "lucide-react"
import { cn } from "@/lib/utils"

const qaData = [
  {
    id: 1,
    question: "你是如何开始学习编程的？",
    answer:
      "我是在大学期间开始接触编程的，最初学的是 C 语言。后来对 Web 开发产生了兴趣，开始自学 HTML、CSS 和 JavaScript。通过大量的实践项目和开源贡献，逐步提升了自己的技能。我认为最重要的是保持好奇心和持续学习的态度。",
    category: "学习经历",
    tags: ["编程入门", "学习方法"],
  },
  {
    id: 2,
    question: "你推荐哪些前端学习资源？",
    answer:
      "我推荐以下资源：1) MDN Web Docs - 最权威的 Web 技术文档；2) freeCodeCamp - 免费的编程课程；3) JavaScript.info - 深入学习 JavaScript；4) React 官方文档 - 学习 React 的最佳起点；5) YouTube 上的技术频道如 Traversy Media、The Net Ninja 等。记住，理论学习要结合实际项目练习。",
    category: "学习资源",
    tags: ["前端", "学习资源", "推荐"],
  },
  {
    id: 3,
    question: "如何平衡工作和持续学习？",
    answer:
      "这确实是个挑战。我的方法是：1) 制定明确的学习计划，每天至少投入 1-2 小时；2) 利用碎片时间，比如通勤时听技术播客；3) 将学习内容与工作项目结合，学以致用；4) 参与开源项目，在实践中学习；5) 定期总结和分享，通过写博客巩固知识。关键是保持一致性，而不是偶尔的长时间学习。",
    category: "职业发展",
    tags: ["时间管理", "学习方法", "工作平衡"],
  },
  {
    id: 4,
    question: "你如何选择技术栈？",
    answer:
      "选择技术栈时我会考虑：1) 项目需求和目标；2) 团队的技术背景；3) 技术的成熟度和社区支持；4) 学习成本和开发效率；5) 长期维护性。对于个人项目，我倾向于选择自己熟悉且有发展前景的技术。对于团队项目，会更多考虑团队整体能力和项目约束。",
    category: "技术选择",
    tags: ["技术栈", "决策", "项目管理"],
  },
  {
    id: 5,
    question: "遇到技术难题时你是如何解决的？",
    answer:
      "我的解决流程是：1) 仔细阅读错误信息，理解问题本质；2) 查阅官方文档和 API 说明；3) 在 Stack Overflow、GitHub Issues 中搜索类似问题；4) 尝试最小化复现问题；5) 如果还是无法解决，会向同事或社区求助。重要的是要有耐心，并且把解决过程记录下来，避免重复踩坑。",
    category: "问题解决",
    tags: ["调试", "问题解决", "学习方法"],
  },
  {
    id: 6,
    question: "你对新手程序员有什么建议？",
    answer:
      "给新手的建议：1) 打好基础，不要急于学习框架而忽略基本概念；2) 多写代码，理论要结合实践；3) 学会阅读文档和源码；4) 培养良好的编码习惯和代码规范；5) 积极参与开源项目和技术社区；6) 不要害怕犯错，错误是最好的老师；7) 保持好奇心和学习热情。记住，编程是一个需要持续学习的领域。",
    category: "新手指导",
    tags: ["新手建议", "学习方法", "职业发展"],
  },
  {
    id: 7,
    question: "你是如何保持技术敏感度的？",
    answer:
      "我通过以下方式保持技术敏感度：1) 订阅技术博客和新闻网站如 Hacker News、Dev.to；2) 关注技术大牛的 Twitter 和博客；3) 参加技术会议和 Meetup；4) 定期查看 GitHub Trending；5) 阅读技术书籍和论文；6) 参与技术讨论和分享。关键是要有选择性地获取信息，避免信息过载。",
    category: "技术趋势",
    tags: ["技术趋势", "学习方法", "信息获取"],
  },
  {
    id: 8,
    question: "你如何进行代码 Review？",
    answer:
      "代码 Review 时我关注：1) 代码逻辑是否正确；2) 是否遵循团队的编码规范；3) 性能和安全性考虑；4) 代码可读性和可维护性；5) 测试覆盖率；6) 文档和注释的完整性。我会提供建设性的反馈，不仅指出问题，还会解释原因和提供改进建议。同时也要保持开放的心态接受他人的建议。",
    category: "代码质量",
    tags: ["代码审查", "团队协作", "代码质量"],
  },
]

const categories = [
  "全部",
  "学习经历",
  "学习资源",
  "职业发展",
  "技术选择",
  "问题解决",
  "新手指导",
  "技术趋势",
  "代码质量",
]

export function QASection() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("全部")
  const [expandedItems, setExpandedItems] = useState<number[]>([])

  const filteredQA = qaData.filter((item) => {
    const matchesSearch =
      item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))

    const matchesCategory = selectedCategory === "全部" || item.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  const toggleExpanded = (id: number) => {
    setExpandedItems((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  return (
    <div className="space-y-8">
      {/* 搜索和筛选 */}
      <div className="space-y-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="搜索问题..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className="text-sm"
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Q&A 列表 */}
      <div className="space-y-4">
        {filteredQA.map((item) => {
          const isExpanded = expandedItems.includes(item.id)
          return (
            <Card key={item.id} className="transition-all duration-200 hover:shadow-md">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center space-x-2">
                      <Badge variant="secondary" className="text-xs">
                        {item.category}
                      </Badge>
                    </div>
                    <CardTitle
                      className="text-lg leading-tight text-balance cursor-pointer"
                      onClick={() => toggleExpanded(item.id)}
                    >
                      <div className="flex items-center space-x-2">
                        <MessageCircle className="h-5 w-5 text-primary flex-shrink-0" />
                        <span>{item.question}</span>
                      </div>
                    </CardTitle>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => toggleExpanded(item.id)}
                    className="ml-4 flex-shrink-0"
                  >
                    {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </Button>
                </div>
              </CardHeader>

              <CardContent
                className={cn("transition-all duration-300 overflow-hidden", isExpanded ? "pb-6" : "pb-0 max-h-0")}
              >
                <div className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed text-pretty">{item.answer}</p>
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {filteredQA.length === 0 && (
        <div className="text-center py-12">
          <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground text-lg">没有找到匹配的问题</p>
          <Button
            variant="outline"
            onClick={() => {
              setSearchTerm("")
              setSelectedCategory("全部")
            }}
            className="mt-4"
          >
            清除筛选条件
          </Button>
        </div>
      )}
    </div>
  )
}
