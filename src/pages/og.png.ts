import { generateOgImageForSite } from "@utils/og";
import type { APIRoute } from "astro";

export const GET: APIRoute = async () => {
  const png = await generateOgImageForSite();
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
};
