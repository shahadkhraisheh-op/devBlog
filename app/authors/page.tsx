"use client";

import EmptyState from "../components/emptyState/EmptyState";
import ErrorMessage from "../components/errorMassege/ErrorMessage";
import Loading from "../components/loading/Loading";
import { useApi } from "../lib/use-api";
import { getAuthors } from "../service/authorService";
import style from "./page.module.css";
import { requireUser } from "@/app/lib/server-api";
export default  function AuthorPage() {
  const { data, loading, error } = useApi(getAuthors);

  if (loading) {
    return <Loading message="Loading Authors"/>;
  }

  if (error) {
    return <ErrorMessage message="Faild Get the Authors"/> ;
  }

  if (!data || data.length === 0) {
    return <EmptyState message="No Authors to show"/>;
  }

  return (
    <>
      <h1>Authors</h1>

      <div className={style.authorsContainer}>
        {data.map((author) => (
          <div key={author.id} className={style.authorCard}>
            <h2>Author Name: {author.name}</h2>
            <h3>Author Role: {author.role}</h3>
            <span>Post Count: {author.postCount}</span>
          </div>
        ))}
      </div>
    </>
  );
}
