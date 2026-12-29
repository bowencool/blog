import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import { rehypeHeadingIds, unified } from "@astrojs/markdown-remark";
import tailwindcss from "@tailwindcss/vite";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeExternalLinks from "rehype-external-links";
import { h } from "hastscript";
import { rehypeMermaidClient } from "./src/utils/rehypeMermaid";

export default defineConfig({
  site: "https://blog.bowen.cool",
  server: {
    host: "0.0.0.0",
  },
  i18n: {
    defaultLocale: "en",
    locales: ["en", "zh"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [react(), sitemap(), mdx()],
  markdown: {
    shikiConfig: {
      themes: {
        light: "github-light",
        dark: "github-dark-default",
      },
      defaultColor: false,
      wrap: false,
    },
    processor: unified({
      rehypePlugins: [
        rehypeHeadingIds,
        [
          rehypeAutolinkHeadings,
          {
            behavior: "append",
            properties: {
              className: [
                "heading-anchor",
                "ml-2",
                "no-underline",
                "text-zinc-400",
                "opacity-0",
                "transition-opacity",
                "hover:text-blue-600",
                "dark:text-zinc-500",
                "dark:hover:text-blue-400",
              ],
              ariaLabel: "Link to section",
              tabIndex: -1,
            },
            content: () => h("span", { ariaHidden: "true" }, "#"),
          },
        ],
        [rehypeExternalLinks, { target: "_blank", rel: ["noopener", "noreferrer"] }],
        rehypeMermaidClient,
      ],
    }),
  },
  vite: {
    plugins: [tailwindcss()],
    server: {
      allowedHosts: ["blog-local.bowen.cool"],
    },
    preview: {
      allowedHosts: ["blog-local.bowen.cool"],
    },
    optimizeDeps: {
      exclude: ["@resvg/resvg-js"],
    },
  },
});
