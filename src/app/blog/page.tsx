
import { Suspense } from "react";

import FeaturedPosts from "@/components/blog/FeaturedPosts";
import CategoryPosts from "@/components/blog/CategoryPosts";
import MonthlyBestPosts from "@/components/blog/MonthlyBestPosts";
import BlogSectionSkeleton from "@/components/blog/BlogSectionSkeleton";


export default function BlogPage() {
  return (
    <main>
      <h1>Adagio Blog</h1>

      <div id="featured-posts" className="scroll-mt-24">
        <Suspense fallback={<BlogSectionSkeleton title="Featured Posts" />}>
          <FeaturedPosts />
        </Suspense>
      </div>

      <div id="cigarettes-after-sex" className="scroll-mt-24">
        <Suspense fallback={<BlogSectionSkeleton title="Cigarettes After Sex" />}>
          <CategoryPosts />
        </Suspense>
      </div>

      <div id="monthly-best-posts" className="scroll-mt-24">
        <Suspense fallback={<BlogSectionSkeleton title="Monthly Best Posts" />}>
          <MonthlyBestPosts />
        </Suspense>
      </div>
    </main>
  );
}
