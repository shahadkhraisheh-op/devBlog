import "server-only";

import { requireUser, serverFetch } from "@/app/lib/server-api";

export interface AuthorOption {
  id: number;
  name: string;
}

export interface EditablePost {
  id: number;
  title: string;
  body: string;
  authorId: number;
  category: string;
  coverImage: string | null;
}

export interface PostPage {
  items: EditablePost[];
  total: number;
  page: number;
  page_size: number;
}

export async function getPostOptions() {
  await requireUser("admin");

  const [authorsResponse, categoriesResponse] = await Promise.all([
    serverFetch("/authors"),
    serverFetch("/categories"),
  ]);

  if (!authorsResponse.ok || !categoriesResponse.ok) {
    throw new Error("Failed to load authors or categories");
  }

  const authors: AuthorOption[] = await authorsResponse.json();

  const categories: string[] = await categoriesResponse.json();

  return {
    authors,
    categories,
  };
}
