import type { Category } from "@/lib/mock-data";
import { request } from "./apiClinet";

export async function getCategories(signal?: AbortSignal): Promise<Category[]> {
  return request<Category[]>(
    "/api/categories",
    "Failed to fetch categories",
    signal,
  );
}
