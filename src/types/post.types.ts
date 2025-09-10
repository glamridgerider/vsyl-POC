export type ContentType = 'blog' | 'instagram' | 'facebook';

export type PostStatus = 'draft' | 'published';

export const BLOG_CATEGORIES = [
  "salvaje y libre",
  "reflexiónes sobre la vida",
  "recupera tu identidad",
  "modificando paradigmas",
  "de la fantasia a la realidad",
  "aprende a relacionarte",
  "contarnos verdad"
] as const;

export type BlogCategory = typeof BLOG_CATEGORIES[number];

export interface BasePost {
  id: string;
  title: string;
  subtitle: string;
  status: PostStatus;
  publishDate: string;
  contentType: ContentType;
  lastModified: string;
  imageUrl: string;
}

export interface BlogPost extends BasePost {
  contentType: 'blog';
  body: string;
  category: BlogCategory;
}

export interface InstagramPost extends BasePost {
  contentType: 'instagram';
  body: string; // Called caption in UI, but keeping consistent with other types
}

export interface FacebookPost extends BasePost {
  contentType: 'facebook';
  body: string;
}

export type Post = BlogPost | InstagramPost | FacebookPost;
