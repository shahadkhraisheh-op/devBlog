
export class ApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export const API_URL =
  typeof window === "undefined"
    ? process.env.API_INTERNAL_URL || "http://127.0.0.1:8000"
    : process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export function apiUrl(path: string): string {
  const baseUrl = API_URL.replace(/\/+$/, "");
  return `${baseUrl}/${path.replace(/^\/+/, "")}`;
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getErrorDetail(payload: unknown): string | null {
  if (!isRecord(payload) || !("detail" in payload)) {
    return null;
  }

  const detail = payload.detail;

  if (typeof detail === "string") {
    return detail;
  }

  if (Array.isArray(detail)) {
    const messages = detail.flatMap((item) =>
      isRecord(item) && typeof item.msg === "string" ? [item.msg] : [],
    );

    return messages.length > 0 ? messages.join(", ") : null;
  }

  return null;
}

export async function request(
  url: string,
  message: string,
  init: RequestInit = {},
): Promise<unknown> {
  const controller = new AbortController();
  let timedOut = false;

  const abortRequest = () => controller.abort();
  if (init.signal?.aborted) {
    controller.abort();
  } else {
    init.signal?.addEventListener("abort", abortRequest, { once: true });
  }

  const timeoutId = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, 15_000);

  try {
    let response: Response;

    try {
      response = await fetch(url, { ...init, signal: controller.signal });
    } catch (error) {
      if (timedOut) {
        throw new ApiError("The request timed out. Please try again.", 408);
      }
      if (init.signal?.aborted) {
        throw error;
      }

      throw new ApiError(
        error instanceof Error ? `${message}: ${error.message}` : message,
        0,
      );
    }

    if (!response.ok) {
      let payload: unknown = null;

      try {
        payload = await response.json();
      } catch (error) {
        if (timedOut) {
          throw new ApiError("The request timed out. Please try again.", 408);
        }
        if (init.signal?.aborted) {
          throw error;
        }
      }

      throw new ApiError(getErrorDetail(payload) ?? message, response.status);
    }

    if (response.status === 204) {
      return undefined;
    }

    try {
      const payload: unknown = await response.json();
      return payload;
    } catch (error) {
      if (timedOut) {
        throw new ApiError("The request timed out. Please try again.", 408);
      }
      if (init.signal?.aborted) {
        throw error;
      }

      throw new ApiError(
        "The server returned an invalid response.",
        response.status,
      );
    }
  } finally {
    clearTimeout(timeoutId);
    init.signal?.removeEventListener("abort", abortRequest);
  }
}
