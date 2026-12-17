"use client";
import { useActionState } from "react";
import Link from "next/link";
import { login, signup } from "@/app/action/auth";
import type { FormState } from "@/app/lib/auth-types";
import styles from "./AuthForm.module.css";
interface AuthFormProps {
  mode: "login" | "signup";
}

const initialState: FormState = {};
export default function AuthForm({ mode }: AuthFormProps) {
  const isSignup = mode === "signup";
  const [state, action, pending] = useActionState(
    isSignup ? signup : login,
    initialState,
  );
  return (
    <main className={styles.container}>
      <form action={action} className={styles.form}>
        <h1>{isSignup ? "Sign Up" : "Login"}</h1>
        {isSignup && (
          <label>
            Full Name
            <input
              name="name"
              type="text"
              autoComplete="name"
              minLength={2}
              maxLength={100}
              required
            />
          </label>
        )}
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>

        <label>
          Password
          <input
            name="password"
            type="password"
            minLength={isSignup ? 12 : 1}
            maxLength={128}
            autoComplete={isSignup ? "new-password" : "current-password"}
            required
          />
        </label>
        {isSignup && (
          <label>
            Confirm Password
            <input
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              minLength={12}
              maxLength={128}
              required
            />
          </label>
        )}
        {state.error && (
          <p className={styles.error} role="alert">
            {state.error}
          </p>
        )}
        {state.message && (
          <p className={styles.success} role="status">
            {state.message}
          </p>
        )}
        <button type="submit" disabled={pending}>
          {pending ? "Loading..." : isSignup ? "Sign Up" : "Login"}
        </button>
        <Link href={isSignup ? "/login" : "/signup"}>
          {isSignup
            ? "Already have an account? Login"
            : "Don't have an account? Sign up"}
        </Link>
      </form>
    </main>
  );
}
