import styles from "./Page.module.css";
import { Suspense } from "react";
import PostsList from "../posts/components/postList/PostList";
export default function PostsPage() {
  return (
    <section className={styles.postsContainer}>
      <h1>Posts</h1>
      <Suspense fallback={<p role="status">Loading posts...</p>}>
        <PostsList />
      </Suspense>
    </section>
  );
}
