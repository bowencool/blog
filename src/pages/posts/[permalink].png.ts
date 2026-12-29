import type { APIRoute } from "astro";
import { generateOgImageForPost } from "@utils/og";
import { getPostPermalink, getPostsByLang, type BlogPost } from "@utils/posts";

export async function getStaticPaths() {
  const posts = (await getPostsByLang("en")).filter(({ data }) => !data.draft && !data.ogImage);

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
