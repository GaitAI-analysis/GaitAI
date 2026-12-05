import styles from "./trust.module.css";

/**
 * The Trust Center's figure strip.
 *
 * Every value is passed in already derived from publications.ts, products.ts
 * or evidence-status.ts — this component formats, it never counts. That
 * matters here more than anywhere else on the site: a trust page that quotes a
 * figure its own data cannot support is worse than one that quotes none.
 *
 * The former zero cell ("Product-specific validation studies — 0") was
 * removed from the headline figures on 2026-12-05; what is not claimed stays
 * stated in the page's own disclosure sections.
 */
export function TrustEvidence({
  records,
  papers,
  patentNumber,
  areas,
  modules,
  withFoundation,
  applications,
}: {
  records: number;
  papers: number;
  patentNumber: string;
  areas: number;
  modules: number;
  withFoundation: number;
  applications: number;
}) {
  const cells = [
    {
      value: `${records}`,
      label: "Research records",
      note: `${papers} surfaced academic papers · patent ${patentNumber}`,
    },
    {
      value: `${areas}`,
      label: "Research areas",
      note: "Each mapped to the capabilities it informs",
    },
    {
      value: `${withFoundation}/${modules}`,
      label: "Modules directly informed by research",
      note: "A published record addresses a capability they are built on",
    },
    {
      value: `${applications}`,
      label: "Engineered applications",
      note: "Developed on one shared GaitAI engine",
    },
  ];

  return (
    <dl className={styles.figures}>
      {cells.map((cell) => (
        <div key={cell.label} className={styles.figure}>
          <dd className={styles.figureValue}>{cell.value}</dd>
          <dt className={styles.figureLabel}>{cell.label}</dt>
          <dd className={styles.figureNote}>{cell.note}</dd>
        </div>
      ))}
    </dl>
  );
}
