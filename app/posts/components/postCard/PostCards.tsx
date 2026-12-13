import Link from "next/link";
import type { Post, Author } from "@/app/lib/mock-data";
import styles from "./postCard.module.css";
import PostCover from "../postCover/PostCover";
import Avatar from "@/app/components/avatar/Avatar";
import { formatDate } from "@/app/lib/post-utils";

interface PostCardProps {
  post: Post;
  author: Author;
}

export default function PostCard({ post, author }: PostCardProps) {
  return (
    <Link href={`/posts/${post.id}`} className={styles.postCard}>
      <PostCover post={post} />
      <div className={styles.postCardContent}>
        <span className={styles.category}>{post.category}</span>
        <h2>{post.title}</h2>
        <div className={styles.postMeta}>
          <Avatar author={author} />
          <span>
            {author.name} · {formatDate(post.createdAt)}
          </span>
        </div>
      </div>
    </Link>
  );
}
