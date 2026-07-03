export type PostStatus = "draft" | "published";

export type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  content: string;
  cover_url: string | null;
  status: PostStatus;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  view_count: number;
};

export type TravelEntry = {
  id: string;
  title: string;
  caption: string | null;
  location: string | null;
  embed_url: string;
  taken_at: string | null;
  sort_order: number;
  created_at: string;
};
