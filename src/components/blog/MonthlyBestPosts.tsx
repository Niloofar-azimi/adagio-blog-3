import { getMonthlyBestPosts } from "@/services/blogService";

export default async function MonthlyBestPosts() {
  const data = await getMonthlyBestPosts();

  return (
    <section>
      <h2>Monthly Best Posts</h2>

      {data.results.map((post) => (
        <p key={post.id}>{post.title}</p>
      ))}
    </section>
  );
}