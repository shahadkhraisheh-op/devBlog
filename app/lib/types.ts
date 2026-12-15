export interface Author {
  id: number;
  name: string;
  role: string;
  postCount:number 
}

export type Category = string;

export interface Post {
  id: number;
  title: string;
  body: string;
  category: Category;
  coverImage: string | null;
  authorId: number;
  createdAt: string;
}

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

export interface AboutStat {
  value: number;
  label: string;
}

export interface AboutData {
  description: string;
  authors: Author[];
  stats: AboutStat[];
  reviewNote: string;
}