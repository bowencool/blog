import { buildSiteRss } from "@utils/rss";

export async function GET() {
  return buildSiteRss("zh");
}
