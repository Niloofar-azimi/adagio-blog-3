
import Link from "next/link";
import type { BlogPost } from "@/types/blog.b.ts";

type PostCardProps = {
  post: BlogPost;
};

export default function PostCard({ post }: PostCardProps) {
  return (
    <Link href={`/blog/${post.slug}`} className="block">
      <article className="overflow-hidden rounded-2xl border border-[#DED4C5] bg-[#F3EDE2] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

        <img
          src={post.featured_image}
          alt={post.title}
          className="h-56 w-full object-cover sm:h-64"
        />

        <div className="p-5 sm:p-6">
          <h3 className="mb-3 text-lg font-bold leading-8 text-[#38291F]">
            {post.title}
          </h3>

          <p className="line-clamp-3 text-sm leading-7 text-[#79695B]">
            {post.excerpt}
          </p>
        </div>

      </article>
    </Link>
  );
}
