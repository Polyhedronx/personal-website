import { notFound } from "next/navigation"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, Clock, ArrowLeft, Tag } from "lucide-react"
import { MarkdownRenderer } from "@/components/markdown-renderer"

// 博客文章数据
const blogPosts = [
  {
    id: 1,
    title: "React 18 新特性深度解析",
    content: `
# React 18 新特性深度解析

React 18 是 React 的一个重大版本更新，引入了许多令人兴奋的新特性。在这篇文章中，我们将深入探讨这些新特性，了解它们如何改变我们的开发方式。

## 并发特性 (Concurrent Features)

React 18 最重要的更新就是引入了并发特性。这些特性允许 React 在渲染过程中暂停、恢复或放弃工作，从而提供更好的用户体验。

### Suspense 的改进

Suspense 现在支持服务端渲染，这意味着我们可以在服务端使用 Suspense 来处理异步数据获取。

\`\`\`jsx
function App() {
  return (
    <Suspense fallback={<Loading />}>
      <UserProfile />
    </Suspense>
  )
}
\`\`\`

### 自动批处理 (Automatic Batching)

React 18 扩展了批处理的范围，现在在 Promise、setTimeout 和原生事件处理程序中的状态更新也会被自动批处理。

## 新的 Hooks

### useId

\`useId\` 是一个新的 Hook，用于生成唯一的 ID，特别适用于可访问性属性。

\`\`\`jsx
function NameFields() {
  const id = useId()
  return (
    <div>
      <label htmlFor={id + '-firstName'}>First Name</label>
      <input id={id + '-firstName'} type="text" />
    </div>
  )
}
\`\`\`

### useTransition

\`useTransition\` 允许你将状态更新标记为非紧急的，从而避免阻塞用户交互。

## 总结

React 18 的这些新特性为我们提供了更好的性能和用户体验。虽然学习曲线可能有些陡峭，但这些投资是值得的。
    `,
    date: "2025-09-22",
    tags: ["React", "JavaScript", "前端"],
    readTime: "5 分钟阅读",
    category: "技术分享",
  },
  {
    id: 9,
    title: "如何更新个人网站博客",
    content: `
# 如何更新个人网站博客

更新个人网站的博客内容是一个简单但重要的过程。本文将详细介绍如何添加新文章、管理图片和部署更新。

## 博客数据结构

你的博客数据存储在两个主要文件中：

### 1. 博客列表数据
位置：\`components/blog-masonry.tsx\`

这个文件包含了博客列表页面的所有文章信息，包括：
- 文章标题和摘要
- 发布日期和阅读时间
- 标签和分类
- 封面图片路径

### 2. 博客详情数据
位置：\`app/blog/[id]/page.tsx\`

这个文件包含了每篇文章的完整内容，支持Markdown格式。

## 添加新文章的步骤

### 步骤1：准备内容
在添加新文章之前，你需要准备：
- 文章标题
- 文章摘要（简短描述）
- 完整文章内容（支持Markdown）
- 封面图片
- 标签和分类
- 发布日期

### 步骤2：更新博客列表
编辑 \`components/blog-masonry.tsx\` 文件，在 \`blogPosts\` 数组中添加新文章：

\`\`\`tsx
{
  id: 10, // 确保ID唯一
  title: "你的文章标题",
  excerpt: "文章摘要，会显示在卡片中",
  date: "2024-01-20",
  tags: ["标签1", "标签2"],
  readTime: "5 分钟阅读",
  image: "/your-image.jpg",
  category: "技术分享",
}
\`\`\`

### 步骤3：更新博客详情
编辑 \`app/blog/[id]/page.tsx\` 文件，添加完整的文章内容：

\`\`\`tsx
{
  id: 10,
  title: "你的文章标题",
  content: \`
# 你的文章标题

这里是完整的文章内容，支持Markdown格式。

## 二级标题

### 三级标题

\`\`\`jsx
// 代码块示例
function example() {
  return "Hello World"
}
\`\`\`

**粗体文字** 和 *斜体文字*

- 列表项1
- 列表项2
- 列表项3
  \`,
  date: "2024-01-20",
  tags: ["标签1", "标签2"],
  readTime: "5 分钟阅读",
  category: "技术分享",
}
\`\`\`

## 图片管理

### 添加图片的步骤

1. **准备图片文件**
   - 将图片文件放在 \`public\` 目录下
   - 建议使用JPG或PNG格式
   - 推荐尺寸：800x400像素

2. **更新图片路径**
   在博客数据中更新 \`image\` 字段：
   \`\`\`tsx
   image: "/your-image.jpg" // 指向public目录下的图片
   \`\`\`

### 图片优化建议

- 使用适当的图片尺寸（不要过大）
- 考虑使用WebP格式以获得更好的压缩
- 为图片添加有意义的alt文本

## 部署更新

### 本地测试
在部署之前，先在本地测试：

\`\`\`bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建项目
pnpm build
\`\`\`

### 部署到Cloudflare Pages

1. **构建项目**
   \`\`\`bash
   pnpm build
   \`\`\`

2. **上传文件**
   - 将 \`out\` 目录的内容上传到Cloudflare Pages
   - 或者通过Git连接自动部署

3. **验证部署**
   - 访问你的网站
   - 检查新文章是否正确显示
   - 测试文章详情页面

## 最佳实践

### 内容管理
- 保持文章结构清晰
- 使用有意义的标签和分类
- 定期更新和维护内容

### 技术建议
- 使用版本控制（Git）管理代码
- 定期备份网站数据
- 监控网站性能

### SEO优化
- 为每篇文章添加合适的标题
- 使用描述性的URL
- 添加适当的meta标签

## 总结

更新个人网站博客是一个持续的过程。通过本文介绍的方法，你可以轻松地添加新文章、管理图片和部署更新。记住要保持内容的更新和质量的提升，这样才能吸引更多读者。

如果你有任何问题，欢迎通过网站的联系方式与我交流！
    `,
    date: "2025-08-25",
    tags: ["教程", "网站管理", "博客"],
    readTime: "3 分钟阅读",
    category: "教程指南",
  },
  {
    id: 2,
    title: "Next.js 14 App Router 最佳实践",
    content: `# Next.js 14 App Router 最佳实践

Next.js 14 的 App Router 是一个革命性的路由系统，它基于 React Server Components 构建，为现代 Web 应用提供了更强大的功能和更好的性能。

## 什么是 App Router？

App Router 是 Next.js 13+ 引入的新路由系统，它使用文件系统路由，但提供了更强大的功能：

- **服务器组件**：默认在服务器端渲染，减少客户端 JavaScript
- **嵌套布局**：支持复杂的布局结构
- **流式渲染**：提供更好的用户体验
- **数据获取**：更灵活的数据获取方式

## 项目结构设计

### 推荐的目录结构

\`\`\`
app/
├── layout.tsx          # 根布局
├── page.tsx            # 首页
├── loading.tsx         # 全局加载组件
├── error.tsx           # 全局错误组件
├── not-found.tsx       # 404 页面
├── blog/
│   ├── layout.tsx      # 博客布局
│   ├── page.tsx        # 博客列表
│   └── [id]/
│       └── page.tsx    # 博客详情
└── about/
    └── page.tsx        # 关于页面
\`\`\`

## 数据获取策略

### 服务器组件数据获取

\`\`\`tsx
// app/blog/page.tsx
async function getBlogPosts() {
  const res = await fetch('https://api.example.com/posts', {
    next: { revalidate: 3600 } // 缓存1小时
  })
  
  if (!res.ok) {
    throw new Error('Failed to fetch posts')
  }
  
  return res.json()
}

export default async function BlogPage() {
  const posts = await getBlogPosts()
  
  return (
    <div>
      {posts.map(post => (
        <BlogCard key={post.id} post={post} />
      ))}
    </div>
  )
}
\`\`\`

## 缓存优化

### 静态生成

\`\`\`tsx
// 生成静态页面
export async function generateStaticParams() {
  const posts = await getBlogPosts()
  
  return posts.map((post) => ({
    id: post.id.toString(),
  }))
}

// 静态生成配置
export const revalidate = 3600 // 1小时重新验证
\`\`\`

## 性能优化技巧

### 代码分割

\`\`\`tsx
import dynamic from 'next/dynamic'

// 动态导入组件
const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <p>Loading...</p>,
  ssr: false // 禁用服务端渲染
})
\`\`\`

### 图片优化

\`\`\`tsx
import Image from 'next/image'

export default function BlogPost({ post }) {
  return (
    <div>
      <Image
        src={post.image}
        alt={post.title}
        width={800}
        height={400}
        priority // 关键图片优先加载
      />
    </div>
  )
}
\`\`\`

## 总结

Next.js 14 App Router 提供了强大的功能来构建现代 Web 应用。通过合理使用服务器组件、布局系统、数据获取策略和缓存优化，我们可以创建高性能、可维护的应用程序。

关键要点：
- 充分利用服务器组件的优势
- 合理设计布局层次结构
- 选择合适的缓存策略
- 实现完善的错误处理
- 持续优化性能`,
    date: "2025-09-18",
    tags: ["Next.js", "React", "全栈"],
    readTime: "8 分钟阅读",
    category: "框架教程",
  },
  {
    id: 3,
    title: "TypeScript 高级类型技巧",
    content: `# TypeScript 高级类型技巧

TypeScript 的类型系统是它最强大的特性之一。掌握高级类型技巧不仅能提升代码的类型安全性，还能让开发更加高效。

## 基础类型回顾

在深入高级类型之前，让我们先回顾一下 TypeScript 的基础类型：

\`\`\`typescript
// 基础类型
let name: string = "张三"
let age: number = 25
let isActive: boolean = true

// 数组类型
let numbers: number[] = [1, 2, 3]
let names: Array<string> = ["张三", "李四"]

// 对象类型
interface User {
  id: number
  name: string
  email: string
}
\`\`\`

## 联合类型和交叉类型

### 联合类型 (Union Types)

联合类型允许一个变量可以是多种类型中的一种：

\`\`\`typescript
// 基础联合类型
let id: string | number = "123"
id = 456 // 也有效

// 字面量联合类型
type Status = "pending" | "approved" | "rejected"

function handleStatus(status: Status) {
  switch (status) {
    case "pending":
      return "处理中..."
    case "approved":
      return "已通过"
    case "rejected":
      return "已拒绝"
  }
}
\`\`\`

### 交叉类型 (Intersection Types)

交叉类型将多个类型合并为一个类型：

\`\`\`typescript
interface Person {
  name: string
  age: number
}

interface Employee {
  employeeId: string
  department: string
}

// 交叉类型
type EmployeePerson = Person & Employee

const employee: EmployeePerson = {
  name: "张三",
  age: 30,
  employeeId: "E001",
  department: "技术部"
}
\`\`\`

## 泛型 (Generics)

泛型是 TypeScript 中最强大的特性之一，它允许我们创建可重用的组件：

### 基础泛型

\`\`\`typescript
// 基础泛型函数
function identity<T>(arg: T): T {
  return arg
}

const result1 = identity<string>("Hello") // 类型为 string
const result2 = identity<number>(42)      // 类型为 number

// 泛型接口
interface ApiResponse<T> {
  data: T
  status: number
  message: string
}

// 使用泛型接口
const userResponse: ApiResponse<User> = {
  data: { id: 1, name: "张三", email: "zhang@example.com" },
  status: 200,
  message: "Success"
}
\`\`\`

### 泛型约束

\`\`\`typescript
// 约束泛型必须有 length 属性
function logLength<T extends { length: number }>(arg: T): T {
  console.log(arg.length)
  return arg
}

logLength("Hello")        // 字符串有 length 属性
logLength([1, 2, 3])      // 数组有 length 属性
// logLength(123)         // 错误：数字没有 length 属性
\`\`\`

## 映射类型 (Mapped Types)

映射类型允许我们基于现有类型创建新类型：

\`\`\`typescript
interface User {
  id: number
  name: string
  email: string
  age: number
}

// 将所有属性变为可选
type PartialUser = {
  [K in keyof User]?: User[K]
}

// 将所有属性变为只读
type ReadonlyUser = {
  readonly [K in keyof User]: User[K]
}

// 将所有属性变为字符串
type StringUser = {
  [K in keyof User]: string
}
\`\`\`

## 条件类型 (Conditional Types)

条件类型允许我们根据条件选择类型：

\`\`\`typescript
// 基础条件类型
type IsString<T> = T extends string ? true : false

type Test1 = IsString<string>  // true
type Test2 = IsString<number>  // false

// 更复杂的条件类型
type NonNullable<T> = T extends null | undefined ? never : T

type Test3 = NonNullable<string | null>  // string
type Test4 = NonNullable<number | undefined>  // number
\`\`\`

## 工具类型 (Utility Types)

TypeScript 提供了许多内置的工具类型：

### Partial 和 Required

\`\`\`typescript
interface User {
  id: number
  name: string
  email: string
  age?: number
}

// Partial: 所有属性变为可选
type PartialUser = Partial<User>
// 等同于 { id?: number; name?: string; email?: string; age?: number }

// Required: 所有属性变为必需
type RequiredUser = Required<User>
// 等同于 { id: number; name: string; email: string; age: number }
\`\`\`

### Pick 和 Omit

\`\`\`typescript
interface User {
  id: number
  name: string
  email: string
  password: string
  createdAt: Date
}

// Pick: 选择特定属性
type UserBasicInfo = Pick<User, 'id' | 'name' | 'email'>
// 等同于 { id: number; name: string; email: string }

// Omit: 排除特定属性
type UserWithoutPassword = Omit<User, 'password'>
// 等同于 { id: number; name: string; email: string; createdAt: Date }
\`\`\`

## 模板字面量类型

\`\`\`typescript
// 基础模板字面量类型
type EventName<T extends string> = \`on\${Capitalize<T>}\`

type ClickEvent = EventName<'click'>  // 'onClick'
type ChangeEvent = EventName<'change'>  // 'onChange'

// 更复杂的例子
type ApiEndpoint<T extends string> = \`/api/\${T}\`

type UserEndpoint = ApiEndpoint<'users'>  // '/api/users'
type PostEndpoint = ApiEndpoint<'posts'>  // '/api/posts'
\`\`\`

## 实际应用示例

### API 响应类型

\`\`\`typescript
// 定义 API 响应类型
interface ApiResponse<T> {
  data: T
  success: boolean
  message: string
  timestamp: string
}

// 用户相关 API
interface User {
  id: number
  name: string
  email: string
}

type UserApiResponse = ApiResponse<User>
type UserListApiResponse = ApiResponse<User[]>

// 使用示例
async function fetchUser(id: number): Promise<UserApiResponse> {
  const response = await fetch(\`/api/users/\${id}\`)
  return response.json()
}
\`\`\`

### 表单验证类型

\`\`\`typescript
// 表单字段类型
type FormField<T> = {
  value: T
  error?: string
  touched: boolean
}

// 用户表单类型
type UserForm = {
  name: FormField<string>
  email: FormField<string>
  age: FormField<number>
}

// 表单验证函数
function validateForm(form: UserForm): boolean {
  return Object.values(form).every(field => 
    field.value !== undefined && !field.error
  )
}
\`\`\`

## 最佳实践

### 1. 使用类型别名提高可读性

\`\`\`typescript
// 不好的做法
function processData(data: { id: number; name: string; items: { id: number; value: string }[] }) {
  // ...
}

// 好的做法
type Item = {
  id: number
  value: string
}

type Data = {
  id: number
  name: string
  items: Item[]
}

function processData(data: Data) {
  // ...
}
\`\`\`

### 2. 使用泛型提高代码复用性

\`\`\`typescript
// 通用的 API 客户端
class ApiClient<T> {
  constructor(private baseUrl: string) {}

  async get<R>(endpoint: string): Promise<ApiResponse<R>> {
    const response = await fetch(\`\${this.baseUrl}\${endpoint}\`)
    return response.json()
  }

  async post<R>(endpoint: string, data: T): Promise<ApiResponse<R>> {
    const response = await fetch(\`\${this.baseUrl}\${endpoint}\`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    return response.json()
  }
}

// 使用示例
const userApi = new ApiClient<User>('https://api.example.com')
const users = await userApi.get<User[]>('/users')
\`\`\`

## 总结

TypeScript 的高级类型系统为我们提供了强大的工具来构建类型安全的应用程序。通过掌握这些技巧，我们可以：

- 提高代码的类型安全性
- 减少运行时错误
- 改善开发体验
- 创建更可维护的代码

记住，类型系统的学习是一个渐进的过程，从简单的类型注解开始，逐步掌握更高级的特性。最重要的是在实际项目中不断练习和应用这些概念。`,
    date: "2025-09-15",
    tags: ["TypeScript", "类型系统"],
    readTime: "6 分钟阅读",
    category: "语言特性",
  },
  {
    id: 4,
    title: "CSS Grid 布局完全指南",
    content: `# CSS Grid 布局完全指南

CSS Grid 是现代 CSS 布局系统中最强大的工具之一。它提供了二维布局能力，让我们能够轻松创建复杂的网页布局。

## 什么是 CSS Grid？

CSS Grid 是一个二维布局系统，它允许我们同时控制行和列的布局。与 Flexbox 的一维布局不同，Grid 可以处理更复杂的布局需求。

### Grid 的基本概念

- **Grid Container（网格容器）**：应用 \`display: grid\` 的元素
- **Grid Item（网格项）**：网格容器的直接子元素
- **Grid Line（网格线）**：构成网格的分界线
- **Grid Track（网格轨道）**：相邻网格线之间的空间
- **Grid Cell（网格单元格）**：相邻行线和列线之间的空间
- **Grid Area（网格区域）**：由四条网格线围成的区域

## 基础语法

### 创建网格容器

\`\`\`css
.container {
  display: grid;
  grid-template-columns: 200px 200px 200px;
  grid-template-rows: 100px 100px;
  gap: 20px;
}
\`\`\`

### 使用 fr 单位

\`\`\`css
.container {
  display: grid;
  grid-template-columns: 1fr 2fr 1fr; /* 中间列是两侧的两倍宽 */
  grid-template-rows: 100px 200px;
  gap: 20px;
}
\`\`\`

### 使用 repeat() 函数

\`\`\`css
.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* 等同于 1fr 1fr 1fr */
  grid-template-rows: repeat(2, 100px);
  gap: 20px;
}
\`\`\`

## 网格线命名

### 显式命名

\`\`\`css
.container {
  display: grid;
  grid-template-columns: [start] 1fr [middle] 1fr [end];
  grid-template-rows: [top] 100px [bottom];
}
\`\`\`

### 隐式命名

\`\`\`css
.container {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  grid-template-rows: 100px 100px;
}

/* 列线：1, 2, 3, 4 */
/* 行线：1, 2, 3 */
\`\`\`

## 网格项定位

### 使用网格线定位

\`\`\`css
.item {
  grid-column-start: 1;
  grid-column-end: 3;
  grid-row-start: 1;
  grid-row-end: 2;
}

/* 简写形式 */
.item {
  grid-column: 1 / 3;
  grid-row: 1 / 2;
}
\`\`\`

### 使用 span 关键字

\`\`\`css
.item {
  grid-column: 1 / span 2; /* 从第1列开始，跨越2列 */
  grid-row: 1 / span 1;     /* 从第1行开始，跨越1行 */
}
\`\`\`

### 使用网格区域

\`\`\`css
.container {
  display: grid;
  grid-template-areas:
    "header header header"
    "sidebar main main"
    "footer footer footer";
  grid-template-columns: 200px 1fr 1fr;
  grid-template-rows: 60px 1fr 60px;
}

.header {
  grid-area: header;
}

.sidebar {
  grid-area: sidebar;
}

.main {
  grid-area: main;
}

.footer {
  grid-area: footer;
}
\`\`\`

## 响应式布局

### 使用 auto-fit 和 minmax

\`\`\`css
.container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}
\`\`\`

### 媒体查询

\`\`\`css
.container {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

@media (min-width: 768px) {
  .container {
    grid-template-columns: 1fr 2fr;
  }
}

@media (min-width: 1024px) {
  .container {
    grid-template-columns: 1fr 2fr 1fr;
  }
}
\`\`\`

## 实际应用示例

### 1. 卡片布局

\`\`\`css
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  padding: 20px;
}

.card {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 20px;
}
\`\`\`

### 2. 仪表板布局

\`\`\`css
.dashboard {
  display: grid;
  grid-template-areas:
    "header header header"
    "sidebar main main"
    "sidebar footer footer";
  grid-template-columns: 250px 1fr 1fr;
  grid-template-rows: 60px 1fr 60px;
  height: 100vh;
  gap: 20px;
}

.header {
  grid-area: header;
  background: #333;
  color: white;
  padding: 0 20px;
  display: flex;
  align-items: center;
}

.sidebar {
  grid-area: sidebar;
  background: #f5f5f5;
  padding: 20px;
}

.main {
  grid-area: main;
  background: white;
  padding: 20px;
}

.footer {
  grid-area: footer;
  background: #333;
  color: white;
  padding: 0 20px;
  display: flex;
  align-items: center;
}
\`\`\`

### 3. 图片画廊

\`\`\`css
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  grid-auto-rows: 200px;
  gap: 10px;
}

.gallery-item {
  overflow: hidden;
  border-radius: 8px;
}

.gallery-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 不同大小的图片 */
.gallery-item:nth-child(3n) {
  grid-row: span 2;
}

.gallery-item:nth-child(5n) {
  grid-column: span 2;
}
\`\`\`

## 高级技巧

### 1. 子网格 (Subgrid)

\`\`\`css
.parent {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.child {
  display: grid;
  grid-template-columns: subgrid;
  grid-column: span 2;
}
\`\`\`

### 2. 网格对齐

\`\`\`css
.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  justify-items: center;    /* 水平对齐 */
  align-items: center;      /* 垂直对齐 */
}

/* 单独控制某个项目 */
.item {
  justify-self: start;      /* 水平对齐 */
  align-self: end;          /* 垂直对齐 */
}
\`\`\`

### 3. 网格流

\`\`\`css
.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-flow: row;      /* 默认：按行填充 */
  /* grid-auto-flow: column; /* 按列填充 */
  /* grid-auto-flow: dense;  /* 密集填充 */
  gap: 20px;
}
\`\`\`

## 与 Flexbox 的结合使用

### Grid 用于整体布局，Flexbox 用于组件内部

\`\`\`css
.page {
  display: grid;
  grid-template-areas:
    "header"
    "main"
    "footer";
  grid-template-rows: auto 1fr auto;
  min-height: 100vh;
}

.header {
  grid-area: header;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
}

.main {
  grid-area: main;
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
  gap: 20px;
  padding: 20px;
}

.footer {
  grid-area: footer;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}
\`\`\`

## 浏览器支持

CSS Grid 在现代浏览器中有很好的支持：

- Chrome 57+
- Firefox 52+
- Safari 10.1+
- Edge 16+

### 渐进增强

\`\`\`css
/* 基础布局（Flexbox 后备） */
.container {
  display: flex;
  flex-wrap: wrap;
}

.item {
  flex: 1 1 300px;
  margin: 10px;
}

/* Grid 增强 */
@supports (display: grid) {
  .container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 20px;
  }
  
  .item {
    margin: 0;
  }
}
\`\`\`

## 最佳实践

### 1. 语义化命名

\`\`\`css
.layout {
  display: grid;
  grid-template-areas:
    "header header header"
    "nav main aside"
    "footer footer footer";
  grid-template-columns: 200px 1fr 200px;
  grid-template-rows: auto 1fr auto;
}
\`\`\`

### 2. 使用 CSS 自定义属性

\`\`\`css
:root {
  --grid-gap: 20px;
  --sidebar-width: 250px;
}

.layout {
  display: grid;
  grid-template-columns: var(--sidebar-width) 1fr;
  gap: var(--grid-gap);
}
\`\`\`

### 3. 移动优先设计

\`\`\`css
/* 移动端：单列布局 */
.container {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

/* 平板：两列布局 */
@media (min-width: 768px) {
  .container {
    grid-template-columns: 1fr 1fr;
  }
}

/* 桌面：三列布局 */
@media (min-width: 1024px) {
  .container {
    grid-template-columns: 1fr 2fr 1fr;
  }
}
\`\`\`

## 总结

CSS Grid 是一个强大的布局工具，它让我们能够创建复杂、响应式的网页布局。通过掌握 Grid 的基本概念和高级技巧，我们可以：

- 创建复杂的二维布局
- 实现响应式设计
- 提高代码的可维护性
- 减少对 JavaScript 布局库的依赖

记住，Grid 和 Flexbox 是互补的，不是竞争关系。Grid 用于整体布局，Flexbox 用于组件内部布局，两者结合使用能创造出最佳的布局效果。`,
    date: "2025-09-12",
    tags: ["CSS", "布局", "前端"],
    readTime: "10 分钟阅读",
    category: "样式设计",
  },
  {
    id: 5,
    title: "Node.js 性能优化实战",
    content: `# Node.js 性能优化实战

Node.js 作为服务端 JavaScript 运行时，在构建高性能应用方面有着独特的优势。本文将分享一些实用的性能优化技巧和最佳实践。

## 性能监控基础

### 1. 使用内置性能监控

\`\`\`javascript
const { performance, PerformanceObserver } = require('perf_hooks')

// 监控函数执行时间
function measureTime(fn) {
  const start = performance.now()
  const result = fn()
  const end = performance.now()
  console.log(\`执行时间: \${end - start} 毫秒\`)
  return result
}

// 监控内存使用
function logMemoryUsage() {
  const used = process.memoryUsage()
  console.log('内存使用情况:')
  for (let key in used) {
    console.log(\`\${key}: \${Math.round(used[key] / 1024 / 1024 * 100) / 100} MB\`)
  }
}
\`\`\`

### 2. 使用第三方监控工具

\`\`\`javascript
// 使用 clinic.js 进行性能分析
const clinic = require('@nearform/clinic')

// 启动性能分析
clinic.doctor({
  collectOnFailure: true,
  dest: './clinic-results'
})
\`\`\`

## 内存优化

### 1. 避免内存泄漏

\`\`\`javascript
// 错误示例：未清理的定时器
function badExample() {
  setInterval(() => {
    console.log('定时器运行中...')
  }, 1000)
  // 没有清理定时器，会导致内存泄漏
}

// 正确示例：清理定时器
function goodExample() {
  const intervalId = setInterval(() => {
    console.log('定时器运行中...')
  }, 1000)
  
  // 在适当的时候清理
  setTimeout(() => {
    clearInterval(intervalId)
  }, 5000)
}
\`\`\`

### 2. 使用对象池

\`\`\`javascript
class ObjectPool {
  constructor(createFn, resetFn, initialSize = 10) {
    this.createFn = createFn
    this.resetFn = resetFn
    this.pool = []
    
    // 预创建对象
    for (let i = 0; i < initialSize; i++) {
      this.pool.push(createFn())
    }
  }
  
  acquire() {
    if (this.pool.length > 0) {
      return this.pool.pop()
    }
    return this.createFn()
  }
  
  release(obj) {
    this.resetFn(obj)
    this.pool.push(obj)
  }
}

// 使用示例
const userPool = new ObjectPool(
  () => ({ id: null, name: '', email: '' }),
  (user) => { user.id = null; user.name = ''; user.email = '' }
)
\`\`\`

## 异步处理优化

### 1. 使用 Promise.all 并行处理

\`\`\`javascript
// 错误示例：串行处理
async function badExample() {
  const user1 = await fetchUser(1)
  const user2 = await fetchUser(2)
  const user3 = await fetchUser(3)
  return [user1, user2, user3]
}

// 正确示例：并行处理
async function goodExample() {
  const [user1, user2, user3] = await Promise.all([
    fetchUser(1),
    fetchUser(2),
    fetchUser(3)
  ])
  return [user1, user2, user3]
}
\`\`\`

### 2. 使用流处理大文件

\`\`\`javascript
const fs = require('fs')
const { Transform } = require('stream')

// 创建转换流
const processData = new Transform({
  objectMode: true,
  transform(chunk, encoding, callback) {
    // 处理数据块
    const processed = processChunk(chunk)
    callback(null, processed)
  }
})

// 使用流处理大文件
function processLargeFile(inputPath, outputPath) {
  return new Promise((resolve, reject) => {
    const readStream = fs.createReadStream(inputPath)
    const writeStream = fs.createWriteStream(outputPath)
    
    readStream
      .pipe(processData)
      .pipe(writeStream)
      .on('finish', resolve)
      .on('error', reject)
  })
}
\`\`\`

## 数据库优化

### 1. 连接池管理

\`\`\`javascript
const mysql = require('mysql2/promise')

// 创建连接池
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'password',
  database: 'mydb',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  acquireTimeout: 60000,
  timeout: 60000
})

// 使用连接池
async function getUsers() {
  const connection = await pool.getConnection()
  try {
    const [rows] = await connection.execute('SELECT * FROM users')
    return rows
  } finally {
    connection.release()
  }
}
\`\`\`

### 2. 查询优化

\`\`\`javascript
// 使用索引优化查询
async function getUsersByEmail(email) {
  const query = 'SELECT * FROM users WHERE email = ?'
  const [rows] = await pool.execute(query, [email])
  return rows
}

// 使用分页避免大量数据查询
async function getUsersPaginated(page = 1, limit = 10) {
  const offset = (page - 1) * limit
  const query = 'SELECT * FROM users LIMIT ? OFFSET ?'
  const [rows] = await pool.execute(query, [limit, offset])
  return rows
}
\`\`\`

## 缓存策略

### 1. 内存缓存

\`\`\`javascript
const NodeCache = require('node-cache')

// 创建缓存实例
const cache = new NodeCache({ 
  stdTTL: 600, // 默认过期时间 10 分钟
  checkperiod: 120 // 检查过期时间 2 分钟
})

// 缓存函数
function withCache(key, ttl = 600) {
  return function(target, propertyName, descriptor) {
    const method = descriptor.value
    
    descriptor.value = async function(...args) {
      const cacheKey = \`\${key}:\${JSON.stringify(args)}\`
      
      // 尝试从缓存获取
      let result = cache.get(cacheKey)
      if (result) {
        console.log('从缓存获取数据')
        return result
      }
      
      // 执行原函数
      result = await method.apply(this, args)
      
      // 存储到缓存
      cache.set(cacheKey, result, ttl)
      console.log('数据已缓存')
      
      return result
    }
  }
}

// 使用示例
class UserService {
  @withCache('user', 300)
  async getUserById(id) {
    // 模拟数据库查询
    return await db.query('SELECT * FROM users WHERE id = ?', [id])
  }
}
\`\`\`

### 2. Redis 缓存

\`\`\`javascript
const redis = require('redis')
const client = redis.createClient()

// 缓存装饰器
function redisCache(key, ttl = 600) {
  return function(target, propertyName, descriptor) {
    const method = descriptor.value
    
    descriptor.value = async function(...args) {
      const cacheKey = \`\${key}:\${JSON.stringify(args)}\`
      
      try {
        // 尝试从 Redis 获取
        const cached = await client.get(cacheKey)
        if (cached) {
          console.log('从 Redis 缓存获取数据')
          return JSON.parse(cached)
        }
        
        // 执行原函数
        const result = await method.apply(this, args)
        
        // 存储到 Redis
        await client.setex(cacheKey, ttl, JSON.stringify(result))
        console.log('数据已存储到 Redis')
        
        return result
      } catch (error) {
        console.error('缓存错误:', error)
        return await method.apply(this, args)
      }
    }
  }
}
\`\`\`

## 代码优化技巧

### 1. 避免阻塞操作

\`\`\`javascript
// 错误示例：同步文件操作
function badExample() {
  const data = fs.readFileSync('large-file.txt', 'utf8')
  return processData(data)
}

// 正确示例：异步文件操作
async function goodExample() {
  const data = await fs.promises.readFile('large-file.txt', 'utf8')
  return processData(data)
}
\`\`\`

### 2. 使用 Worker Threads

\`\`\`javascript
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads')

// 主线程
if (isMainThread) {
  function runWorker(data) {
    return new Promise((resolve, reject) => {
      const worker = new Worker(__filename, {
        workerData: data
      })
      
      worker.on('message', resolve)
      worker.on('error', reject)
      worker.on('exit', (code) => {
        if (code !== 0) {
          reject(new Error(\`Worker 停止，退出码: \${code}\`))
        }
      })
    })
  }
  
  // 使用 Worker
  async function processLargeData(data) {
    const result = await runWorker(data)
    return result
  }
} else {
  // Worker 线程
  const result = heavyComputation(workerData)
  parentPort.postMessage(result)
}
\`\`\`

## 应用架构优化

### 1. 微服务架构

\`\`\`javascript
// 服务发现
const consul = require('consul')

class ServiceRegistry {
  constructor() {
    this.consul = consul()
  }
  
  async registerService(service) {
    await this.consul.agent.service.register({
      name: service.name,
      address: service.address,
      port: service.port,
      check: {
        http: \`http://\${service.address}:\${service.port}/health\`,
        interval: '10s'
      }
    })
  }
  
  async discoverService(serviceName) {
    const services = await this.consul.health.service({
      service: serviceName,
      passing: true
    })
    return services[0]
  }
}
\`\`\`

### 2. 负载均衡

\`\`\`javascript
const cluster = require('cluster')
const numCPUs = require('os').cpus().length

if (cluster.isMaster) {
  console.log(\`主进程 \${process.pid} 正在运行\`)
  
  // 创建工作进程
  for (let i = 0; i < numCPUs; i++) {
    cluster.fork()
  }
  
  cluster.on('exit', (worker, code, signal) => {
    console.log(\`工作进程 \${worker.process.pid} 已退出\`)
    cluster.fork() // 重启工作进程
  })
} else {
  // 工作进程
  const express = require('express')
  const app = express()
  
  app.get('/', (req, res) => {
    res.json({ 
      message: 'Hello World!', 
      pid: process.pid 
    })
  })
  
  app.listen(3000, () => {
    console.log(\`工作进程 \${process.pid} 已启动\`)
  })
}
\`\`\`

## 监控和调试

### 1. 性能指标收集

\`\`\`javascript
const prometheus = require('prom-client')

// 创建指标
const httpRequestDuration = new prometheus.Histogram({
  name: 'http_request_duration_seconds',
  help: 'HTTP 请求持续时间',
  labelNames: ['method', 'route', 'status_code']
})

const httpRequestTotal = new prometheus.Counter({
  name: 'http_requests_total',
  help: 'HTTP 请求总数',
  labelNames: ['method', 'route', 'status_code']
})

// 中间件
function metricsMiddleware(req, res, next) {
  const start = Date.now()
  
  res.on('finish', () => {
    const duration = (Date.now() - start) / 1000
    const labels = {
      method: req.method,
      route: req.route?.path || req.path,
      status_code: res.statusCode
    }
    
    httpRequestDuration.observe(labels, duration)
    httpRequestTotal.inc(labels)
  })
  
  next()
}
\`\`\`

### 2. 健康检查

\`\`\`javascript
const express = require('express')
const app = express()

// 健康检查端点
app.get('/health', async (req, res) => {
  const health = {
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    version: process.version
  }
  
  // 检查数据库连接
  try {
    await checkDatabaseConnection()
    health.database = 'ok'
  } catch (error) {
    health.database = 'error'
    health.status = 'error'
  }
  
  const statusCode = health.status === 'ok' ? 200 : 503
  res.status(statusCode).json(health)
})

async function checkDatabaseConnection() {
  // 实现数据库连接检查
  return true
}
\`\`\`

## 总结

Node.js 性能优化是一个持续的过程，需要从多个方面入手：

1. **监控和测量**：建立完善的性能监控体系
2. **内存管理**：避免内存泄漏，合理使用内存
3. **异步处理**：充分利用 Node.js 的异步特性
4. **数据库优化**：使用连接池，优化查询
5. **缓存策略**：合理使用各种缓存技术
6. **代码优化**：避免阻塞操作，使用 Worker Threads
7. **架构设计**：采用微服务和负载均衡

记住，性能优化不是一蹴而就的，需要根据实际应用场景和性能瓶颈进行有针对性的优化。`,
    date: "2025-09-08",
    tags: ["Node.js", "性能优化", "后端"],
    readTime: "12 分钟阅读",
    category: "后端开发",
  },
  {
    id: 6,
    title: "设计系统构建指南",
    content: `# 设计系统构建指南

设计系统是现代产品开发中不可或缺的一部分。它不仅能提高开发效率，还能确保产品的一致性和可维护性。

## 什么是设计系统？

设计系统是一套完整的设计标准，包括：

- **设计原则**：指导设计决策的核心价值观
- **视觉语言**：颜色、字体、图标、间距等视觉元素
- **组件库**：可复用的 UI 组件
- **设计规范**：使用指南和最佳实践
- **工具链**：支持设计和开发的工具

## 设计原则

### 1. 一致性 (Consistency)

保持整个产品的一致性，包括视觉风格、交互模式和用户体验。

### 2. 可访问性 (Accessibility)

确保所有用户都能使用产品，包括残障用户。

### 3. 可扩展性 (Scalability)

设计系统应该能够适应不同规模和复杂度的项目。

### 4. 效率 (Efficiency)

通过复用组件和规范，提高设计和开发效率。

## 视觉语言设计

### 颜色系统

\`\`\`css
:root {
  /* 主色调 */
  --primary-50: #eff6ff;
  --primary-100: #dbeafe;
  --primary-500: #3b82f6;
  --primary-600: #2563eb;
  --primary-900: #1e3a8a;
  
  /* 中性色 */
  --gray-50: #f9fafb;
  --gray-100: #f3f4f6;
  --gray-500: #6b7280;
  --gray-900: #111827;
  
  /* 语义色 */
  --success: #10b981;
  --warning: #f59e0b;
  --error: #ef4444;
  --info: #3b82f6;
}
\`\`\`

### 字体系统

\`\`\`css
:root {
  /* 字体族 */
  --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-mono: 'Fira Code', 'Monaco', 'Consolas', monospace;
  
  /* 字体大小 */
  --text-xs: 0.75rem;    /* 12px */
  --text-sm: 0.875rem;   /* 14px */
  --text-base: 1rem;     /* 16px */
  --text-lg: 1.125rem;   /* 18px */
  --text-xl: 1.25rem;    /* 20px */
  --text-2xl: 1.5rem;    /* 24px */
  
  /* 行高 */
  --leading-tight: 1.25;
  --leading-normal: 1.5;
  --leading-relaxed: 1.75;
}
\`\`\`

### 间距系统

\`\`\`css
:root {
  --space-1: 0.25rem;   /* 4px */
  --space-2: 0.5rem;    /* 8px */
  --space-3: 0.75rem;   /* 12px */
  --space-4: 1rem;      /* 16px */
  --space-6: 1.5rem;    /* 24px */
  --space-8: 2rem;      /* 32px */
  --space-12: 3rem;     /* 48px */
  --space-16: 4rem;     /* 64px */
}
\`\`\`

## 组件库构建

### 1. 基础组件

\`\`\`tsx
// Button 组件
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  children: React.ReactNode
  onClick?: () => void
}

export function Button({ 
  variant = 'primary', 
  size = 'md', 
  disabled = false,
  children,
  onClick 
}: ButtonProps) {
  const baseClasses = 'inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2'
  
  const variantClasses = {
    primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
    secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
    outline: 'border border-input bg-background hover:bg-accent'
  }
  
  const sizeClasses = {
    sm: 'h-9 px-3 text-sm',
    md: 'h-10 px-4 py-2',
    lg: 'h-11 px-8 text-lg'
  }
  
  return (
    <button
      className={cn(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        disabled && 'opacity-50 cursor-not-allowed'
      )}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  )
}
\`\`\`

### 2. 复合组件

\`\`\`tsx
// Card 组件
interface CardProps {
  children: React.ReactNode
  className?: string
}

export function Card({ children, className }: CardProps) {
  return (
    <div className={cn('rounded-lg border bg-card text-card-foreground shadow-sm', className)}>
      {children}
    </div>
  )
}

interface CardHeaderProps {
  children: React.ReactNode
  className?: string
}

export function CardHeader({ children, className }: CardHeaderProps) {
  return (
    <div className={cn('flex flex-col space-y-1.5 p-6', className)}>
      {children}
    </div>
  )
}

interface CardContentProps {
  children: React.ReactNode
  className?: string
}

export function CardContent({ children, className }: CardContentProps) {
  return (
    <div className={cn('p-6 pt-0', className)}>
      {children}
    </div>
  )
}
\`\`\`

### 3. 表单组件

\`\`\`tsx
// Input 组件
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
}

export function Input({ label, error, helperText, className, ...props }: InputProps) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
          {label}
        </label>
      )}
      <input
        className={cn(
          'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
          error && 'border-destructive focus-visible:ring-destructive',
          className
        )}
        {...props}
      />
      {error && (
        <p className="text-sm text-destructive">{error}</p>
      )}
      {helperText && !error && (
        <p className="text-sm text-muted-foreground">{helperText}</p>
      )}
    </div>
  )
}
\`\`\`

## 设计规范文档

### 1. 组件使用指南

\`\`\`markdown
# Button 组件使用指南

## 基本用法

\`\`\`tsx
<Button>点击我</Button>
<Button variant="secondary">次要按钮</Button>
<Button variant="outline">轮廓按钮</Button>
\`\`\`

## 尺寸

\`\`\`tsx
<Button size="sm">小按钮</Button>
<Button size="md">中等按钮</Button>
<Button size="lg">大按钮</Button>
\`\`\`

## 状态

\`\`\`tsx
<Button disabled>禁用按钮</Button>
\`\`\`

## 最佳实践

- 主要操作使用 primary 变体
- 次要操作使用 secondary 或 outline 变体
- 危险操作使用 error 变体
- 按钮文字应该简洁明了
\`\`\`

### 2. 设计原则文档

\`\`\`markdown
# 设计原则

## 一致性

- 使用统一的颜色、字体和间距
- 保持相同的交互模式
- 遵循既定的视觉层次

## 可访问性

- 确保足够的颜色对比度
- 提供键盘导航支持
- 使用语义化的 HTML 标签

## 响应式设计

- 移动优先的设计方法
- 灵活的布局系统
- 适配不同屏幕尺寸
\`\`\`

## 工具链建设

### 1. Storybook 集成

\`\`\`javascript
// .storybook/main.js
module.exports = {
  stories: ['../src/**/*.stories.@(js|jsx|ts|tsx)'],
  addons: [
    '@storybook/addon-essentials',
    '@storybook/addon-a11y',
    '@storybook/addon-docs'
  ],
  framework: '@storybook/react',
  typescript: {
    check: false,
    reactDocgen: 'react-docgen-typescript'
  }
}
\`\`\`

### 2. 自动化测试

\`\`\`javascript
// Button.test.tsx
import { render, screen, fireEvent } from '@testing-library/react'
import { Button } from './Button'

describe('Button', () => {
  it('renders correctly', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByRole('button')).toBeInTheDocument()
  })
  
  it('handles click events', () => {
    const handleClick = jest.fn()
    render(<Button onClick={handleClick}>Click me</Button>)
    
    fireEvent.click(screen.getByRole('button'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })
  
  it('is disabled when disabled prop is true', () => {
    render(<Button disabled>Click me</Button>)
    expect(screen.getByRole('button')).toBeDisabled()
  })
})
\`\`\`

### 3. 设计令牌管理

\`\`\`javascript
// design-tokens.js
export const tokens = {
  colors: {
    primary: {
      50: '#eff6ff',
      100: '#dbeafe',
      500: '#3b82f6',
      600: '#2563eb',
      900: '#1e3a8a'
    }
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem'
  },
  typography: {
    fontFamily: {
      sans: ['Inter', 'sans-serif'],
      mono: ['Fira Code', 'monospace']
    },
    fontSize: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem'
    }
  }
}
\`\`\`

## 实施策略

### 1. 渐进式实施

- 从核心组件开始
- 逐步扩展到复杂组件
- 持续迭代和改进

### 2. 团队协作

- 设计师和开发者密切合作
- 建立清晰的沟通机制
- 定期审查和更新

### 3. 版本管理

\`\`\`json
{
  "name": "@company/design-system",
  "version": "1.2.0",
  "description": "Company Design System",
  "main": "dist/index.js",
  "types": "dist/index.d.ts",
  "files": [
    "dist"
  ],
  "scripts": {
    "build": "tsc",
    "test": "jest",
    "storybook": "storybook dev -p 6006",
    "build-storybook": "storybook build"
  }
}
\`\`\`

## 最佳实践

### 1. 组件设计

- 单一职责原则
- 可组合性
- 可配置性
- 可访问性

### 2. 文档维护

- 及时更新文档
- 提供使用示例
- 记录变更历史

### 3. 质量保证

- 自动化测试
- 代码审查
- 性能监控

## 总结

设计系统是一个持续演进的过程，需要团队协作、工具支持和最佳实践。通过建立完善的设计系统，我们可以：

- 提高开发效率
- 确保产品一致性
- 降低维护成本
- 改善用户体验

记住，设计系统不是一成不变的，需要根据项目需求和用户反馈不断优化和改进。`,
    date: "2025-09-05",
    tags: ["设计系统", "UI/UX", "组件库"],
    readTime: "15 分钟阅读",
    category: "设计开发",
  },
  {
    id: 7,
    title: "微前端架构实践",
    content: `# 微前端架构实践

微前端是一种将前端应用拆分为多个独立、可部署的小型应用的架构模式。它允许团队独立开发、测试和部署不同的功能模块。

## 什么是微前端？

微前端是一种架构模式，它将前端应用拆分为多个独立的、可独立部署的小型应用。每个微前端应用都有自己的：

- **独立的代码库**
- **独立的开发团队**
- **独立的技术栈**
- **独立的部署流程**

## 微前端的优势

### 1. 技术栈灵活性

不同团队可以选择最适合的技术栈：

\`\`\`javascript
// 主应用 (React)
const MainApp = () => {
  return (
    <div>
      <Header />
      <MicroFrontend 
        name="user-management"
        host="https://user-app.example.com"
        module="./UserApp"
      />
    </div>
  )
}

// 用户管理应用 (Vue)
const UserApp = {
  template: \`
    <div class="user-management">
      <h2>用户管理</h2>
      <UserList />
    </div>
  \`
}
\`\`\`

### 2. 独立部署

每个微前端应用可以独立部署，不影响其他应用：

\`\`\`yaml
# user-app 的部署配置
apiVersion: apps/v1
kind: Deployment
metadata:
  name: user-app
spec:
  replicas: 3
  selector:
    matchLabels:
      app: user-app
  template:
    metadata:
      labels:
        app: user-app
    spec:
      containers:
      - name: user-app
        image: user-app:v1.2.0
        ports:
        - containerPort: 3000
\`\`\`

### 3. 团队自治

不同团队可以独立工作，减少协调成本。

## 微前端实现方案

### 1. 模块联邦 (Module Federation)

\`\`\`javascript
// webpack.config.js
const ModuleFederationPlugin = require('@module-federation/webpack')

module.exports = {
  mode: 'development',
  plugins: [
    new ModuleFederationPlugin({
      name: 'shell',
      remotes: {
        userApp: 'userApp@http://localhost:3001/remoteEntry.js',
        productApp: 'productApp@http://localhost:3002/remoteEntry.js'
      }
    })
  ]
}

// 使用远程模块
const UserApp = React.lazy(() => import('userApp/UserApp'))
const ProductApp = React.lazy(() => import('productApp/ProductApp'))
\`\`\`

### 2. 单页应用路由

\`\`\`javascript
// 路由配置
const routes = [
  {
    path: '/',
    component: HomePage
  },
  {
    path: '/users/*',
    component: () => import('./microfrontends/UserApp')
  },
  {
    path: '/products/*',
    component: () => import('./microfrontends/ProductApp')
  }
]

// 动态加载微前端
function loadMicroFrontend(name, elementId) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = \`/microfrontends/\${name}/bundle.js\`
    script.onload = () => {
      const app = window[\`\${name}App\`]
      if (app) {
        app.mount(\`#\${elementId}\`)
        resolve(app)
      } else {
        reject(new Error(\`Failed to load \${name} app\`))
      }
    }
    script.onerror = reject
    document.head.appendChild(script)
  })
}
\`\`\`

### 3. iframe 集成

\`\`\`javascript
// iframe 微前端
class IframeMicroFrontend {
  constructor(name, url, container) {
    this.name = name
    this.url = url
    this.container = container
    this.iframe = null
  }
  
  mount() {
    this.iframe = document.createElement('iframe')
    this.iframe.src = this.url
    this.iframe.style.width = '100%'
    this.iframe.style.height = '100%'
    this.iframe.style.border = 'none'
    
    this.container.appendChild(this.iframe)
    
    // 监听消息
    window.addEventListener('message', this.handleMessage.bind(this))
  }
  
  unmount() {
    if (this.iframe) {
      this.container.removeChild(this.iframe)
      this.iframe = null
    }
  }
  
  handleMessage(event) {
    if (event.origin !== this.url) return
    
    const { type, payload } = event.data
    
    switch (type) {
      case 'NAVIGATE':
        this.navigate(payload.path)
        break
      case 'SHARE_DATA':
        this.shareData(payload.data)
        break
    }
  }
  
  navigate(path) {
    // 处理导航
    window.history.pushState(null, '', path)
  }
  
  shareData(data) {
    // 共享数据到其他微前端
    window.dispatchEvent(new CustomEvent('microfrontend-data', {
      detail: { source: this.name, data }
    }))
  }
}
\`\`\`

## 状态管理

### 1. 全局状态共享

\`\`\`javascript
// 全局状态管理
class GlobalStateManager {
  constructor() {
    this.state = {}
    this.listeners = new Map()
  }
  
  setState(key, value) {
    this.state[key] = value
    this.notifyListeners(key, value)
  }
  
  getState(key) {
    return this.state[key]
  }
  
  subscribe(key, callback) {
    if (!this.listeners.has(key)) {
      this.listeners.set(key, new Set())
    }
    this.listeners.get(key).add(callback)
    
    // 返回取消订阅函数
    return () => {
      this.listeners.get(key)?.delete(callback)
    }
  }
  
  notifyListeners(key, value) {
    const callbacks = this.listeners.get(key)
    if (callbacks) {
      callbacks.forEach(callback => callback(value))
    }
  }
}

// 使用示例
const globalState = new GlobalStateManager()

// 在微前端中订阅状态
const unsubscribe = globalState.subscribe('user', (user) => {
  console.log('User updated:', user)
})

// 更新状态
globalState.setState('user', { id: 1, name: 'John' })
\`\`\`

### 2. 事件总线

\`\`\`javascript
// 事件总线
class EventBus {
  constructor() {
    this.events = new Map()
  }
  
  on(event, callback) {
    if (!this.events.has(event)) {
      this.events.set(event, new Set())
    }
    this.events.get(event).add(callback)
  }
  
  off(event, callback) {
    const callbacks = this.events.get(event)
    if (callbacks) {
      callbacks.delete(callback)
    }
  }
  
  emit(event, data) {
    const callbacks = this.events.get(event)
    if (callbacks) {
      callbacks.forEach(callback => callback(data))
    }
  }
}

// 使用示例
const eventBus = new EventBus()

// 监听事件
eventBus.on('user-login', (user) => {
  console.log('User logged in:', user)
})

// 发送事件
eventBus.emit('user-login', { id: 1, name: 'John' })
\`\`\`

## 样式隔离

### 1. CSS 模块化

\`\`\`css
/* user-app.css */
.user-management {
  padding: 20px;
  background: #f5f5f5;
}

.user-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

.user-card {
  background: white;
  border-radius: 8px;
  padding: 16px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
\`\`\`

### 2. Shadow DOM

\`\`\`javascript
// 使用 Shadow DOM 隔离样式
class MicroFrontendElement extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
  }
  
  connectedCallback() {
    this.render()
  }
  
  render() {
    this.shadowRoot.innerHTML = \`
      <style>
        .microfrontend {
          padding: 20px;
          background: #f5f5f5;
        }
      </style>
      <div class="microfrontend">
        <h2>微前端应用</h2>
        <p>这是隔离的样式</p>
      </div>
    \`
  }
}

customElements.define('micro-frontend', MicroFrontendElement)
\`\`\`

## 部署策略

### 1. 独立部署

\`\`\`yaml
# 主应用部署
apiVersion: apps/v1
kind: Deployment
metadata:
  name: main-app
spec:
  replicas: 3
  selector:
    matchLabels:
      app: main-app
  template:
    metadata:
      labels:
        app: main-app
    spec:
      containers:
      - name: main-app
        image: main-app:v1.0.0
        ports:
        - containerPort: 3000
---
# 用户应用部署
apiVersion: apps/v1
kind: Deployment
metadata:
  name: user-app
spec:
  replicas: 2
  selector:
    matchLabels:
      app: user-app
  template:
    metadata:
      labels:
        app: user-app
    spec:
      containers:
      - name: user-app
        image: user-app:v1.2.0
        ports:
        - containerPort: 3001
\`\`\`

### 2. 蓝绿部署

\`\`\`javascript
// 蓝绿部署脚本
const deployMicroFrontend = async (appName, version) => {
  // 部署到绿色环境
  await deployToGreen(appName, version)
  
  // 健康检查
  const isHealthy = await healthCheck(\`\${appName}-green\`)
  if (!isHealthy) {
    throw new Error('Health check failed')
  }
  
  // 切换流量
  await switchTraffic(appName, 'green')
  
  // 清理蓝色环境
  await cleanupBlue(appName)
}
\`\`\`

## 监控和调试

### 1. 性能监控

\`\`\`javascript
// 性能监控
class MicroFrontendMonitor {
  constructor() {
    this.metrics = new Map()
  }
  
  trackLoadTime(appName, loadTime) {
    this.metrics.set(\`\${appName}-load-time\`, loadTime)
    this.sendMetrics('load-time', { app: appName, time: loadTime })
  }
  
  trackError(appName, error) {
    this.metrics.set(\`\${appName}-error\`, error)
    this.sendMetrics('error', { app: appName, error: error.message })
  }
  
  sendMetrics(type, data) {
    // 发送到监控系统
    fetch('/api/metrics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, data, timestamp: Date.now() })
    })
  }
}
\`\`\`

### 2. 错误边界

\`\`\`javascript
// React 错误边界
class MicroFrontendErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }
  
  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }
  
  componentDidCatch(error, errorInfo) {
    console.error('MicroFrontend Error:', error, errorInfo)
    // 发送错误报告
    this.reportError(error, errorInfo)
  }
  
  reportError(error, errorInfo) {
    fetch('/api/errors', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        error: error.message,
        stack: error.stack,
        componentStack: errorInfo.componentStack,
        timestamp: Date.now()
      })
    })
  }
  
  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <h2>应用加载失败</h2>
          <p>请刷新页面重试</p>
          <button onClick={() => window.location.reload()}>
            刷新页面
          </button>
        </div>
      )
    }
    
    return this.props.children
  }
}
\`\`\`

## 最佳实践

### 1. 设计原则

- **单一职责**：每个微前端只负责一个业务领域
- **松耦合**：微前端之间应该尽可能独立
- **高内聚**：相关功能应该组织在一起

### 2. 技术选型

- 选择成熟稳定的技术栈
- 考虑团队的技术能力
- 保持技术栈的一致性

### 3. 团队协作

- 建立清晰的沟通机制
- 制定统一的开发规范
- 定期进行技术分享

## 总结

微前端架构为大型前端应用提供了新的解决方案，它允许团队独立开发、测试和部署不同的功能模块。通过合理的设计和实施，微前端可以：

- 提高开发效率
- 降低系统复杂度
- 增强团队自治性
- 改善用户体验

记住，微前端不是银弹，需要根据项目实际情况选择合适的实现方案。`,
    date: "2025-09-01",
    tags: ["微前端", "架构设计", "工程化"],
    readTime: "18 分钟阅读",
    category: "架构设计",
  },
  {
    id: 8,
    title: "Web 性能监控与优化",
    content: `# Web 性能监控与优化

Web 性能直接影响用户体验和业务指标。建立完善的性能监控体系，持续优化应用性能，是现代 Web 开发的重要任务。

## 性能指标

### 1. 核心 Web 指标 (Core Web Vitals)

\`\`\`javascript
// 测量 LCP (Largest Contentful Paint)
const observer = new PerformanceObserver((list) => {
  const entries = list.getEntries()
  const lastEntry = entries[entries.length - 1]
  console.log('LCP:', lastEntry.startTime)
})

observer.observe({ entryTypes: ['largest-contentful-paint'] })

// 测量 FID (First Input Delay)
const fidObserver = new PerformanceObserver((list) => {
  const entries = list.getEntries()
  entries.forEach(entry => {
    console.log('FID:', entry.processingStart - entry.startTime)
  })
})

fidObserver.observe({ entryTypes: ['first-input'] })

// 测量 CLS (Cumulative Layout Shift)
let clsValue = 0
const clsObserver = new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    if (!entry.hadRecentInput) {
      clsValue += entry.value
    }
  }
  console.log('CLS:', clsValue)
})

clsObserver.observe({ entryTypes: ['layout-shift'] })
\`\`\`

### 2. 自定义性能指标

\`\`\`javascript
// 页面加载时间
const pageLoadTime = performance.timing.loadEventEnd - performance.timing.navigationStart
console.log('页面加载时间:', pageLoadTime)

// 首屏渲染时间
const firstPaint = performance.getEntriesByType('paint')[0]
console.log('首屏渲染时间:', firstPaint.startTime)

// 资源加载时间
const resources = performance.getEntriesByType('resource')
resources.forEach(resource => {
  console.log(\`\${resource.name}: \${resource.duration}ms\`)
})
\`\`\`

## 性能监控工具

### 1. 自定义监控

\`\`\`javascript
class PerformanceMonitor {
  constructor() {
    this.metrics = {}
    this.init()
  }
  
  init() {
    // 监听页面加载完成
    window.addEventListener('load', () => {
      this.collectMetrics()
    })
    
    // 监听页面卸载
    window.addEventListener('beforeunload', () => {
      this.sendMetrics()
    })
  }
  
  collectMetrics() {
    // 收集性能指标
    this.metrics = {
      // 页面加载时间
      pageLoadTime: performance.timing.loadEventEnd - performance.timing.navigationStart,
      
      // DNS 查询时间
      dnsTime: performance.timing.domainLookupEnd - performance.timing.domainLookupStart,
      
      // TCP 连接时间
      tcpTime: performance.timing.connectEnd - performance.timing.connectStart,
      
      // 请求响应时间
      requestTime: performance.timing.responseEnd - performance.timing.requestStart,
      
      // DOM 解析时间
      domParseTime: performance.timing.domContentLoadedEventEnd - performance.timing.domLoading,
      
      // 首屏渲染时间
      firstPaint: this.getFirstPaint(),
      
      // 最大内容绘制时间
      lcp: this.getLCP(),
      
      // 首次输入延迟
      fid: this.getFID(),
      
      // 累积布局偏移
      cls: this.getCLS()
    }
  }
  
  getFirstPaint() {
    const paintEntries = performance.getEntriesByType('paint')
    const firstPaint = paintEntries.find(entry => entry.name === 'first-paint')
    return firstPaint ? firstPaint.startTime : 0
  }
  
  getLCP() {
    return new Promise((resolve) => {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries()
        const lastEntry = entries[entries.length - 1]
        resolve(lastEntry.startTime)
      })
      observer.observe({ entryTypes: ['largest-contentful-paint'] })
    })
  }
  
  getFID() {
    return new Promise((resolve) => {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries()
        entries.forEach(entry => {
          resolve(entry.processingStart - entry.startTime)
        })
      })
      observer.observe({ entryTypes: ['first-input'] })
    })
  }
  
  getCLS() {
    let clsValue = 0
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!entry.hadRecentInput) {
          clsValue += entry.value
        }
      }
    })
    observer.observe({ entryTypes: ['layout-shift'] })
    return clsValue
  }
  
  sendMetrics() {
    // 发送指标到监控系统
    fetch('/api/metrics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...this.metrics,
        url: window.location.href,
        timestamp: Date.now(),
        userAgent: navigator.userAgent
      })
    })
  }
}

// 初始化监控
const monitor = new PerformanceMonitor()
\`\`\`

### 2. 第三方监控工具

\`\`\`javascript
// 使用 Google Analytics
gtag('config', 'GA_MEASUREMENT_ID', {
  custom_map: {
    'custom_parameter_1': 'page_load_time',
    'custom_parameter_2': 'first_paint'
  }
})

// 发送自定义指标
gtag('event', 'page_performance', {
  page_load_time: pageLoadTime,
  first_paint: firstPaint,
  lcp: lcpValue
})

// 使用 Sentry 监控错误
Sentry.init({
  dsn: 'YOUR_DSN',
  integrations: [
    new Sentry.BrowserTracing({
      tracingOrigins: ['localhost', 'your-domain.com']
    })
  ],
  tracesSampleRate: 1.0
})
\`\`\`

## 性能优化策略

### 1. 资源优化

\`\`\`javascript
// 图片懒加载
class LazyImageLoader {
  constructor() {
    this.observer = new IntersectionObserver(this.handleIntersection.bind(this))
    this.images = document.querySelectorAll('img[data-src]')
    this.images.forEach(img => this.observer.observe(img))
  }
  
  handleIntersection(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target
        img.src = img.dataset.src
        img.classList.remove('lazy')
        this.observer.unobserve(img)
      }
    })
  }
}

// 代码分割
const LazyComponent = React.lazy(() => import('./LazyComponent'))

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LazyComponent />
    </Suspense>
  )
}

// 预加载关键资源
const preloadResource = (href, as) => {
  const link = document.createElement('link')
  link.rel = 'preload'
  link.href = href
  link.as = as
  document.head.appendChild(link)
}

// 预加载关键 CSS
preloadResource('/styles/critical.css', 'style')
\`\`\`

### 2. 缓存策略

\`\`\`javascript
// Service Worker 缓存
const CACHE_NAME = 'app-cache-v1'
const urlsToCache = [
  '/',
  '/styles/main.css',
  '/scripts/main.js',
  '/images/logo.png'
]

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  )
})

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response
        }
        return fetch(event.request)
      })
  )
})

// HTTP 缓存头
app.use(express.static('public', {
  maxAge: '1y',
  etag: true,
  lastModified: true
}))
\`\`\`

### 3. 网络优化

\`\`\`javascript
// 请求去重
class RequestDeduplicator {
  constructor() {
    this.pendingRequests = new Map()
  }
  
  async request(url, options = {}) {
    const key = \`\${url}-\${JSON.stringify(options)}\`
    
    if (this.pendingRequests.has(key)) {
      return this.pendingRequests.get(key)
    }
    
    const promise = fetch(url, options)
    this.pendingRequests.set(key, promise)
    
    try {
      const result = await promise
      this.pendingRequests.delete(key)
      return result
    } catch (error) {
      this.pendingRequests.delete(key)
      throw error
    }
  }
}

// 请求重试
const retryRequest = async (url, options = {}, maxRetries = 3) => {
  for (let i = 0; i < maxRetries; i++) {
    try {
      const response = await fetch(url, options)
      if (response.ok) {
        return response
      }
    } catch (error) {
      if (i === maxRetries - 1) {
        throw error
      }
      await new Promise(resolve => setTimeout(resolve, 1000 * Math.pow(2, i)))
    }
  }
}
\`\`\`

## 性能分析工具

### 1. Chrome DevTools

\`\`\`javascript
// 性能分析
const startProfiling = () => {
  if (performance.mark) {
    performance.mark('start-profiling')
  }
}

const endProfiling = () => {
  if (performance.mark) {
    performance.mark('end-profiling')
    performance.measure('profiling-duration', 'start-profiling', 'end-profiling')
  }
}

// 内存使用分析
const analyzeMemory = () => {
  if (performance.memory) {
    console.log('内存使用情况:', {
      used: performance.memory.usedJSHeapSize,
      total: performance.memory.totalJSHeapSize,
      limit: performance.memory.jsHeapSizeLimit
    })
  }
}
\`\`\`

### 2. 自动化性能测试

\`\`\`javascript
// 使用 Puppeteer 进行性能测试
const puppeteer = require('puppeteer')

async function performanceTest() {
  const browser = await puppeteer.launch()
  const page = await browser.newPage()
  
  // 启用性能监控
  await page.tracing.start({ path: 'trace.json' })
  
  // 访问页面
  await page.goto('https://example.com')
  
  // 等待页面加载完成
  await page.waitForLoadState('networkidle')
  
  // 获取性能指标
  const metrics = await page.evaluate(() => {
    const navigation = performance.getEntriesByType('navigation')[0]
    return {
      loadTime: navigation.loadEventEnd - navigation.loadEventStart,
      domContentLoaded: navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart,
      firstPaint: performance.getEntriesByType('paint')[0].startTime
    }
  })
  
  console.log('性能指标:', metrics)
  
  // 停止性能监控
  await page.tracing.stop()
  
  await browser.close()
}
\`\`\`

## 持续优化

### 1. 性能预算

\`\`\`javascript
// 性能预算配置
const performanceBudget = {
  pageLoadTime: 3000,    // 3秒
  firstPaint: 1500,      // 1.5秒
  lcp: 2500,             // 2.5秒
  fid: 100,              // 100ms
  cls: 0.1               // 0.1
}

// 检查性能预算
const checkPerformanceBudget = (metrics) => {
  const violations = []
  
  Object.keys(performanceBudget).forEach(key => {
    if (metrics[key] > performanceBudget[key]) {
      violations.push({
        metric: key,
        actual: metrics[key],
        budget: performanceBudget[key]
      })
    }
  })
  
  if (violations.length > 0) {
    console.warn('性能预算超标:', violations)
    // 发送告警
    sendAlert(violations)
  }
}
\`\`\`

### 2. 自动化优化

\`\`\`javascript
// 自动优化图片
const optimizeImages = () => {
  const images = document.querySelectorAll('img')
  images.forEach(img => {
    if (img.dataset.src && !img.src) {
      // 使用 WebP 格式
      const webpSrc = img.dataset.src.replace(/\.(jpg|jpeg|png)$/, '.webp')
      img.src = webpSrc
    }
  })
}

// 自动预加载关键资源
const preloadCriticalResources = () => {
  const criticalResources = [
    '/styles/critical.css',
    '/scripts/critical.js',
    '/fonts/main.woff2'
  ]
  
  criticalResources.forEach(resource => {
    const link = document.createElement('link')
    link.rel = 'preload'
    link.href = resource
    link.as = resource.endsWith('.css') ? 'style' : 'script'
    document.head.appendChild(link)
  })
}
\`\`\`

## 总结

Web 性能监控与优化是一个持续的过程，需要：

1. **建立完善的监控体系**：收集关键性能指标
2. **使用合适的工具**：选择合适的监控和分析工具
3. **实施优化策略**：从资源、缓存、网络等方面优化
4. **持续改进**：建立性能预算，持续监控和优化

通过系统性的性能优化，我们可以显著提升用户体验，改善业务指标。记住，性能优化不是一次性的工作，而是需要持续关注和改进的过程。`,
    date: "2025-08-28",
    tags: ["性能优化", "监控", "Web"],
    readTime: "14 分钟阅读",
    category: "性能优化",
  },
  // 可以添加更多文章...
]

interface BlogPostPageProps {
  params: Promise<{ id: string }>
}

// 生成静态参数
export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    id: post.id.toString(),
  }))
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { id } = await params
  const post = blogPosts.find((p) => p.id === Number.parseInt(id))

  if (!post) {
    notFound()
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="container max-w-4xl mx-auto">
        <div className="mb-8">
          <Button variant="ghost" asChild className="mb-6">
            <Link href="/blog">
              <ArrowLeft className="h-4 w-4 mr-2" />
              返回博客列表
            </Link>
          </Button>

          <div className="space-y-6">
            <div className="space-y-4">
              <Badge variant="secondary">{post.category}</Badge>
              <h1 className="text-4xl font-bold tracking-tight text-balance">{post.title}</h1>

              <div className="flex items-center space-x-4 text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4" />
                  <span>{post.date}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4" />
                  <span>{post.readTime}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    <Tag className="h-3 w-3 mr-1" />
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="aspect-video bg-muted rounded-lg overflow-hidden">
              <img
                src={`/abstract-geometric-shapes.png?height=400&width=800&query=${encodeURIComponent(post.title + " detailed blog illustration")}`}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <Card>
          <CardContent className="p-8">
            <MarkdownRenderer content={post.content} />
          </CardContent>
        </Card>

        <div className="mt-12 text-center">
          <Button asChild>
            <Link href="/blog">查看更多文章</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
