import styles from "./trust.module.css";

export interface TrustFigure {
  value: string;
  label: string;
  note: string;
}

/**
 * The Trust Center's figure strip.
 *
 * Every value is passed in already derived from the canonical registry
 * (registry.ts / site-facts), publications.ts or portfolio.ts — this component
 * formats, it never counts, so the page cannot quote a figure its own data
 * cannot support. Disclosures about what is not claimed live in the page's
 * evidence-scope section, not in the headline figures.
 */
export function TrustEvidence({ figures }: { figures: TrustFigure[] }) {
  return (
    <dl className={styles.figures}>
      {figures.map((cell) => (
        <div key={cell.label} className={styles.figure}>
          <dd className={styles.figureValue}>{cell.value}</dd>
          <dt className={styles.figureLabel}>{cell.label}</dt>
          <dd className={styles.figureNote}>{cell.note}</dd>
        </div>
      ))}
    </dl>
  );
}
