import type { Author } from "@/app/lib/types";
import styles from "./Avatar.module.css";

interface AvatarProps {
  author: Author;
  large?: boolean;
  className?: string;
}

export default function Avatar({
  author,
  large = false,
  className = "",
}: AvatarProps) {
  const initials = author.name
    .split(" ")
    .map((word) => word[0])
    .join("");

  return (
    <span
      aria-hidden="true"
      className={`
        ${styles.avatar}
        ${styles[`author${author.id}`]}
        ${large ? styles.avatarLarge : ""}
        ${className}
      `}
    >
      {initials}
    </span>
  );
}
