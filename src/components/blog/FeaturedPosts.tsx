import { getFeaturedPosts } from "@/services/blogService";

export default async function FeaturedPosts() {
  const data = await getFeaturedPosts();

  return (
    <section>
      <h2>Featured Posts</h2>

      {data.results.map((post) => (
        <p key={post.id}>{post.title}</p>
      ))}
    </section>
  );
}