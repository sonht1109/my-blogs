import RSS from "rss";
import { getPosts, siteUrl } from "@/posts";

export const dynamic = "force-static";

export async function GET() {
  const feed = new RSS({
    title: "sonht1109's blog - Collection of software development knowledge",
    site_url: siteUrl,
    feed_url: `${siteUrl}/feed.xml`,
  });

  for (const { route, frontMatter } of await getPosts()) {
    const { title, date, description, tags, author } = frontMatter;
    feed.item({
      title,
      date,
      description,
      categories: tags,
      author,
      url: siteUrl + route,
    });
  }

  return new Response(feed.xml({ indent: true }), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
