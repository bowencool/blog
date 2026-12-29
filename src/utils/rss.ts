import rss from "@astrojs/rss";
import { SITE } from "@config";
import type { Locale } from "@i18n/ui";
import { localizePath, t, tTag } from "@i18n/utils";
import { getPostPermalink, getPostsByLang, getSortedPosts, type BlogPost, type TagGroup } from "./posts";

function buildRssItems(posts: BlogPost[], lang: Locale) {
  return posts.map(post => {
    const permalink = getPostPermalink(post);
    const rawOgImage =
      typeof post.data.ogImage === "string" ? post.data.ogImage : (post.data.ogImage?.src ?? `/posts/${permalink}.png`);
    const ogImage = new URL(rawOgImage, SITE.website).href;
    return {
      link: localizePath(`/posts/${permalink}`, lang),
      title: post.data.title,
      description: `<img src="${ogImage}" /><br>${post.data.description}`,
      pubDate: new Date(post.data.modDatetime ?? post.data.pubDatetime),
    };
  });
}

export async function buildSiteRss(lang: Locale) {
  const posts = getSortedPosts(await getPostsByLang(lang));
  return rss({
    title: t(lang, "websiteTitle"),
    description: t(lang, "websiteDescription"),
    site: lang === "zh" ? `${SITE.website}/zh` : SITE.website,
    items: buildRssItems(posts, lang),
    trailingSlash: true,
  });
}

export function buildTagRss(tag: TagGroup, lang: Locale) {
  const tagLabel = tTag(lang, tag.slug, tag.originalTagString);
  return rss({
    title: `${t(lang, "tags")}:${tagLabel} | ${t(lang, "websiteTitle")}`,
    description: t(lang, "tagsDescTemplate", { tag: tagLabel }),
    site: lang === "zh" ? `${SITE.website}/zh` : SITE.website,
    items: buildRssItems(tag.posts, lang),
    trailingSlash: true,
  });
}
