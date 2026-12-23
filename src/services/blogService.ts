import type { BlogPostsResponse } from "@/types/blog.b.ts";

const API_URL = process.env.API_URL;

if (!API_URL) {
  throw new Error("API_URL is not defined");
}

export async function getPosts(): Promise<BlogPostsResponse> {
  const response = await fetch(`${API_URL}/blog/posts/`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch blog posts");
  }

  return response.json();
}
export async function getFeaturedPosts(): Promise<BlogPostsResponse> {
  const response = await fetch(`${API_URL}/blog/posts/?featured=true`, {
    cache: "no-store",
  });

 if (!response.ok) {
  throw new Error(
    `Failed to fetch featured posts: ${response.status} ${response.statusText}`
  );
}

  return response.json();
}
export async function getCategoryPosts(): Promise<BlogPostsResponse> {
  const response = await fetch(
    `${API_URL}/blog/posts/?category=cigarettes-after-sex`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch category posts");
  }

  return response.json();
}
export async function getMonthlyBestPosts(): Promise<BlogPostsResponse> {
  const response = await fetch(
    `${API_URL}/blog/posts/?ordering=-view_count&period=month`,
    {
      next: {
        revalidate: 3600,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch monthly best posts");
  }

  return response.json();
}