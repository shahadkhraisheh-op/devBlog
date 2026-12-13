import type { Author, Category, Post } from "./mock-data";
export type { Author, Category, Post };

export interface PostsData {
  posts: Post[];
  authors: Author[];
  categories: Category[];
  total: number;
  page: number;
  pageSize: number;
}
export interface PostData {
  post: Post;
  author: Author;
}
export interface AboutData {
  authors: Author[];
  description: string;
  stats: { value: number; label: string }[];
  reviewNote: string;
}
