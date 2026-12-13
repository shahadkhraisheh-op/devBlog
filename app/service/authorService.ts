import type { Author } from "@/app/lib/mock-data";
import { ApiError, request } from "./apiClinet";

const ApiUrl = process.env.NEXT_PUBLIC_API_URL;

export async function getAuthors(signal?: AbortSignal): Promise<Author[]> {
  const response = await fetch(`${ApiUrl}/authors`, {
    signal,
  });

  if (!response.ok) {
    throw new ApiError("Failed to fetch authors", response.status);
  }

  return response.json();
}
export async function getAuthorById(
  id: number,
  signal?: AbortSignal,
): Promise<Author> {
  const response = await fetch(`${ApiUrl}/authors/${id}`, { signal });

  if (!response.ok) {
    throw new ApiError("Failed to fetch author", response.status);
  }

  return response.json();
}