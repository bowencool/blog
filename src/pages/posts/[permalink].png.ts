import { generateOgImageForPost } from "@utils/og";
import { type BlogPost, getPostPermalink, getPostsByLang, isPostPublished } from "@utils/posts";
import type { APIRoute } from "astro";

export async function getStaticPaths() {
  const [enPosts, zhPosts] = await Promise.all([getPostsByLang("en"), getPostsByLang("zh")]);
  const zhNeedsGenerated = new Set(
    zhPosts.filter(post => isPostPublished(post) && !post.data.ogImage).map(getPostPermalink)
  );

  const posts = enPosts.filter(
    post => isPostPublished(post) && (!post.data.ogImage || zhNeedsGenerated.has(getPostPermalink(post)))
  );

  return posts.map(post => ({
    params: { permalink: getPostPermalink(post) },
    props: { post },
  }));
}

export const GET: APIRoute = async ({ props }) => {
  const png = await generateOgImageForPost((props as { post: BlogPost }).post);
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
};
