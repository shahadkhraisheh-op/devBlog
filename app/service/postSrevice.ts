import type { Post } from "@/lib/mock-data";

export async function getPosts(): Promise<Post[]> {
  const response = await fetch("/api/posts");

  if (!response.ok) {
    throw new Error("Failed to fetch posts");
  }

  return response.json();
}

export async function getPostById(id: number): Promise<Post> {
  const response = await fetch(`/api/posts/${id}`);

  if (!response.ok) {
    throw new Error("Post not found");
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
