"use client";
import styles from "./PostCover.module.css";
import Image from "next/image";
import { useState } from "react";
import type { Post } from "@/lib/types";

const gradients = [
  "#f59e0b, #f4433e",
  "#10b981, #3478ec",
  "#8b5cf6, #e33e95",
  "#0ea5e9, #14b8a6",
  "#ff791c, #ffca08",
  "#6366f1, #18c6e0",
];
export default function PostCover({
  post,
  detail = false,
}: {
  post: Post;
  detail?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <div
      className={`${styles.postCover} ${detail ? styles.detailCover : ""}`}
      style={{
        backgroundImage: `linear-gradient(125deg, ${gradients[(post.id - 1) % gradients.length]})`,
      }}
    >
      {process.env.NEXT_PUBLIC_SHOW_COVER_PHOTOS === "true" && !failed && (
        <Image
          src={post.coverImage}
          alt=""
          fill
          sizes={
            detail
              ? "(max-width: 640px) 100vw, 740px"
              : "(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
          }
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
