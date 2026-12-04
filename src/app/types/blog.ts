export type Blog = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content?: string;
  coverImage: string;
  date: string;
  category: string;
  readTime: string;
  keywords?: string[];
  tags?: string[];
  author: string;
  authorImage: string;
};