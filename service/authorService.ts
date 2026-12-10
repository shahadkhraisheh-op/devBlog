import type { Author } from "@/lib/mock-data";
import { request } from "./apiClinet";

export async function getAuthors(signal?: AbortSignal): Promise<Author[]> {
  return request<Author[]>("/api/authors", "Failed to fetch authors", signal);
}
