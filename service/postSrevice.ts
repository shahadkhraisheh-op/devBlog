import type { Post } from "@/lib/mock-data";
import type { PostsData, PostData } from "@/lib/types";
import { getAuthors } from "./authorService";
import { getCategories } from "./categories";
import { ApiError } from "./apiClinet";

export async function getPosts(signal?: AbortSignal): Promise<Post[]> {
  const response = await fetch("/api/posts", { signal });

  if (!response.ok) {
    throw new ApiError("Failed to fetch posts", response.status);
  }

  return response.json();
}

export async function getPostById(
  id: number,
  signal?: AbortSignal,
): Promise<Post> {
  const response = await fetch(`/api/posts/${id}`, {
    signal,
  });

  if (!response.ok) {
    throw new ApiError(
      response.status === 404 ? "Post not found" : "Failed to fetch post",
      response.status,
    );
  }

  return response.json();
}

export async function getPostsByCategory(category: string): Promise<Post[]> {
  const response = await fetch(
    `/api/posts?category=${encodeURIComponent(category)}`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch posts");
  }

  return response.json();
}

export async function getPostsData(signal?: AbortSignal): Promise<PostsData> {
  const [posts, authors, categories] = await Promise.all([
    getPosts(signal),
    getAuthors(),
    getCategories(),
  ]);

  return {
    posts,
    authors,
    categories,
  };
}

export async function getPostData(
  id: string,
  signal?: AbortSignal,
): Promise<PostData> {
  const post = await getPostById(Number(id), signal);
  const authors = await getAuthors();

  const author = authors.find((author) => author.id === post.authorId);

  if (!author) {
    throw new Error("Author not found");
  }

  return {
    post,
    author,
  };
}
