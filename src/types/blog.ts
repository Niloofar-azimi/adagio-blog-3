
export interface BlogPost {
  id: number;
  title: string;
  slug: string;
}

export interface BlogPostsResponse {
  results: BlogPost[];
}
