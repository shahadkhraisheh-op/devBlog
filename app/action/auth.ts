"use server";

import { redirect } from "next/navigation";
import { createSession, deleteSession } from "@/app/lib/session";
import { getErrorMessage } from "@/app/lib/server-api";
import type { FormState, LoginResponse } from "@/app/lib/auth-types";
const API_URL = process.env.API_URL!;

export async function login(
  previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const email = String(formData.get("email") ?? "");

  const password = String(formData.get("password") ?? "");

  let response: Response;

  try {
    response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
      cache: "no-store",
    });
  } catch {
    return {
      error: "Cannot connect to the backend",
    };
  }
  if (!response.ok) {
    return {
      error: await getErrorMessage(response, "Login failed"),
    };
  }
  const data: LoginResponse = await response.json();
  await createSession(data.access_token, data.expires_in);
  if (data.user.role === "admin") {
    redirect("/admin");
  }
  redirect("/posts");
}
export async function signup(
  previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const name = String(formData.get("name") ?? "");

  const email = String(formData.get("email") ?? "");

  const password = String(formData.get("password") ?? "");

  const confirmPassword = String(formData.get("confirmPassword") ?? "");

  if (password !== confirmPassword) {
    return {
      error: "Passwords do not match",
    };
  }
  let response: Response;
  try {
    response = await fetch(`${API_URL}/auth/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        password,
      }),
      cache: "no-store",
    });
  } catch {
    return {
      error: "Cannot connect to the backend",
    };
  }
  if (!response.ok) {
    return {
      error: await getErrorMessage(response, "Registration failed"),
    };
  }
  return {
    message: "Registration successful. Please wait for admin approval.",
  };
}

export async function logout() {
  await deleteSession();

  redirect("/login");
}