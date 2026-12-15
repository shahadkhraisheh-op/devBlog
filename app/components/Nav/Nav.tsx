"use client";
import styles from "./Nav.module.css";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Nav() {
  const path = usePathname();
  const createActive = path === "/posts/create";
  const postsActive =
    !createActive &&
    (path === "/" || path === "/posts" || path.startsWith("/posts/"));
  const aboutActive = path === "/about";
  const authorsActive= path =="/authors";

  return (
    <header className={styles.header}>
      <Link href="/posts" className={styles.logo}>
        dev<span>blog</span>
      </Link>
      <nav aria-label="Main navigation" className={styles.navLinks}>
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
          href="/posts/create"
          className={createActive ? styles.active : ""}
        >
          Create Post
        </Link>
        <Link href="/authors" 
        className={authorsActive ? styles.active : ""}>
          Authors
        </Link>
      </nav>
    </header>
  );
}
