
import type { Metadata } from "next";
import { getPostBySlug } from "@/services/blogService";
import { notFound } from "next/navigation";

type BlogPostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  try {
    const { slug } = await params;
    const post = await getPostBySlug(slug);

    const title = post.meta_tag?.title || post.title;
    const description =
      post.meta_tag?.description ||
      post.excerpt ||
      "مقاله‌ای از وبلاگ آداجیو";

    const image = post.meta_tag?.og_image || post.featured_image;

    const twitterCard =
      post.meta_tag?.twitter_card === "summary"
        ? "summary"
        : "summary_large_image";

    return {
      title,
      description,

      alternates: {
        canonical: post.meta_tag?.canonical_url || undefined,
      },

      robots: {
        index: post.meta_tag?.is_indexable ?? true,
        follow: true,
      },

      openGraph: {
        title: post.meta_tag?.og_title || title,
        description: post.meta_tag?.og_description || description,
        type: "article",
        locale: "fa_IR",
        siteName: "Adagio Blog",
        images: image ? [image] : [],
        publishedTime: post.published_at,
      },

      twitter: {
        card: twitterCard,
        title,
        description,
        images: image ? [image] : [],
      },
    };
  } catch {
    return {
      title: "مقاله پیدا نشد | آداجیو",
    };
  }
}

export default async function BlogDetailPage({
  params,
}: BlogPostPageProps) {
  const { slug } = await params;

  let post;

  try {
    post = await getPostBySlug(slug);
  } catch {
    notFound();
  }

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#F1EDE5] py-12 text-[#29251F]"
    >
      <article className="mx-auto max-w-5xl px-4 sm:px-6">

        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-sm text-[#8A7966]">
          <span>آداجیو</span>
          <span>/</span>
          <span>مجله</span>
          <span>/</span>
          <span className="line-clamp-1">{post.title}</span>
        </nav>

        {/* Article Header */}
        <header className="mb-10">

          <h1 className="mb-6 text-3xl font-bold leading-relaxed sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-[#817565]">

            {post.author?.full_name && (
              <span className="font-semibold text-[#514638]">
                {post.author.full_name}
              </span>
            )}

            <span>•</span>

            <time dateTime={post.published_at}>
              {new Date(post.published_at).toLocaleDateString("fa-IR")}
            </time>

            <span>•</span>

            <span>{post.view_count} بازدید</span>

          </div>
        </header>

        {/* Featured Image */}
        {post.featured_image && (
          <div className="mb-12 overflow-hidden rounded-2xl">
            <img
              src={post.featured_image}
              alt={post.title}
              className="h-[280px] w-full object-cover sm:h-[450px]"
            />
          </div>
        )}

        {/* Article Content */}
        <div className="rounded-2xl border border-[#DED5C8] bg-[#FAF8F3] p-5 shadow-sm sm:p-10">

          <div
            className="
              article-content
              text-base leading-9 text-[#39332B]
              [&_h2]:mb-5 [&_h2]:mt-10 [&_h2]:text-2xl
              [&_h2]:font-bold [&_h2]:text-[#29251F]
              [&_h3]:mb-4 [&_h3]:mt-8 [&_h3]:text-xl
              [&_h3]:font-bold
              [&_p]:mb-6
              [&_a]:text-[#92734F] [&_a]:underline
              [&_img]:my-8 [&_img]:h-auto [&_img]:max-w-full
              [&_img]:rounded-xl
              [&_ul]:mb-6 [&_ul]:list-disc
              [&_ul]:pr-6
              [&_ol]:mb-6 [&_ol]:list-decimal
              [&_ol]:pr-6
              [&_li]:mb-2
              [&_blockquote]:my-8
              [&_blockquote]:border-r-4
              [&_blockquote]:border-[#B69B79]
              [&_blockquote]:bg-[#F1EDE5]
              [&_blockquote]:p-5
              [&_strong]:font-bold
            "
            dangerouslySetInnerHTML={{
              __html: post.content_html,
            }}
          />

        </div>

        {/* Footer */}
        <footer className="mt-10 rounded-2xl bg-[#29251F] p-8 text-center text-[#F1EDE5]">
          <p className="text-xl font-bold">ADAGIO.</p>
          <p className="mt-3 text-sm text-[#C7BBA9]">
            A journal of music, fashion and culture.
          </p>
        </footer>

      </article>
    </main>
  );
}
