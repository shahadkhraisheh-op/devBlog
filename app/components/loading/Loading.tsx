import styles from "./Loading.module.css";

interface LoadingProps {
  message?: string;
}

export default function Loading({ message = "Loading..." }: LoadingProps) {
  return (
    <div className={styles.container} role="status">
      <div className={styles.spinner} aria-hidden="true" />

      <p>{message}</p>
    </div>
  );
}
