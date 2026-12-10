import Image from "next/image";
import type { Post } from "@/lib/mock-data";
import styles from "./PostCover.module.css";

interface PostCoverProps {
  post: Post;
  detail?: boolean;
}

export default function PostCover({ post, detail = false }: PostCoverProps) {
  return (
    <div className={`${styles.postCover} ${detail ? styles.detailCover : ""}`}>
      <Image
        src={post.coverImage}
        alt={post.title}
        fill
        sizes={
          detail
            ? "(max-width: 760px) 100vw, 760px"
            : "(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
        }
        className={styles.image}
      />
    </div>
  );
}
