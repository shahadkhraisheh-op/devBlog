import type { Category } from "@/app/lib/mock-data";
import { ApiError, request } from "./apiClinet";

const ApiUrl = process.env.NEXT_PUBLIC_API_URL;

export async function getCategories(signal?: AbortSignal): Promise<Category[]> {
  const response = await fetch(`${ApiUrl}/categories`, {
    signal,
  });

  if (!response.ok) {
    throw new ApiError("Failed to fetch categories", response.status);
  }

  return response.json();
}
