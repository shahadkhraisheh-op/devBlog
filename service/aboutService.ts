import type { AboutData } from "@/lib/types";
import { request } from "./apiClinet";
import { getAuthors } from "./authorService";

export async function getAbout(signal?: AbortSignal): Promise<AboutData> {
  const [about, authors] = await Promise.all([
    request<Omit<AboutData, "authors">>(
      "/api/about",
      "Failed to fetch about information",
      signal,
    ),
    getAuthors(signal),
  ]);
  return { ...about, authors };
}
