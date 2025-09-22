# Cloudflare Pages 部署指南

## 🎉 部署就绪状态

✅ **所有检查已通过！** 你的网站已完全准备好部署到 Cloudflare Pages。

## 📊 部署统计

- **总文件数**: 53 个文件
- **总大小**: 3.00 MB
- **博客文章**: 9 篇
- **页面**: 5 个主要页面
- **静态资源**: 48 个文件

## 🚀 部署步骤

### 方法一：直接上传文件

1. **登录 Cloudflare Dashboard**
   - 访问 [dash.cloudflare.com](https://dash.cloudflare.com)
   - 使用你的 Cloudflare 账户登录

2. **进入 Pages 部分**
   - 在左侧导航栏点击 "Pages"
   - 选择你的项目或点击 "Create a project"

3. **上传文件**
   - 选择 "Upload assets" 方式
   - 将整个 `out` 文件夹的内容拖拽到上传区域
   - **重要**: 确保包含以下文件：
     - `index.html` (首页)
     - `404.html` (404页面)
     - `_headers` (安全头配置)
     - `_redirects` (重定向规则)
     - `blog/` 目录 (博客文章)
     - `_next/` 目录 (静态资源)

4. **配置项目设置**
   - 项目名称: `polyhedron-top` (或你喜欢的名称)
   - 生产分支: `main`
   - 构建命令: 留空 (因为是静态文件)
   - 构建输出目录: `/` (根目录)

5. **部署**
   - 点击 "Deploy site"
   - 等待部署完成 (通常需要 1-2 分钟)

### 方法二：使用 Wrangler CLI

1. **安装 Wrangler**
   ```bash
   npm install -g wrangler
   ```

2. **登录 Cloudflare**
   ```bash
   wrangler login
   ```

3. **部署到 Pages**
   ```bash
   wrangler pages deploy out --project-name=polyhedron-top
   ```

## ⚙️ 配置说明

### 安全头配置 (`_headers`)
```
# 安全头
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
X-XSS-Protection: 1; mode=block
Strict-Transport-Security: max-age=31536000

# 缓存配置
/_next/static/*: Cache-Control: public, max-age=31536000, immutable
*.png: Cache-Control: public, max-age=31536000
/*.html: Cache-Control: public, max-age=0, must-revalidate
```

### 重定向规则 (`_redirects`)
```
# 主重定向
/*    /index.html   200

# 页面重定向
/blog    /blog/index.html   200
/qa      /qa/index.html     200
/search  /search/index.html 200

# 博客文章重定向
/blog/*  /blog/:splat/index.html   200

# 404页面
/404     /404.html   200
```

## 🔧 部署后配置

### 1. 自定义域名
- 在 Cloudflare Pages 项目设置中
- 点击 "Custom domains"
- 添加你的域名 `polyhedron.top`
- 配置 DNS 记录

### 2. 环境变量 (如需要)
- 在项目设置中添加环境变量
- 例如: `NEXT_PUBLIC_SITE_URL=https://polyhedron.top`

### 3. 性能优化
- 启用 Cloudflare 的 CDN
- 配置缓存规则
- 启用 Brotli 压缩

## 📱 功能验证

部署完成后，请验证以下功能：

### ✅ 基本功能
- [ ] 首页正常加载
- [ ] 导航栏工作正常
- [ ] 主题切换功能
- [ ] 字体大小调整

### ✅ 博客功能
- [ ] 博客列表页面
- [ ] 博客文章详情页面
- [ ] 搜索功能
- [ ] 分类筛选
- [ ] 标签筛选

### ✅ 搜索功能
- [ ] 全局搜索 (Ctrl+K)
- [ ] 搜索建议
- [ ] 搜索历史
- [ ] 搜索结果高亮

### ✅ 其他页面
- [ ] Q&A 页面
- [ ] 搜索中心页面
- [ ] 404 页面

## 🐛 常见问题

### 问题1: 页面显示空白
**解决方案**: 检查 `_redirects` 文件是否正确上传

### 问题2: 样式不加载
**解决方案**: 检查 `_next/static/css/` 目录是否完整上传

### 问题3: 图片不显示
**解决方案**: 检查图片文件是否在正确位置

### 问题4: 搜索功能不工作
**解决方案**: 检查 JavaScript 文件是否正确加载

## 📈 性能监控

### Cloudflare Analytics
- 在 Cloudflare Dashboard 中查看访问统计
- 监控页面加载速度
- 查看错误日志

### 自定义监控
- 使用 Google Analytics
- 配置错误监控 (如 Sentry)
- 设置性能监控

## 🔄 更新部署

当你需要更新网站时：

1. **本地更新**
   ```bash
   # 修改代码后重新构建
   pnpm build
   ```

2. **重新部署**
   - 方法一: 重新上传 `out` 目录内容
   - 方法二: 使用 `wrangler pages deploy out`

3. **验证更新**
   - 检查新功能是否正常
   - 验证所有页面是否可访问

## 🎯 最佳实践

1. **定期备份**: 定期备份你的代码和配置
2. **版本控制**: 使用 Git 管理代码版本
3. **测试**: 部署前在本地充分测试
4. **监控**: 设置监控和告警
5. **优化**: 定期优化性能和用户体验

## 📞 技术支持

如果遇到问题，可以：
1. 查看 Cloudflare Pages 文档
2. 检查 Cloudflare 社区论坛
3. 联系 Cloudflare 技术支持
