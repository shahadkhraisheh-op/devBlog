import type { Post } from "@/app/lib/mock-data";
import type { PostsData, PostData } from "@/app/lib/types";
import { getAuthors, getAuthorById } from "./authorService";
import { getCategories } from "./categories";
import { ApiError } from "./apiClinet";
import type { PostCreate, PostPage, PostQuery } from "../types/post";

const ApiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export async function getPosts(
  query: PostQuery = {},
  signal?: AbortSignal,
): Promise<PostPage> {
  const params = new URLSearchParams();

  params.set("page", String(query.page ?? 1));
  params.set("page_size", String(query.pageSize ?? 6));

  if (query.category) {
    params.set("category", query.category);
  }

  if (query.search) {
    params.set("search", query.search);
  }

  if (query.author) {
    params.set("author", query.author);
  }

  const response = await fetch(`${ApiUrl}/posts?${params.toString()}`, {
    signal,
  });

  if (!response.ok) {
    await handleApiError(response, "Failed to fetch posts");
  }

  return response.json();
}
export async function getPostById(
  id: number,
  signal?: AbortSignal,
): Promise<Post> {
  const response = await fetch(`${ApiUrl}/posts/${id}`, {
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
export async function getPostsByCategory(
  category: string,
  page: number = 1,
): Promise<PostPage> {
  return getPosts({
    category,
    page,
  });
}

export async function getPostsData(
  query: PostQuery,
  signal?: AbortSignal,
): Promise<PostsData> {
  const [result, authors, categories] = await Promise.all([
    getPosts(query, signal),
    getAuthors(signal),
    getCategories(signal),
  ]);

  return {
    posts: result.items,
    authors,
    categories,
    total: result.total,
    page: result.page,
    pageSize: result.page_size,
  };
}

export async function getPostData(
  id: string,
  signal?: AbortSignal,
): Promise<PostData> {
  const post = await getPostById(Number(id), signal);

  const author = await getAuthorById(post.authorId, signal);

  return { post, author };
}

export async function createPost(post: PostCreate): Promise<Post> {
  const response = await fetch(`${ApiUrl}/posts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(post),
  });

  if (!response.ok) {
    await handleApiError(response, "Failed to create post");
  }

  return response.json();
}

export async function updatePost(id: number, post: PostCreate): Promise<Post> {
  const response = await fetch(`${ApiUrl}/posts/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(post),
  });

  if (!response.ok) {
    await handleApiError(response, "Failed to update post");
  }

  return response.json();
}

// Handle API errors
async function handleApiError(
  response: Response,
  fallback: string,
): Promise<never> {
  const error = await response.json().catch(() => null);

  let message = fallback;

  if (typeof error?.detail === "string") {
    message = error.detail;
  } else if (Array.isArray(error?.detail)) {
    message = error.detail.map((item: { msg: string }) => item.msg).join(", ");
  }

  throw new ApiError(message, response.status);
}
