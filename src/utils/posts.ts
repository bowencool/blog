import { getCollection, type CollectionEntry } from "astro:content";
import { SITE } from "@config";
import type { Locale } from "@i18n/ui";
import { slugifyStr } from "./slugify";

export type BlogPost = CollectionEntry<"blog">;

export interface TagGroup {
  slug: string;
  originalTagString: string;
  count: number;
  posts: BlogPost[];
}

export interface PaginationResult {
  totalPages: number;
  currentPage: number;
  paginatedPosts: BlogPost[];
}

export function getPostLang(postId: string): Locale {
  return postId.startsWith("zh/") ? "zh" : "en";
}

export function getPostPermalink(post: BlogPost): string {
  return post.data.permalink || post.id.replace(/^zh\//, "");
}

export function isPostPublished(post: BlogPost): boolean {
  const isPublishTimePassed = Date.now() > new Date(post.data.pubDatetime).getTime() - SITE.scheduledPostMargin;
  return !post.data.draft && (import.meta.env.DEV || isPublishTimePassed);
}

/**
 * Returns one post per unique permalink for the requested locale.
 * If a translation in `lang` does not exist, falls back to the available locale
 * so every permalink stays accessible under both `/` and `/zh/`.
 */
export async function getPostsByLang(lang: Locale): Promise<BlogPost[]> {
  const allPosts = await getCollection("blog");
  const byPermalink = new Map<string, BlogPost[]>();

  for (const post of allPosts) {
    if (!isPostPublished(post)) continue;
    const key = getPostPermalink(post);
    const list = byPermalink.get(key);
    if (list) {
      list.push(post);
    } else {
      byPermalink.set(key, [post]);
    }
  }

  const result: BlogPost[] = [];
  for (const candidates of byPermalink.values()) {
    const match = candidates.find(post => getPostLang(post.id) === lang);
    result.push(match ?? candidates[0]);
  }
  return result;
}

export function getSortedPosts(posts: BlogPost[]): BlogPost[] {
  return posts
    .filter(isPostPublished)
    .sort(
      (a, b) =>
        Math.floor(new Date(b.data.modDatetime ?? b.data.pubDatetime).getTime() / 1000) -
        Math.floor(new Date(a.data.modDatetime ?? a.data.pubDatetime).getTime() / 1000)
    );
}

export function getUniqueTags(posts: BlogPost[]): TagGroup[] {
  const publishedPosts = posts.filter(isPostPublished);
  const map = new Map<string, TagGroup>();
  for (const post of publishedPosts) {
    for (const originalTagString of post.data.tags) {
      const slug = slugifyStr(originalTagString);
      const existing = map.get(slug);
      if (existing) {
        existing.count += 1;
        existing.posts.push(post);
      } else {
        map.set(slug, {
          slug,
          originalTagString,
          count: 1,
          posts: [post],
        });
      }
    }
  }

  const tags = Array.from(map.values());
  for (const tag of tags) {
    tag.posts = getSortedPosts(tag.posts);
    tag.count = tag.posts.length;
  }
  return tags.sort((a, b) => b.count - a.count || a.slug.localeCompare(b.slug));
}

export function getPageNumbers(numberOfPosts: number): number[] {
  const numberOfPages = Math.ceil(numberOfPosts / SITE.postPerPage);
  return Array.from({ length: numberOfPages }, (_, i) => i + 1);
}

export function getPagination({
  posts,
  page,
  isIndex = false,
}: {
  posts: BlogPost[];
  page: string | number;
  isIndex?: boolean;
}): PaginationResult {
  const totalPagesArray = getPageNumbers(posts.length);
  const totalPages = totalPagesArray.length;
  const currentPage = isIndex
    ? 1
    : page && !Number.isNaN(Number(page)) && totalPagesArray.includes(Number(page))
      ? Number(page)
      : 0;

  const lastPost = isIndex ? SITE.postPerPage : currentPage * SITE.postPerPage;
  const startPost = isIndex ? 0 : lastPost - SITE.postPerPage;
  const paginatedPosts = posts.slice(startPost, lastPost);

  return {
    totalPages,
    currentPage,
    paginatedPosts,
  };
}

export function estimateReadingTime(body: string | undefined): number {
  if (!body) return 1;
  const stripped = body
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ");
  const cjkChars = (stripped.match(/[\u4e00-\u9fff\u3040-\u30ff]/g) ?? []).length;
  const latinWords = stripped
    .replace(/[\u4e00-\u9fff\u3040-\u30ff]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const minutes = cjkChars / 350 + latinWords / 200;
  return Math.max(1, Math.round(minutes));
}
