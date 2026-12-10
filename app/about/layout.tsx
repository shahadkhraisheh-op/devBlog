import type { ReactNode } from "react";
import styles from "./layout.module.css";

export default function AboutLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <section className={styles.aboutBanner}>
        <h1>About devblog</h1>
        <p>Written by developers, for developers.</p>
      </section>
      {children}
    </>
  );
}
