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

export interface BlogAuthor {
  full_name: string;
  avatar: string;
}

export interface BlogMetaTag {
  title: string;
  description: string;
  canonical_url: string;
  is_indexable: boolean;
  og_title: string;
  og_description: string;
  og_image: string;
  twitter_card: string;
}

export interface BlogPostDetail extends BlogPost {
  content_html: string;
  author: BlogAuthor;
  allow_comments: boolean;
  updated_at: string;
  meta_tag?: BlogMetaTag;
}