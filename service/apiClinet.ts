export class ApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export async function request<T>(
  url: string,
  message: string,
  signal?: AbortSignal,
): Promise<T> {
  const response = await fetch(url, { signal });

  if (!response.ok) {
    const errorMessage =
      response.status === 404 && message === "Failed to fetch post"
        ? "Post not found"
        : message;
    throw new ApiError(errorMessage, response.status);
  }

  return response.json();
}
