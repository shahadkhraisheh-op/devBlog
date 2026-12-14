import Link from "next/link";
import styles from "./NotFound.module.css";

interface NotFoundProps {
  title?: string;
  message?: string;
  href?: string;
  buttonText?: string;
}

export default function NotFound({
  title = "Page not found",
  message = "The page you are looking for does not exist.",
  href = "/posts",
  buttonText = "Back to posts",
}: NotFoundProps) {
  return (
    <section className={styles.container}>
      <span className={styles.code}>404</span>

      <h1>{title}</h1>

      <p>{message}</p>

      <Link href={href} className={styles.button}>
        {buttonText}
      </Link>
    </section>
  );
}
