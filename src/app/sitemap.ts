import type { MetadataRoute } from "next";
import { getPosts, siteUrl } from "@/posts";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();
  return ["", "/about", "/posts", ...posts.map((post) => post.route)].map(
    (path) => ({
      url: siteUrl + path,
      changeFrequency: "weekly",
      priority: path ? 0.8 : 1,
    })
  );
}
