import type { Author, Category, Post } from "./mock-data";
export type { Author, Category, Post };

export interface PostsData {
  posts: Post[];
  authors: Author[];
  categories: Category[];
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
