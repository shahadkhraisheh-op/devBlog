import type { AboutData } from "@/app/lib/types";
import { ApiError } from "./apiClinet";

const ApiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export async function getAbout(signal?: AbortSignal): Promise<AboutData> {
  const response = await fetch(`${ApiUrl}/about`, {
    signal,
  });

  if (!response.ok) {
    throw new ApiError("Failed to fetch about information", response.status);
  }

  return response.json();
}
