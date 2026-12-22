
import type { BlogPostsResponse } from "@/types/blog";

export default async function BlogPage() {
  const response = await fetch(
    "https://api.adagiostyle.ir/api/blog/posts/",
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch blog posts");
  }

  const data: BlogPostsResponse = await response.json();

  console.log("Blog Posts:", data);

  return (
    <main>
      <h1>Adagio Blog</h1>

      {data.results.map((post) => (
        <p key={post.id}>{post.title}</p>
      ))}
    </main>
  );
}
