import { isAuthor } from "./authorService";
import { apiUrl, ApiError, isRecord, request } from "./apiClinet";
import type { AboutData, AboutStat } from "@/app/lib/types";

function isAboutStat(value: unknown): value is AboutStat {
  return (
    isRecord(value) &&
    typeof value.value === "number" &&
    Number.isSafeInteger(value.value) &&
    typeof value.label === "string"
  );
}

function isAboutData(value: unknown): value is AboutData {
  return (
    isRecord(value) &&
    typeof value.description === "string" &&
    Array.isArray(value.authors) &&
    value.authors.every(isAuthor) &&
    Array.isArray(value.stats) &&
    value.stats.every(isAboutStat) &&
    typeof value.reviewNote === "string"
  );
}

export async function getAbout(signal?: AbortSignal): Promise<AboutData> {
  const data = await request(
    apiUrl("/about"),
    "Failed to fetch about information",
    { signal },
  );

  if (!isAboutData(data)) {
    throw new ApiError("Invalid about response from API.", 502);
  }

  return data;
}
