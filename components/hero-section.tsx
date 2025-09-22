import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Mail, Phone } from "lucide-react"

export function HeroSection() {
  return (
    <section className="py-20 px-4">
      <div className="container max-w-4xl mx-auto">
        <div className="text-center space-y-8">
          {/* 头像和基本信息 */}
          <div className="flex flex-col items-center space-y-6">
            <Avatar className="w-32 h-32 border-4 border-primary/20">
              <AvatarImage src="/professional-headshot.png" alt="个人头像" />
              <AvatarFallback className="text-2xl font-bold bg-primary text-primary-foreground"></AvatarFallback>
            </Avatar>

            <div className="space-y-2">
              <h1 className="text-4xl font-bold tracking-tight text-balance">
                你好，我是 <span className="text-primary">吴佳锦</span>
              </h1>
              <p className="text-xl text-muted-foreground text-balance">文字作者 & 技术学习者</p>
            </div>
          </div>

          {/* 个人简介 */}
          <div className="max-w-2xl mx-auto">
            <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
              热爱技术，专注于前端开发和用户体验设计。喜欢分享技术心得，
              致力于创造有价值的数字产品。在这里记录我的学习历程和技术思考。
              同时也十分喜爱文字创作，常常写一些小说、散文、诗歌等。
            </p>
          </div>

          {/* 技能标签 */}
          <div className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto">
            {["React", "Next.js", "TypeScript", "Node.js", "Python", "UI/UX设计", "技术写作"].map((skill) => (
              <Badge key={skill} variant="secondary" className="px-3 py-1">
                {skill}
              </Badge>
            ))}
          </div>

          {/* 联系信息卡片 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="flex items-center space-x-3 p-4">
                <div className="p-2 bg-primary/10 rounded-full">
                  <Mail className="h-4 w-4 text-primary" />
                </div>
                <div className="text-left min-w-0 flex-1">
                  <p className="text-sm font-medium">邮箱</p>
                  <p className="text-sm text-muted-foreground break-all">neptunianidlemoment@gmail.com</p>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="flex items-center space-x-3 p-4">
                <div className="p-2 bg-primary/10 rounded-full">
                  <Phone className="h-4 w-4 text-primary" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium">电话</p>
                  <p className="text-sm text-muted-foreground">+86 159-8949-0133</p>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="flex items-center space-x-3 p-4">
                <div className="p-2 bg-primary/10 rounded-full">
                  <MapPin className="h-4 w-4 text-primary" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium">位置</p>
                  <p className="text-sm text-muted-foreground">中国，广东，深圳</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
