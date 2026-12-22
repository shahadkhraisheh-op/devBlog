"use client";

import { useActionState } from "react";
import { manageUser } from "@/app/action/admin";
import type { User, FormState } from "@/app/lib/auth-types";

interface UserControlsProps {
  user: User;
  currentAdminId: number;
}

const initialState: FormState = {};

export default function UserControls({
  user,
  currentAdminId,
}: UserControlsProps) {
  const [state, action, pending] = useActionState(manageUser, initialState);

  return (
    <div>
      {user.status === "pending" && (
        <>
          <form action={action}>
            <input type="hidden" name="userId" value={user.id} />

            <input type="hidden" name="operation" value="approve" />

            <select name="role" defaultValue="user" aria-label="Select role">
              <option value="user">User</option>
              <option value="admin">Admin</option>
              <option value="author">Author</option>
            </select>

            <button type="submit" disabled={pending}>
              Approve
            </button>
          </form>

          <form action={action}>
            <input type="hidden" name="userId" value={user.id} />

            <input type="hidden" name="operation" value="reject" />

            <button type="submit" disabled={pending}>
              Reject
            </button>
          </form>
        </>
      )}

      {user.role !== "admin" && user.id !== currentAdminId && (
        <form
          action={action}
          onSubmit={(event) => {
            if (!window.confirm(`Delete ${user.name}?`)) {
              event.preventDefault();
            }
          }}
        >
          <input type="hidden" name="userId" value={user.id} />

          <input type="hidden" name="operation" value="delete" />

          <button type="submit" disabled={pending}>
            Delete
          </button>
        </form>
      )}

      {user.role === "admin" && <span>Protected account</span>}

      {pending && <p>Processing...</p>}

      {state.error && <p role="alert">{state.error}</p>}

      {state.message && <p role="status">{state.message}</p>}
    </div>
  );
}
