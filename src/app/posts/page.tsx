import { PostCard } from "nextra-theme-blog";
import { getPosts } from "@/posts";

export const metadata = { title: "Posts" };

export default async function Posts() {
  const posts = await getPosts();
  return (
    <div data-pagefind-ignore="all">
      <h1>Posts</h1>
      <p>Here are my latest blog posts.</p>
      {posts.map((post) => (
        <PostCard key={post.route} post={post} />
      ))}
    </div>
  );
}
