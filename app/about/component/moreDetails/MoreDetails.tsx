import styles from "./MoreDetails.module.css";

export interface MoreDetailsProps {
  stats: {
    value: number;
    label: string;
  }[];
  reviewNote: string;
}

export default function MoreDetails({ stats, reviewNote }: MoreDetailsProps) {
  return (
    <section className={styles.moreDetails} id="more-details">
      <h2>More about us</h2>

      <div className={styles.statsGrid}>
        {stats.map((stat) => (
          <div className={styles.stat} key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>

      <p>{reviewNote}</p>
    </section>
  );
}
