import styles from "./Page.module.css";
import { Suspense } from "react";
import PostsList from "../posts/components/postList/PostList";
import Loading from "../components/loading/Loading";
import { requireUser } from "@/app/lib/server-api";

export default async function PostsPage() {
 
 await requireUser();

  return (
    <section className={styles.postsContainer}>
      <h1>Posts</h1>
      <Suspense fallback={<Loading message="Loading posts..." />}>
        <PostsList />
      </Suspense>
    </section>
  );
}

