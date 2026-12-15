"use client";
import styles from "./PostDetails.module.css";
import Link from "next/link";
import { useCallback } from "react";
import { useApi } from "@/app/lib/use-api";
import { getPostData } from "@/app/service/postSrevice";
import { formatDate } from "@/app/lib/post-utils";
import Avatar from "@/app/components/avatar/Avatar";
import avatarStyles from "@/app/components/avatar/Avatar.module.css";
import PostCover from "../postCover/PostCover";
import Loading from "@/app/components/loading/Loading";
import NotFound from "@/app/components/notFound/NotFound";
import ErrorMessage from "@/app/components/errorMassege/ErrorMessage";
export default function PostDetails({ id }: { id: string }) {
  const loadPost = useCallback(
    (signal: AbortSignal) => getPostData(id, signal),
    [id],
  );
  const { data, loading, error, status, retry } = useApi(loadPost);

  if (loading) {
    return <Loading message="Loading post..." />;
  }
  if (status === 404) {
    return (
      <NotFound
        title="Post not found"
        message="This post does not exist."
      />
    );
  }
  if (error || !data) {
    return (
      <ErrorMessage
        message={error ?? "Unable to load post."}
        onRetry={retry}
      />
    );
  }
  return (
    <article className={styles.detailContainer}>
      <Link href="/posts" className={styles.backLink}>
        ← Back to posts
      </Link>
      <PostCover key={data.post.id} post={data.post} detail />
      <span className={styles.category}>{data.post.category}</span>
      <h1>{data.post.title}</h1>
      <div className={`${styles.postMeta} ${styles.detailMeta}`}>
        <Avatar
          author={data.author}
          large
          className={avatarStyles.detailAvatar}
        />
        <span>
          by {data.author.name} ·{" "}
          <time dateTime={data.post.createdAt}>
            {formatDate(data.post.createdAt)}
          </time>
        </span>
      </div>
      <p className={styles.postBody}>{data.post.body}</p>
    </article>
  );
}
