"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  requireUser,
  serverFetch,
  getErrorMessage,
} from "@/app/lib/server-api";

import type { FormState } from "@/app/lib/auth-types";

export async function manageUser(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireUser("admin");

  const userId = Number(formData.get("userId"));
  const operation = formData.get("operation");
  const role = formData.get("role");

  if (!Number.isSafeInteger(userId) || userId <= 0 || userId > 2147483647) {
    return { error: "Invalid user ID" };
  }

  let response: Response;

  try {
    switch (operation) {
      case "approve":
        if (role !== "admin" && role !== "user") {
          return { error: "Invalid role" };
        }

        response = await serverFetch(`/admin/users/${userId}/approve`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ role }),
        });

        break;

      case "reject":
        response = await serverFetch(`/admin/users/${userId}/reject`, {
          method: "PATCH",
        });

        break;

      case "delete":
        response = await serverFetch(`/admin/users/${userId}`, {
          method: "DELETE",
        });

        break;

      default:
        return { error: "Invalid operation" };
    }
  } catch {
    return {
      error: "Cannot connect to the backend",
    };
  }

  if (!response.ok) {
    return {
      error: await getErrorMessage(response, "Operation failed"),
    };
  }

  revalidatePath("/admin/users");

  return {
    message: "Operation completed successfully",
  };
}
export async function savePost(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireUser("admin");

  const rawPostId = formData.get("postId");

  const postId = rawPostId ? Number(rawPostId) : null;

  const authorId = Number(formData.get("authorId"));

  const title = String(formData.get("title") ?? "").trim();

  const body = String(formData.get("body") ?? "").trim();

  const category = String(formData.get("category") ?? "");

  const coverImage = String(formData.get("coverImage") ?? "").trim();

  if (!title || !body || !category) {
    return {
      error: "Please fill in all required fields",
    };
  }

  if (title.length > 120) {
    return {
      error: "Title cannot exceed 120 characters",
    };
  }

  if (
    !Number.isSafeInteger(authorId) ||
    authorId <= 0 ||
    authorId > 2147483647
  ) {
    return { error: "Invalid author" };
  }

  if (
    postId !== null &&
    (!Number.isSafeInteger(postId) || postId <= 0 || postId > 2147483647)
  ) {
    return { error: "Invalid post ID" };
  }

  const payload = {
    title,
    body,
    authorId,
    category,
    coverImage: coverImage || null,
  };

  let response: Response;

  try {
    response = await serverFetch(
      postId !== null ? `/posts/${postId}` : "/posts",
      {
        method: postId !== null ? "PUT" : "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(payload),
      },
    );
  } catch {
    return {
      error: "Cannot connect to the backend",
    };
  }

  if (!response.ok) {
    return {
      error: await getErrorMessage(response, "Failed to save post"),
    };
  }

  revalidatePath("/posts");
  revalidatePath("/admin/posts");
  revalidatePath("/authors");
  revalidatePath("/about");

  if (postId !== null) {
    revalidatePath(`/posts/${postId}`);
  }

  redirect("/admin/posts");
}
export async function deletePost(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireUser("admin");

  const postId = Number(formData.get("postId"));

  if (!Number.isSafeInteger(postId) || postId <= 0 || postId > 2147483647) {
    return { error: "Invalid post ID" };
  }

  let response: Response;

  try {
    response = await serverFetch(`/posts/${postId}`, {
      method: "DELETE",
    });
  } catch {
    return {
      error: "Cannot connect to the backend",
    };
  }

  if (!response.ok) {
    return {
      error: await getErrorMessage(response, "Failed to delete post"),
    };
  }

  revalidatePath("/posts");
  revalidatePath(`/posts/${postId}`);
  revalidatePath("/admin/posts");
  revalidatePath("/authors");
  revalidatePath("/about");

  return {
    message: "Post deleted successfully",
  };
}