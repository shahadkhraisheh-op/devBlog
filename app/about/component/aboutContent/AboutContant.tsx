"use client";

import { useState, type ComponentType } from "react";
import { useApi } from "@/app/lib/use-api";
import { getAbout } from "@/app/service/aboutService";
import Avatar from "@/app/components/avatar/Avatar";
import Button from "@/app/components/button/Button";
import type { MoreDetailsProps } from "@/app/about/component/moreDetails/MoreDetails";
import avatarStyles from "@/app/components/avatar/Avatar.module.css";
import styles from "./aboutContent.module.css";
import Loading from "@/app/components/loading/Loading";
import ErrorMessage from "@/app/components/errorMassege/ErrorMessage";

export default function AboutContent() {
  const { data, loading, error, retry } = useApi(getAbout);
  const [open, setOpen] = useState(false);
  const [Details, setDetails] =
    useState<ComponentType<MoreDetailsProps> | null>(null);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [detailsError, setDetailsError] = useState(false);

  async function showDetails() {
    if (Details) {
      setOpen(true);
      return;
    }

    setLoadingDetails(true);
    setDetailsError(false);

    try {
      const detailsModule = await import("../moreDetails/MoreDetails");

      setDetails(() => detailsModule.default);
      setOpen(true);
    } catch {
      setDetailsError(true);
    } finally {
      setLoadingDetails(false);
    }
  }

  if (loading) {
    return <Loading message="Loading about information..." />;
  }

  if (error || !data) {
    return (
      <ErrorMessage
        message={error ?? "Unable to load team."}
        onRetry={retry}
      />
    );
  }

  return (
    <section className={styles.aboutCard}>
      <p>{data.description}</p>

      <h2>The team</h2>

      <div className={styles.teamGrid}>
        {data.authors.map((author) => (
          <div className={styles.teamMember} key={author.id}>
            <Avatar
              author={author}
              large
              className={avatarStyles.teamAvatar}
            />
            <span>{author.name}</span>
            <span>Post Count:{author.postCount}</span>
          </div>
        ))}
      </div>

      {open && Details && (
        <Details stats={data.stats} reviewNote={data.reviewNote} />
      )}

      <div className={styles.aboutActions}>
        {open ? (
          <Button
            className={styles.actionButton}
            aria-expanded={true}
            aria-controls="more-details"
            onClick={() => setOpen(false)}
          >
            ▴ Hide details
          </Button>
        ) : (
          <Button
            className={styles.actionButton}
            variant="primary"
            aria-expanded={false}
            disabled={loadingDetails}
            onClick={showDetails}
          >
            {loadingDetails
              ? "Loading..."
              : detailsError
                ? "Try loading details again"
                : "▾ View more details"}
          </Button>
        )}
      </div>

      {detailsError && (
        <p role="alert" className={styles.error}>
          Unable to load additional details.
        </p>
      )}
    </section>
  );
}
