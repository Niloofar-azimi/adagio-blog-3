export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  featured: boolean;
  featured_image: string;
  category: string | null;
  published_at: string;
  view_count: number;
}

export interface BlogPostsResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: BlogPost[];
}