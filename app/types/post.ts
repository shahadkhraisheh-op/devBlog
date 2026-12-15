import type { Post, Category } from "@/app/lib/types";

export interface PostCreate {
  title: string;
  body: string;
  category: Category;
  authorId: number;
  coverImage?: string;
}

export interface PostPage {
  items: Post[];
  total: number;
  page: number;
  page_size: number;
}

export interface PostQuery {
  search?: string;
  category?: string;
  author?: string;
  page?: number;
  pageSize?: number;
}
