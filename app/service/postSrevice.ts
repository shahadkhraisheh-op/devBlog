import type {
  Category,
  Post,
  PostsData,
  PostData,
} from "@/app/lib/types";

import { getAuthors, getAuthorById } from "./authorService";
import { getCategories } from "./categories";
import { apiUrl, ApiError, isRecord, request } from "./apiClinet";

import type { PostCreate, PostPage, PostQuery } from "../types/post";

function isCategory(value: unknown): value is Category {
  return typeof value === "string" && value.trim().length > 0;
}

function isPost(value: unknown): value is Post {
  return (
    isRecord(value) &&
    typeof value.id === "number" &&
    Number.isSafeInteger(value.id) &&
    typeof value.title === "string" &&
    typeof value.body === "string" &&
    isCategory(value.category) &&
    (typeof value.coverImage === "string" || value.coverImage === null) &&
    typeof value.authorId === "number" &&
    Number.isSafeInteger(value.authorId) &&
    typeof value.createdAt === "string" &&
    !Number.isNaN(Date.parse(value.createdAt))
  );
}

function isPostPage(value: unknown): value is PostPage {
  return (
    isRecord(value) &&
    Array.isArray(value.items) &&
    value.items.every(isPost) &&
    typeof value.total === "number" &&
    Number.isSafeInteger(value.total) &&
    value.total >= 0 &&
    typeof value.page === "number" &&
    Number.isSafeInteger(value.page) &&
    value.page >= 1 &&
    typeof value.page_size === "number" &&
    Number.isSafeInteger(value.page_size) &&
    value.page_size >= 1
  );
}

function requirePost(data: unknown, message: string): Post {
  if (!isPost(data)) {
    throw new ApiError(message, 502);
  }

  return data;
}

// GET all posts with filtering and pagination
export async function getPosts(
  query: PostQuery = {},
  signal?: AbortSignal,
): Promise<PostPage> {
  const params = new URLSearchParams();

  const page =
    typeof query.page === "number" &&
    Number.isSafeInteger(query.page) &&
    query.page > 0
      ? query.page
      : 1;
  const pageSize =
    typeof query.pageSize === "number" &&
    Number.isSafeInteger(query.pageSize) &&
    query.pageSize > 0
      ? query.pageSize
      : 6;

  params.set("page", String(page));
  params.set("page_size", String(pageSize));

  if (query.category) {
    params.set("category", query.category);
  }

  if (query.search) {
    params.set("search", query.search);
  }

  if (query.author) {
    params.set("author", query.author);
  }

  const data = await request(
    apiUrl(`/posts?${params.toString()}`),
    "Failed to fetch posts",
    {
      signal,
    },
  );

  if (!isPostPage(data)) {
    throw new ApiError("Invalid posts response from API.", 502);
  }

  return data;
}

// GET post by ID
export async function getPostById(
  id: number,
  signal?: AbortSignal,
): Promise<Post> {
  const data = await request(
    apiUrl(`/posts/${id}`),
    "Failed to fetch post",
    { signal },
  );

  return requirePost(data, "Invalid post response from API.");
}

// GET posts by category
export async function getPostsByCategory(
  category: string,
  page: number = 1,
  signal?: AbortSignal,
): Promise<PostPage> {
  return getPosts(
    {
      category,
      page,
    },
    signal,
  );
}

// GET posts, authors and categories together
export async function getPostsData(
  query: PostQuery = {},
  signal?: AbortSignal,
): Promise<PostsData> {
  const [postsData, authors, categories] = await Promise.all([
    getPosts(query, signal),
    getAuthors(signal),
    getCategories(signal),
  ]);

  return {
    posts: postsData.items,
    authors: authors,
    categories: categories,
    total: postsData.total,
    page: postsData.page,
    pageSize: postsData.page_size,
  };
}

// GET one post with its author
export async function getPostData(
  id: string,
  signal?: AbortSignal,
): Promise<PostData> {
  const postId = Number(id);

  if (!/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(postId)) {
    throw new ApiError("Post not found", 404);
  }

  const post = await getPostById(postId, signal);

  let author: PostData["author"];

  try {
    author = await getAuthorById(post.authorId, signal);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      throw new ApiError("The author for this post was not found.", 502);
    }

    throw error;
  }

  return { post, author };
}

// POST create post
export async function createPost(post: PostCreate): Promise<Post> {
  const data = await request(apiUrl("/posts"), "Failed to create post", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(post),
  });

  return requirePost(data, "Invalid post response from API.");
}

// PUT update post
export async function updatePost(id: number, post: PostCreate): Promise<Post> {
  const data = await request(
    apiUrl(`/posts/${id}`),
    "Failed to update post",
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(post),
    },
  );

  return requirePost(data, "Invalid post response from API.");
}

export async function deletePost(id: number): Promise<void> {
  const data = await request(
    apiUrl(`/posts/${id}`),
    "Failed to delete post",
    { method: "DELETE" },
  );

  if (!isRecord(data) || typeof data.message !== "string") {
    throw new ApiError("Invalid delete response from API.", 502);
  }
}
