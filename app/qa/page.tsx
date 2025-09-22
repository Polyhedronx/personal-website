import { QASection } from "@/components/qa-section"
import { Card, CardContent } from "@/components/ui/card"
import { Mail } from "lucide-react"

export default function QAPage() {
  return (
    <div className="min-h-screen py-12 px-4">
      <div className="container max-w-4xl mx-auto">
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-4xl font-bold tracking-tight">常见问题</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-balance">
            这里收集了一些朋友们经常问到的问题，希望能对你有所帮助。如果你有其他问题，欢迎随时联系我。
          </p>
        </div>

        <QASection />

        {/* 联系卡片 */}
        <Card className="mt-12 bg-primary/5 border-primary/20">
          <CardContent className="p-8 text-center space-y-4">
            <div className="flex justify-center">
              <div className="p-3 bg-primary/10 rounded-full">
                <Mail className="h-6 w-6 text-primary" />
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-semibold">还有其他问题？</h3>
              <p className="text-muted-foreground">
                如果你没有找到想要的答案，或者有任何技术问题想要讨论，欢迎通过邮件联系我。
              </p>
              <p className="text-primary font-medium">neptunianidlemoment@gmail.com</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
