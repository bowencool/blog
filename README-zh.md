[English](./README.md) | 简体中文

# Bowen 的博客

个人中英双语技术博客（[blog.bowen.cool](https://blog.bowen.cool)），基于 **Astro 7**、**Tailwind CSS v4**、**TypeScript 7** 与 **Biome** 构建。

## 技术栈

- **框架**：[Astro 7](https://astro.build/)（Content Layer API、`ClientRouter`、内置 Shiki 双主题高亮）
- **样式**：[Tailwind CSS v4](https://tailwindcss.com/)（`@tailwindcss/vite`，纯 utility class，零 `@apply`）
- **工具链**：Node.js 24、pnpm 12、TypeScript 7（`@astrojs/ts-content-mapper` 原生检查 `.astro`）、[Biome 2](https://biomejs.dev/)
- **站内搜索**：[Pagefind](https://pagefind.app/) 静态全文搜索（自动按 `en` / `zh` 拆分语言索引）
- **图表与交互**：按需客户端 [Mermaid](https://mermaid.js.org/)（跟随明暗主题重绘）与 React 19 MDX 交互组件
- **评论与封面图**：原生 [Giscus](https://giscus.app/)（实时同步明暗主题）与 [Satori](https://github.com/vercel/satori) + Resvg 动态 OG 图
- **部署**：接入 GitHub → [Vercel](https://vercel.com/) 云端自动构建（PR 自动生成 Preview，合并 `main` 自动发布生产）

## 核心特性

- **原生中英双语路由（`/` 与 `/zh/`）**：共享视图层（`src/views/`），以 `frontmatter.permalink` 锁定跨语言 URL；某篇文章仅有一种语言时自动回退展示，确保所有链接不失效。
- **现代极简阅读体验**：全站统一 `max-w-5xl` 对齐布局、编译期原生目录与左侧滚动高亮条（支持 `collapseDepth`）、顶部阅读进度条、独立顶栏代码块与一键复制、正文吸底返回顶部按钮。
- **三态主题切换**：支持「跟随系统 / 浅色 / 深色」循环切换，首屏无闪烁，自动同步 Shiki 代码块、Giscus 评论区与 Mermaid 流程图主题。
- **订阅与 SEO**：中英文全站 RSS（`/rss.xml`、`/zh/rss.xml`）、高频标签（≥ 3 篇）专属 RSS、`hreflang`、Sitemap 与 `robots.txt`。

## 本地开发

需要 **Node.js >= 22.23.4**（推荐 Node 24）与 **pnpm 12**（可通过 Corepack 或 mise 启用）。

```bash
# 安装依赖
pnpm install

# 启动热更新开发服务器
pnpm dev

# 类型检查（TypeScript 7 原生校验 .astro + .ts）
pnpm check

# Biome 代码检查与格式化
pnpm lint
pnpm format

# 生产构建（Astro 静态输出 + Pagefind 全文搜索索引）
pnpm build

# 本地预览生产构建产物
pnpm preview
```

## 开源协议

[MIT](./LICENSE)
