import "server-only";
import { getSession } from "./session";
import { redirect } from "next/navigation";
import type { User, Role } from "./auth-types";

const API_URL = process.env.API_URL;

export async function serverFetch(path: string, options: RequestInit = {}) {
  if (!API_URL) {
    throw new Error("API_URL is not configured");
  }

  const token = await getSession();
  const headers = new Headers(options.headers);

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  if (typeof options.body === "string" && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const req = fetch(`${API_URL}${path}`, {
    cache: "no-store",
    ...options,
    headers,
  });

  return req;
}

export async function getCurrentUser(): Promise<User | null> {
  const token = await getSession();
  if (!token) return null;

  const response = await serverFetch("/auth/me");

  if (response.status === 401 || response.status === 403) return null;
  if (!response.ok) throw new Error("Failed to verify session");

  return response.json();
}

export async function requireUser(role?: Role): Promise<User> {
  const user = await getCurrentUser();

  if (!user) redirect("/login");
  if (role && user.role !== role) redirect("/posts");

  return user;
}

export async function getErrorMessage(
  response: Response,
  fallback: string,
): Promise<string> {
  const data = await response.json().catch(() => null);
  return typeof data?.detail === "string" ? data.detail : fallback;
}
