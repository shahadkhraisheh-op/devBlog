import type { Category } from "@/app/lib/types";
import { apiUrl, ApiError, request } from "./apiClinet";

function isCategory(value: unknown): value is Category {
  return typeof value === "string" && value.trim().length > 0;
}

export async function getCategories(signal?: AbortSignal): Promise<Category[]> {
  const data = await request(
    apiUrl("/categories"),
    "Failed to fetch categories",
    { signal },
  );

  if (!Array.isArray(data) || !data.every(isCategory)) {
    throw new ApiError("Invalid categories response from API.", 502);
  }

  return data;
}
