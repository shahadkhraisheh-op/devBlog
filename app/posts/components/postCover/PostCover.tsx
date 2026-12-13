import Image from "next/image";
import type { Post } from "@/app/lib/mock-data";
import styles from "./PostCover.module.css";

interface PostCoverProps {
  post: Post;
  detail?: boolean;
}

export default function PostCover({ post, detail = false }: PostCoverProps) {
  const defaultImage = `https://picsum.photos/seed/devblog-${post.id}/800/450`;

  let imageUrl = defaultImage;

  if (post.coverImage) {
    try {
      const url = new URL(post.coverImage);

      if (
        url.protocol === "https:" &&
        url.hostname === "picsum.photos" &&
        url.port === ""
      ) {
        imageUrl = url.href;
      }
    } catch {
      imageUrl = defaultImage;
    }
  }

  return (
    <div className={`${styles.postCover} ${detail ? styles.detailCover : ""}`}>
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
    </div>
  );
}
