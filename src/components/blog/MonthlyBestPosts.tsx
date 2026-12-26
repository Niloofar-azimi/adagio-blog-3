import { getMonthlyBestPosts } from "@/services/blogService";
import PostCard from "./PostCard";

export default async function MonthlyBestPosts() {
  const data = await getMonthlyBestPosts();

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">

      <h2 className="mb-8 text-2xl font-bold text-[var(--color-primary)]">
        Monthly Best Posts
      </h2>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data.results.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

    </section>
  );
}