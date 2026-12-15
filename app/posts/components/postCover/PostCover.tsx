import Image from "next/image";
import type { Post } from "@/app/lib/types";
import { getCoverImageUrl } from "@/app/lib/post-cover";
import styles from "./PostCover.module.css";

interface PostCoverProps {
  post: Post;
  detail?: boolean;
}

export default function PostCover({ post, detail = false }: PostCoverProps) {
  const imageUrl = getCoverImageUrl(post.coverImage);

  return (
    <div className={`${styles.postCover} ${detail ? styles.detailCover : ""}`}>
      {imageUrl && (
        <Image
          src={imageUrl}
          alt={post.title}
          fill
          sizes={
            detail
              ? "(max-width: 760px) 100vw, 760px"
              : "(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
          }
          className={styles.image}
        />
      )}
    </div>
  );
}
