English | [简体中文](./README-zh.md)

# Bowen's Blog

Personal bilingual blog ([blog.bowen.cool](https://blog.bowen.cool)) built with **Astro 7**, **Tailwind CSS v4**, **TypeScript 7**, and **Biome**.

## Tech Stack

- **Framework**: [Astro 7](https://astro.build/) (Content Layer API, `ClientRouter`, built-in Shiki dual themes)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`, pure utility classes, zero `@apply`)
- **Language & Tooling**: Node.js 24, pnpm 12, TypeScript 7 (`@astrojs/ts-content-mapper`), [Biome 2](https://biomejs.dev/)
- **Search**: [Pagefind](https://pagefind.app/) static full-text search with automatic `en` / `zh` language indexes
- **Diagrams & MDX**: On-demand client-side [Mermaid](https://mermaid.js.org/) (theme-aware) & React 19 MDX islands
- **Comments & OG Images**: Native [Giscus](https://giscus.app/) (theme-synced) & [Satori](https://github.com/vercel/satori) + Resvg dynamic OG PNGs
- **Deployment**: Automatic cloud builds on [Vercel](https://vercel.com/) via GitHub integration

## Features

- **Native Bilingual Routing (`/` & `/zh/`)**: Shared view layer (`src/views/`) with automatic fallback when an article exists in only one language, using `frontmatter.permalink` to keep URLs stable across locales.
- **Editorial Reading Experience**: Unified `max-w-5xl` layout, compile-time Table of Contents with active scroll indicator (`collapseDepth` supported), scroll-driven reading progress bar, code block header bar with copy button, and sticky back-to-top button.
- **Three-State Theme Switcher**: System / Light / Dark mode with no-flash initialization, syncing Shiki code blocks, Giscus comments, and Mermaid diagrams.
- **Feeds & SEO**: Full-site bilingual RSS (`/rss.xml`, `/zh/rss.xml`), tag-specific RSS for tags with ≥ 3 posts, `hreflang` alternates, sitemap, and `robots.txt`.

## Development

Requires **Node.js >= 22.23.4** (Node 24 recommended) and **pnpm 12** (via Corepack or mise).

```bash
# Install dependencies
pnpm install

# Start dev server with HMR
pnpm dev

# Type-check (.astro + .ts via TypeScript 7)
pnpm check

# Lint & format with Biome
pnpm lint
pnpm format

# Production build (Astro static site + Pagefind search index)
pnpm build

# Preview production build locally
pnpm preview
```

## License

[MIT](./LICENSE)
