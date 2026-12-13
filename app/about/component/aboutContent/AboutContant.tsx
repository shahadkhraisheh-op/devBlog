"use client";

import { useState, type ComponentType } from "react";
import { useApi } from "@/app/lib/use-api";
import { getAbout } from "@/app/service/aboutService";
import Avatar from "@/app/components/avatar/Avatar";
import Button from "@/app/components/button/Button";
import type { MoreDetailsProps } from "@/app/about/component/moreDetails/MoreDetails";
import avatarStyles from "@/app/components/avatar/Avatar.module.css";
import styles from "./aboutContent.module.css";

export default function AboutContent() {
  const { data, loading, error } = useApi(getAbout);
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
      const module = await import("../moreDetails/MoreDetails");

      setDetails(() => module.default);
      setOpen(true);
    } catch {
      setDetailsError(true);
    } finally {
      setLoadingDetails(false);
    }
  }

  return (
    <section className={styles.aboutCard}>
      {loading ? (
        <p role="status">Loading team...</p>
      ) : error || !data ? (
        <p role="alert" className={styles.error}>
          {error || "Unable to load team."}
        </p>
      ) : (
        <>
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
                {loadingDetails ? "Loading..." : "▾ View more details"}
              </Button>
            )}
          </div>

          {detailsError && (
            <p role="alert" className={styles.error}>
              Unable to load details. Try again.
            </p>
          )}
        </>
      )}
    </section>
  );
}
