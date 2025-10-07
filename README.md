# 360科技网 - 科技新闻展示平台

这是一个基于 Next.js 15 构建的现代化科技新闻展示网站 Demo。

## 🚀 功能特性

- ✨ 现代化 UI 设计，响应式布局
- 📱 支持移动端和桌面端
- 🎨 使用 Tailwind CSS 构建精美界面
- 🔥 基于 Next.js 15 App Router
- 📰 多分类新闻展示（人工智能、移动互联、硬件设备等）
- 🔗 友情链接模块
- ⚡ TypeScript 类型安全

## 📦 技术栈

- **框架**: Next.js 15
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **UI**: React 18

## 🛠️ 快速开始

### 安装依赖

```bash
npm install
# 或
yarn install
# 或
pnpm install
```

### 启动开发服务器

```bash
npm run dev
# 或
yarn dev
# 或
pnpm dev
```

打开浏览器访问 [http://localhost:3000](http://localhost:3000) 查看效果。

### 构建生产版本

```bash
npm run build
npm run start
```

## 📂 项目结构

```
b360Tech/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # 根布局
│   ├── page.tsx           # 首页
│   └── globals.css        # 全局样式
├── components/            # React 组件
│   ├── Header.tsx        # 头部导航
│   ├── CategoryNav.tsx   # 分类导航
│   ├── NewsGrid.tsx      # 新闻网格
│   ├── NewsCard.tsx      # 新闻卡片
│   └── Footer.tsx        # 页脚（含友情链接）
├── data/                 # 数据文件
│   └── newsData.ts       # 模拟新闻数据
├── types/                # TypeScript 类型定义
│   └── news.ts           # 新闻类型
├── package.json          # 项目配置
├── tsconfig.json         # TypeScript 配置
├── tailwind.config.ts    # Tailwind 配置
└── next.config.js        # Next.js 配置
```

## 🎨 页面展示

- **首页**: 展示各类科技新闻，带有精美卡片设计
- **分类导航**: 可切换不同科技领域
- **友情链接**: 底部展示合作伙伴链接

## 📝 注意事项

这是一个 Demo 级别的展示项目，新闻数据为模拟数据。实际应用中需要：

1. 接入真实的后端 API
2. 添加新闻详情页面
3. 实现搜索功能
4. 添加用户评论系统
5. 优化 SEO

## 📄 License

本项目仅用于学习和演示目的。

