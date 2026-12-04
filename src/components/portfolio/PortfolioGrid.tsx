import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { portfolioApplications, portfolioFamilies } from "@/data/portfolio";
import { productById } from "@/data/products";
import styles from "./portfolio.module.css";

/**
 * The standalone applications as cards, in registry order. An application
 * that implements a catalogue module says so on its card, so the grid never
 * reads as extra modules.
 */
export function PortfolioGrid({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <ul className={styles.grid} role="list">
      {portfolioApplications.map((app) => {
        const modules = app.implements?.moduleIds
          .map((id) => productById(id)?.short)
          .filter(Boolean);
        return (
          <li key={app.id}>
            <article className={styles.appCard}>
              <span className={styles.appFamily}>{portfolioFamilies[app.family].label}</span>
              <Heading className={styles.appName}>{app.name}</Heading>
              <p className={styles.appSummary}>{app.summary}</p>
              {modules && modules.length > 0 && (
                <p className={styles.implements}>Implements {modules.join(" · ")}</p>
              )}
              <div className={styles.highlights}>
                {app.highlights.map((h) => (
                  <span key={h} className={styles.chip}>{h}</span>
                ))}
              </div>
              <Link href={app.href} className={styles.cardLink} aria-label={`${app.name}: product details`}>
                Product details <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
