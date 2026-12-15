import type { Author } from "@/app/lib/types";
import { apiUrl, ApiError, isRecord, request } from "./apiClinet";

export function isAuthor(value: unknown): value is Author {
  return (
    isRecord(value) &&
    typeof value.id === "number" &&
    Number.isSafeInteger(value.id) &&
    typeof value.name === "string" &&
    typeof value.role === "string"
  );
}

export async function getAuthors(signal?: AbortSignal): Promise<Author[]> {
  const data = await request(apiUrl("/authors"), "Failed to fetch authors", {
    signal,
  });

  if (!Array.isArray(data) || !data.every(isAuthor)) {
    throw new ApiError("Invalid authors response from API.", 502);
  }

  return data;
}

export async function getAuthorById(
  id: number,
  signal?: AbortSignal,
): Promise<Author> {
  const data = await request(
    apiUrl(`/authors/${id}`),
    "Failed to fetch author",
    { signal },
  );

  if (!isAuthor(data)) {
    throw new ApiError("Invalid author response from API.", 502);
  }

  return data;
}
