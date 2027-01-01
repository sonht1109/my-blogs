import { PostCard } from "nextra-theme-blog";
import { getPosts } from "@/posts";

type Props = { params: Promise<{ tag: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await getPosts();
  const tags = new Set(posts.flatMap((post) => post.frontMatter.tags ?? []));
  return Array.from(tags, (tag) => ({ tag }));
}

export async function generateMetadata({ params }: Props) {
  return {
    title: `Posts tagged with “${decodeURIComponent((await params).tag)}”`,
  };
}

export default async function TaggedPosts({ params }: Props) {
  const tag = decodeURIComponent((await params).tag);
  const posts = (await getPosts()).filter((post) =>
    post.frontMatter.tags?.includes(tag)
  );
  return (
    <div data-pagefind-ignore="all">
      <h1>Posts tagged with “{tag}”</h1>
      {posts.map((post) => (
        <PostCard key={post.route} post={post} />
      ))}
    </div>
  );
}
