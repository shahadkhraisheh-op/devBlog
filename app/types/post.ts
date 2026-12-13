import type { Post, Category } from "@/app/lib/mock-data";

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
  page?: number;
  pageSize?: number;
  search?: string;
  category?: string;
  author?: string;
}
