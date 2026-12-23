import { getCategoryPosts } from "@/services/blogService";

export default async function CategoryPosts() {
  const data = await getCategoryPosts();

  return (
    <section>
      <h2>Cigarettes After Sex</h2>

      {data.results.map((post) => (
        <p key={post.id}>{post.title}</p>
      ))}
    </section>
  );
}