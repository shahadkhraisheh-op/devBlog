import styles from "./Footer.module.css";
import Link from "next/link";
export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span>© 2026 devblog</span>
      <nav aria-label="Footer navigation">
        <Link href="/posts">Posts</Link>
        <Link href="/about">About</Link>
      </nav>
    </footer>
  );
}
