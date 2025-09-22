# 域名配置文件
# 请根据你的实际域名修改以下配置

# 你的域名（请替换为实际域名）
DOMAIN=polyhedron.com
WWW_DOMAIN=www.polyhedron.top

# Cloudflare Pages 项目名称
PROJECT_NAME=personal-website

# 构建配置
BUILD_COMMAND=pnpm build
OUTPUT_DIRECTORY=out
NODE_VERSION=18

# DNS 配置说明
# 1. 如果使用 Cloudflare DNS：
#    - 添加 CNAME 记录：www -> your-site.pages.dev
#    - 添加 A 记录：@ -> Cloudflare IP
#
# 2. 如果使用其他 DNS：
#    - 添加 CNAME 记录：www -> your-site.pages.dev
#    - 添加 CNAME 记录：@ -> your-site.pages.dev
