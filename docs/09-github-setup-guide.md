# 🚀 GitHub 提交指南

## ✅ 已完成的步骤

### 1. Git 仓库初始化
- ✅ 初始化了本地 Git 仓库
- ✅ 创建了 `.gitignore` 文件
- ✅ 配置了 Git 用户信息
- ✅ 添加了所有项目文件
- ✅ 完成了初始提交

### 2. 项目文件结构
```
personal-website/
├── .gitignore              # Git 忽略文件
├── package.json            # 项目依赖
├── next.config.mjs         # Next.js 配置
├── tsconfig.json           # TypeScript 配置
├── app/                    # Next.js App Router
├── components/             # React 组件
├── docs/                   # 项目文档
├── hooks/                  # 自定义 Hooks
├── lib/                    # 工具函数
├── public/                 # 静态资源
└── styles/                 # 样式文件
```

## 🔧 接下来的步骤

### 步骤 1: 在 GitHub 上创建仓库

1. **登录 GitHub**
   - 访问 [github.com](https://github.com)
   - 使用你的账户登录

2. **创建新仓库**
   - 点击右上角的 "+" 按钮
   - 选择 "New repository"
   - 填写仓库信息：
     - **Repository name**: `personal-website` 或 `polyhedron-top`
     - **Description**: `Personal website built with Next.js 14, featuring blog, search, and modern UI/UX`
     - **Visibility**: Public 或 Private（根据你的需要）
     - **不要**勾选 "Add a README file"（我们已经有了）
     - **不要**勾选 "Add .gitignore"（我们已经有了）
     - **不要**勾选 "Choose a license"（可选）

3. **创建仓库**
   - 点击 "Create repository"

### 步骤 2: 连接本地仓库到 GitHub

在项目根目录运行以下命令：

```bash
# 添加远程仓库（替换 YOUR_USERNAME 为你的 GitHub 用户名）
git remote add origin https://github.com/YOUR_USERNAME/personal-website.git

# 设置默认分支为 main
git branch -M main

# 推送到 GitHub
git push -u origin main
```

### 步骤 3: 验证推送结果

1. **检查 GitHub 仓库**
   - 刷新你的 GitHub 仓库页面
   - 确认所有文件都已上传
   - 检查文件结构是否正确

2. **检查提交历史**
   - 在 GitHub 上查看提交记录
   - 确认提交信息显示正确

## 📋 完整的命令序列

```bash
# 1. 检查当前状态
git status

# 2. 添加远程仓库（替换为你的仓库地址）
git remote add origin https://github.com/YOUR_USERNAME/personal-website.git

# 3. 设置默认分支
git branch -M main

# 4. 推送到 GitHub
git push -u origin main

# 5. 验证推送
git remote -v
```

## 🔄 日常开发工作流

### 修改文件后提交
```bash
# 1. 查看修改状态
git status

# 2. 添加修改的文件
git add .

# 3. 提交修改
git commit -m "描述你的修改内容"

# 4. 推送到 GitHub
git push
```

### 查看提交历史
```bash
# 查看提交历史
git log --oneline

# 查看详细提交信息
git log
```

## 🏷️ 分支管理

### 创建功能分支
```bash
# 创建并切换到新分支
git checkout -b feature/new-feature

# 进行开发工作...

# 提交修改
git add .
git commit -m "Add new feature"

# 推送到 GitHub
git push -u origin feature/new-feature
```

### 合并分支
```bash
# 切换回主分支
git checkout main

# 合并功能分支
git merge feature/new-feature

# 推送到 GitHub
git push
```

## 📝 提交信息规范

### 提交信息格式
```
类型: 简短描述

详细描述（可选）

- 修改点 1
- 修改点 2
- 修改点 3
```

### 常用类型
- `feat`: 新功能
- `fix`: 修复 bug
- `docs`: 文档更新
- `style`: 代码格式调整
- `refactor`: 代码重构
- `test`: 测试相关
- `chore`: 构建过程或辅助工具的变动

### 示例
```bash
git commit -m "feat: add global search functionality

- Implement search component with real-time results
- Add search history and suggestions
- Include keyboard shortcuts (Ctrl+K)
- Add search statistics tracking"
```

## 🔐 GitHub 认证

### 使用 Personal Access Token
1. **生成 Token**
   - 进入 GitHub Settings > Developer settings > Personal access tokens
   - 点击 "Generate new token"
   - 选择权限：`repo`（完整仓库访问）
   - 复制生成的 token

2. **配置 Git**
   ```bash
   # 设置凭据存储
   git config --global credential.helper store
   
   # 推送时使用 token 作为密码
   git push
   # 用户名: 你的 GitHub 用户名
   # 密码: 你的 Personal Access Token
   ```

### 使用 SSH 密钥（推荐）
1. **生成 SSH 密钥**
   ```bash
   ssh-keygen -t ed25519 -C "your_email@example.com"
   ```

2. **添加密钥到 GitHub**
   - 复制公钥内容：`cat ~/.ssh/id_ed25519.pub`
   - 在 GitHub Settings > SSH and GPG keys 中添加

3. **修改远程仓库地址**
   ```bash
   git remote set-url origin git@github.com:YOUR_USERNAME/personal-website.git
   ```

## 🚀 部署到 GitHub Pages

### 自动部署设置
1. **启用 GitHub Pages**
   - 进入仓库 Settings > Pages
   - Source 选择 "GitHub Actions"

2. **创建部署工作流**
   - 创建 `.github/workflows/deploy.yml` 文件
   - 配置 Next.js 构建和部署

3. **推送触发部署**
   ```bash
   git add .
   git commit -m "feat: add GitHub Pages deployment"
   git push
   ```

## 📊 项目统计

- **总文件数**: 106 个文件
- **代码行数**: 18,037 行
- **主要功能**: 博客系统、搜索功能、主题切换、缓存管理
- **技术栈**: Next.js 14, TypeScript, Tailwind CSS, shadcn/ui

## 🎯 下一步建议

1. **设置 GitHub Pages** 进行自动部署
2. **配置 GitHub Actions** 进行 CI/CD
3. **添加 Issues 模板** 用于问题跟踪
4. **创建 Pull Request 模板** 用于代码审查
5. **设置分支保护规则** 确保代码质量

## ❓ 常见问题

### Q: 推送时提示认证失败
A: 检查用户名和密码（或 token）是否正确，确保有仓库的写入权限

### Q: 如何撤销最后一次提交
A: 使用 `git reset --soft HEAD~1` 撤销提交但保留修改

### Q: 如何查看远程仓库信息
A: 使用 `git remote -v` 查看远程仓库地址

### Q: 如何同步远程仓库的更新
A: 使用 `git pull origin main` 拉取远程更新

---

现在你的项目已经准备好推送到 GitHub 了！按照上述步骤操作即可完成整个流程。
