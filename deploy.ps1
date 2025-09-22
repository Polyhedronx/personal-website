# Cloudflare Pages 快速部署脚本
# 使用方法: .\deploy.ps1

Write-Host "🚀 开始 Cloudflare Pages 部署流程..." -ForegroundColor Green

# 检查是否安装了 Wrangler
Write-Host "`n📋 检查 Wrangler CLI..." -ForegroundColor Yellow
try {
    $wranglerVersion = wrangler --version
    Write-Host "✅ Wrangler 已安装: $wranglerVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Wrangler 未安装，正在安装..." -ForegroundColor Red
    npm install -g wrangler
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Wrangler 安装失败，请手动安装" -ForegroundColor Red
        exit 1
    }
}

# 检查是否已登录
Write-Host "`n🔐 检查 Cloudflare 登录状态..." -ForegroundColor Yellow
try {
    $account = wrangler whoami
    Write-Host "✅ 已登录 Cloudflare: $account" -ForegroundColor Green
} catch {
    Write-Host "❌ 未登录 Cloudflare，请先登录..." -ForegroundColor Red
    wrangler login
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ 登录失败，请重试" -ForegroundColor Red
        exit 1
    }
}

# 检查构建输出
Write-Host "`n🔍 检查构建输出..." -ForegroundColor Yellow
if (-not (Test-Path "out")) {
    Write-Host "❌ out 目录不存在，正在构建..." -ForegroundColor Red
    pnpm build
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ 构建失败" -ForegroundColor Red
        exit 1
    }
}

# 检查必要文件
Write-Host "`n📁 检查必要文件..." -ForegroundColor Yellow
$requiredFiles = @("out/index.html", "out/404.html", "_headers", "_redirects")
foreach ($file in $requiredFiles) {
    if (Test-Path $file) {
        Write-Host "✅ $file" -ForegroundColor Green
    } else {
        Write-Host "❌ $file 缺失" -ForegroundColor Red
        exit 1
    }
}

# 运行部署检查
Write-Host "`n🔍 运行部署检查..." -ForegroundColor Yellow
node check-deployment.js
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ 部署检查失败" -ForegroundColor Red
    exit 1
}

# 部署到 Cloudflare Pages
Write-Host "`n🚀 部署到 Cloudflare Pages..." -ForegroundColor Yellow
$projectName = Read-Host "请输入项目名称 (默认: polyhedron-top)"
if ([string]::IsNullOrEmpty($projectName)) {
    $projectName = "polyhedron-top"
}

Write-Host "正在部署到项目: $projectName" -ForegroundColor Cyan
wrangler pages deploy out --project-name=$projectName

if ($LASTEXITCODE -eq 0) {
    Write-Host "`n🎉 部署成功！" -ForegroundColor Green
    Write-Host "你的网站已部署到: https://$projectName.pages.dev" -ForegroundColor Cyan
    Write-Host "`n📋 下一步:" -ForegroundColor Yellow
    Write-Host "1. 访问你的网站验证功能" -ForegroundColor White
    Write-Host "2. 配置自定义域名 (如需要)" -ForegroundColor White
    Write-Host "3. 设置环境变量 (如需要)" -ForegroundColor White
} else {
    Write-Host "`n❌ 部署失败" -ForegroundColor Red
    Write-Host "请检查错误信息并重试" -ForegroundColor Red
}
