import type { APIContext } from "astro";
import { SITE } from "@config";
import { getPostsByLang, getUniqueTags, type TagGroup } from "@utils/posts";
import { buildTagRss } from "@utils/rss";

export async function getStaticPaths() {
  const posts = await getPostsByLang("en");
  const tags = getUniqueTags(posts);
  return tags
    .filter(tag => SITE.tagRssable(tag))
    .map(tag => ({
      params: { tag: tag.slug },
      props: { tag },
    }));
}

export async function GET(ctx: APIContext<{ tag: TagGroup }, { tag: string }>) {
  return buildTagRss(ctx.props.tag, "en");
}
