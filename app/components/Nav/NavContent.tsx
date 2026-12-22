"use client";

import styles from "./Nav.module.css";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { User } from "@/app/lib/auth-types";
import { logout } from "@/app/action/auth";

interface NavProps {
  user: User | null;
}

export default function NavContent({ user }: NavProps) {
  const path = usePathname();
  const isAdmin = user?.role === "admin";
  const isAuthor=user?.role==="author";
  const createActive = path === "/posts/create";

  const postsActive =
    !createActive && (path === "/posts" || path.startsWith("/posts/"));

  const aboutActive = path === "/about";
  const authorsActive = path === "/authors";
  const adminActive = path === "/admin";
  const usersActive = path === "/admin/users";
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.logo}>
        dev<span>blog</span>
      </Link>

      <nav aria-label="Main navigation" className={styles.navLinks}>
        {!user ? (
          <>
            <Link
              href="/login"
              className={path === "/login" ? styles.active : ""}
            >
              Login
            </Link>

            <Link
              href="/signup"
              className={path === "/signup" ? styles.active : ""}
            >
              Sign Up
            </Link>
          </>
        ) : (
          <>
            <Link
              href="/posts"
              className={postsActive ? styles.active : ""}
              aria-current={postsActive ? "page" : undefined}
            >
              Posts
            </Link>

            <Link
              href="/about"
              className={aboutActive ? styles.active : ""}
              aria-current={aboutActive ? "page" : undefined}
            >
              About
            </Link>
            <Link
              href="/authors"
              className={authorsActive ? styles.active : ""}
            >
              Authors
            </Link>

            {(isAdmin || isAuthor) && (
              <>
                <Link
                  href="/posts/create"
                  className={createActive ? styles.active : ""}
                >
                  Create Post
                </Link>

                <Link
                  href="/admin/posts"
                  className={
                    path.startsWith("/admin/posts") ? styles.active : ""
                  }
                >
                  Manage Posts
                </Link>
              </>
            )}


            {isAdmin && (
              <>
                <Link
                  href="/admin"
                  className={adminActive ? styles.active : ""}
                >
                  Dashboard
                </Link>

                <Link
                  href="/admin/users"
                  className={usersActive ? styles.active : ""}
                >
                  Users
                </Link>
              </>
            )}

            <span className={styles.userName}>{user.name}</span>

            <form action={logout}>
              <button type="submit" className={styles.logout}>
                Logout
              </button>
            </form>
          </>
        )}
      </nav>
    </header>
  );
}
