"use client";

import { useActionState } from "react";
import { deletePost } from "@/app/action/admin";
import type { FormState } from "@/app/lib/auth-types";

interface DeletePostButtonProps {
  id: number;
  title: string;
}

const initialState: FormState = {};

export default function DeletePostButton({ id, title }: DeletePostButtonProps) {
  const [state, action, pending] = useActionState(deletePost, initialState);

  return (
    <form
      action={action}
      onSubmit={(event) => {
        const confirmed = window.confirm(
          `Are you sure you want to delete "${title}"?`,
        );

        if (!confirmed) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="postId" value={id} />

      <button type="submit" disabled={pending}>
        {pending ? "Deleting..." : "Delete"}
      </button>

      {state.error && <p role="alert">{state.error}</p>}

      {state.message && <p role="status">{state.message}</p>}
    </form>
  );
}
