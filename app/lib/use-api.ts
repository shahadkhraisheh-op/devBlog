"use client";

import { useCallback, useEffect, useState } from "react";

const REQUEST_TIMEOUT_MS = 15_000;

function getStatus(error: unknown): number | null {
  if (
    typeof error === "object" &&
    error !== null &&
    "status" in error &&
    typeof error.status === "number"
  ) {
    return error.status;
  }

  return null;
}

export function useApi<T>(fetcher: (signal: AbortSignal) => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<number | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  const retry = useCallback(() => {
    setRetryCount((current) => current + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;
    let timedOut = false;

    const aborted = new Promise<never>((_, reject) => {
      controller.signal.addEventListener(
        "abort",
        () => reject(new Error("Request cancelled")),
        { once: true },
      );
    });

    const timeoutId = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, REQUEST_TIMEOUT_MS);

    async function load() {
      setLoading(true);
      setError(null);
      setStatus(null);

      try {
        const result = await Promise.race([
          Promise.resolve().then(() => fetcher(controller.signal)),
          aborted,
        ]);

        if (!cancelled) {
          setData(result);
        }
      } catch (requestError) {
        if (!cancelled) {
          if (timedOut) {
            setError("The request timed out. Please try again.");
            setStatus(408);
          } else if (!controller.signal.aborted) {
            setError(
              requestError instanceof Error
                ? requestError.message
                : "Failed to load data",
            );
            setStatus(getStatus(requestError));
          }
        }
      } finally {
        clearTimeout(timeoutId);
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [fetcher, retryCount]);

  return { data, loading, error, status, retry };
}
