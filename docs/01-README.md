# 个人网站项目 - Cloudflare Pages 部署指南

## 项目概述

这是一个基于 Next.js 14 构建的现代化个人网站，已经**完全适配Cloudflare Pages部署**。网站包含个人介绍、技术博客、常见问题等模块，适合作为个人品牌展示和技术分享平台。

## 技术栈

- **框架**: Next.js 14 (App Router) - 静态导出模式
- **语言**: TypeScript
- **样式**: Tailwind CSS + CSS Modules
- **UI组件**: Radix UI + shadcn/ui
- **字体**: Google Fonts (Space Grotesk, DM Sans, Geist Mono)
- **图标**: Lucide React
- **主题**: 支持明暗主题切换
- **部署**: Cloudflare Pages (静态托管)

## ✅ Cloudflare Pages 部署状态

**完全支持！** 项目已经配置为静态导出模式，可以直接在Cloudflare Pages上部署。

### 🔧 已完成的Cloudflare适配

1. ✅ **静态导出配置** - `next.config.mjs`
2. ✅ **移除Vercel依赖** - 清理了Vercel Analytics
3. ✅ **构建脚本优化** - 支持Cloudflare Pages构建
4. ✅ **路由配置** - 添加了`_redirects`和`_headers`文件
5. ✅ **Wrangler配置** - 创建了`wrangler.toml`配置文件

## 🚀 Cloudflare Pages 部署步骤

### 方式一：通过Cloudflare Dashboard（推荐）

1. **准备代码**
   ```bash
   # 确保所有修改已完成
   # 提交代码到Git仓库（GitHub/GitLab）
   ```

2. **登录Cloudflare**
   - 访问 [dash.cloudflare.com](https://dash.cloudflare.com)
   - 登录你的Cloudflare账户

3. **创建Pages项目**
   - 点击左侧菜单 "Pages"
   - 点击 "创建项目"
   - 选择 "连接到Git"

4. **连接Git仓库**
   - 选择你的Git提供商（GitHub/GitLab）
   - 选择你的仓库
   - 授权Cloudflare访问

5. **配置构建设置**
   ```
   项目名称: your-personal-website
   生产分支: main (或 master)
   构建命令: pnpm build
   构建输出目录: out
   ```

6. **部署**
   - 点击 "保存并部署"
   - 等待构建完成（通常2-5分钟）

### 方式二：使用Wrangler CLI

1. **安装Wrangler**
   ```bash
   npm install -g wrangler
   # 或
   pnpm add -g wrangler
   ```

2. **登录Cloudflare**
   ```bash
   wrangler login
   ```

3. **构建项目**
   ```bash
   pnpm build
   ```

4. **部署到Cloudflare Pages**
   ```bash
   wrangler pages deploy out --project-name=your-personal-website
   ```

### 方式三：GitHub Actions自动部署

创建 `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Cloudflare Pages

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Setup pnpm
        uses: pnpm/action-setup@v2
        with:
          version: latest
          
      - name: Install dependencies
        run: pnpm install
        
      - name: Build
        run: pnpm build
        
      - name: Deploy to Cloudflare Pages
        uses: cloudflare/pages-action@v1
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
          projectName: your-personal-website
          directory: out
```

## 📋 部署前检查清单

### 必须完成的修改：
- [ ] 修改个人信息（姓名、头像、联系方式）
- [ ] 修改网站标题和描述
- [ ] 替换头像图片
- [ ] 修改社交媒体链接

### 可选修改：
- [ ] 替换博客文章内容
- [ ] 替换常见问题内容
- [ ] 自定义域名设置

## 🌐 自定义域名设置

### 方案一：使用Cloudflare DNS（推荐）

**优势：**
- ✅ 免费SSL证书
- ✅ 全球CDN加速
- ✅ DNS管理简单
- ✅ 自动HTTPS重定向

**步骤：**

1. **添加域名到Cloudflare**
   - 访问 [dash.cloudflare.com](https://dash.cloudflare.com)
   - 点击 "添加站点"
   - 输入你的域名（例如：example.com）
   - 选择免费计划

2. **更新DNS记录**
   ```
   # 添加以下DNS记录：
   www    CNAME    your-site.pages.dev
   @      A        192.0.2.1  # Cloudflare IP
   ```

3. **在Pages中绑定域名**
   - 进入Pages项目设置
   - 点击 "自定义域名"
   - 添加你的域名
   - 等待SSL证书自动配置

### 方案二：使用其他DNS服务商

**步骤：**

1. **获取Pages域名**
   - 部署完成后，你会得到类似 `your-site.pages.dev` 的域名

2. **配置DNS记录**
   ```
   # 在你的DNS服务商中添加：
   www    CNAME    your-site.pages.dev
   @      CNAME    your-site.pages.dev
   ```

3. **在Pages中绑定域名**
   - 进入Pages项目设置
   - 点击 "自定义域名"
   - 添加你的域名

### 🔧 域名配置检查清单

- [ ] 域名已添加到Cloudflare Pages
- [ ] DNS记录已正确配置
- [ ] SSL证书已自动生成
- [ ] 网站可以通过域名访问
- [ ] HTTPS重定向正常工作

## 🔧 本地测试

```bash
# 安装依赖
pnpm install

# 本地开发
pnpm dev

# 构建测试
pnpm build

# 预览构建结果
pnpm start
```

## 📊 Cloudflare Pages 优势

1. **免费额度大** - 每月500次构建，无限带宽
2. **全球CDN** - 自动全球加速
3. **自动HTTPS** - 免费SSL证书
4. **Git集成** - 自动部署
5. **预览部署** - PR预览功能
6. **环境变量** - 支持环境配置

## 🆚 与其他平台对比

| 平台 | 免费额度 | 构建速度 | CDN | 自定义域名 |
|------|----------|----------|-----|------------|
| Cloudflare Pages | 500次/月 | 快 | 全球 | 支持 |
| Vercel | 100次/月 | 快 | 全球 | 支持 |
| Netlify | 300分钟/月 | 中等 | 全球 | 支持 |
