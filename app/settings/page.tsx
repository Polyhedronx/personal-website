import { CacheManager } from "@/components/cache-manager"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Settings, Database, Shield, Info } from "lucide-react"

export default function SettingsPage() {
  return (
    <div className="min-h-screen py-12 px-4">
      <div className="container max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4 flex items-center gap-3">
            <Settings className="h-10 w-10" />
            设置中心
          </h1>
          <p className="text-muted-foreground text-lg">
            管理你的个人设置、缓存数据和隐私选项
          </p>
        </div>

        <div className="space-y-8">
          {/* 缓存管理 */}
          <CacheManager />

          {/* 隐私设置 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                隐私设置
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h3 className="font-medium">搜索历史记录</h3>
                    <p className="text-sm text-muted-foreground">
                      保存你的搜索历史以提供更好的搜索体验
                    </p>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    已启用
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h3 className="font-medium">搜索统计</h3>
                    <p className="text-sm text-muted-foreground">
                      收集搜索数据以改进搜索功能
                    </p>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    已启用
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h3 className="font-medium">个人设置保存</h3>
                    <p className="text-sm text-muted-foreground">
                      保存字体大小、主题等个人偏好设置
                    </p>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    已启用
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 关于信息 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="h-5 w-5" />
                关于
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-medium mb-2">网站信息</h3>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <p>版本: 1.0.0</p>
                      <p>构建时间: {new Date().toLocaleDateString()}</p>
                      <p>技术栈: Next.js 14 + TypeScript</p>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-medium mb-2">功能特性</h3>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <p>• 全局搜索功能</p>
                      <p>• 主题切换支持</p>
                      <p>• 响应式设计</p>
                      <p>• 缓存管理</p>
                    </div>
                  </div>
                </div>

                <div className="bg-muted/50 p-4 rounded-lg">
                  <h4 className="font-medium mb-2">数据存储说明</h4>
                  <p className="text-sm text-muted-foreground">
                    本网站使用浏览器的本地存储来保存你的个人设置和搜索历史。
                    所有数据都存储在本地，不会发送到服务器。
                    你可以随时通过上方的缓存管理功能清除这些数据。
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
