import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { portfolioFamilies, type PortfolioApplication } from "@/data/portfolio";
import { productById } from "@/data/products";
import { CommercialEnquiry } from "./CommercialEnquiry";
import styles from "./portfolio.module.css";

function List({ items }: { items: string[] }) {
  return (
    <ul className={styles.list} role="list">
      {items.map((item) => (
        <li key={item} className={styles.listItem}>{item}</li>
      ))}
    </ul>
  );
}

/**
 * A standalone application page: overview, capabilities, technology,
 * industries, deliverables, deployment, engineering records (each with its
 * test conditions), scope, and the commercial enquiry panel.
 */
export function ApplicationDetail({ app }: { app: PortfolioApplication }) {
  const modules = (app.implements?.moduleIds ?? [])
    .map((id) => productById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <article>
      <header className={`site-page-intro relative overflow-hidden ${styles.hero}`}>
        <div className="container-wide">
          <div className="max-w-3xl">
            <span className={styles.heroEyebrow}>
              <span className="h-1 w-6 rounded-full bg-gradient-brand" />
              GaitAI · {portfolioFamilies[app.family].label}
            </span>
            <h1 className="mt-6 font-display text-display-xl text-balance text-soft-white">{app.name}</h1>
            <p className="mt-4 max-w-2xl font-display text-xl leading-snug text-soft-gray sm:text-2xl">{app.headline}</p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-soft-gray">{app.overview}</p>
            <div className={styles.heroActions}>
              <Link href="#enquiry" className={styles.primary}>
                Product enquiry <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/products/#applications" className={styles.ghost}>
                All applications
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="container-wide">
        <div className={styles.body}>
          <section className={styles.block} aria-labelledby="capabilities-title">
            <h2 id="capabilities-title" className={styles.blockTitle}>Capabilities</h2>
            <ol className={styles.capabilities} role="list">
              {app.capabilities.map((c, i) => (
                <li key={c} className={styles.capability}>
                  <span className={styles.capabilityIndex}>{String(i + 1).padStart(2, "0")}</span>
                  {c}
                </li>
              ))}
            </ol>
          </section>

          <div className={styles.twoCol}>
            <section className={styles.block} aria-labelledby="technology-title">
              <h2 id="technology-title" className={styles.blockTitle}>Underlying technology</h2>
              <List items={app.technology} />
              <p className={styles.blockLead}>
                Built on the shared{" "}
                <Link className={styles.inlineLink} href="/products/#core-engine">GaitAI Core Engine</Link>.
              </p>
            </section>
            <section className={styles.block} aria-labelledby="industries-title">
              <h2 id="industries-title" className={styles.blockTitle}>Industry applications</h2>
              <List items={app.industries} />
            </section>
          </div>

          <div className={styles.twoCol}>
            <section className={styles.block} aria-labelledby="deliverables-title">
              <h2 id="deliverables-title" className={styles.blockTitle}>Analytical outputs and deliverables</h2>
              <List items={app.deliverables} />
            </section>
            <section className={styles.block} aria-labelledby="deployment-title">
              <h2 id="deployment-title" className={styles.blockTitle}>Integration and deployment</h2>
              <List items={app.deployment} />
            </section>
          </div>

          {modules.length > 0 && (
            <section className={styles.block} aria-labelledby="modules-title">
              <h2 id="modules-title" className={styles.blockTitle}>Product modules</h2>
              <p className={styles.blockLead}>{app.implements?.note}</p>
              <ul className={styles.list} role="list">
                {modules.map((m) => (
                  <li key={m.id} className={styles.listItem}>
                    <Link className={styles.inlineLink} href={`/${m.vertical}/${m.id}/`}>{m.name}</Link>
                    {" — "}{m.label}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {app.engineering && app.engineering.length > 0 && (
            <section className={styles.block} aria-labelledby="engineering-title">
              <h2 id="engineering-title" className={styles.blockTitle}>Engineering verification</h2>
              <p className={styles.blockLead}>
                Internal engineering test records, shown with the conditions under which they were recorded. They verify
                the hardware and software build; they are not clinical validation or an independent performance evaluation.
              </p>
              <dl className={styles.records}>
                {app.engineering.map((r) => (
                  <div key={r.label}>
                    <dd className={styles.recordValue}>{r.value}</dd>
                    <dt className={styles.recordLabel}>{r.label}</dt>
                    <dd className={styles.recordConditions}>{r.conditions}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <section className={styles.block} aria-labelledby="scope-title">
            <h2 id="scope-title" className={styles.blockTitle}>Intended use and interpretation</h2>
            <p className={styles.scope}>{app.scope}</p>
          </section>

          <CommercialEnquiry product={app.name} backHref="/products/" backLabel="Explore products" />
        </div>
      </div>
    </article>
  );
}

/**
 * The application block on a module page: the module's implemented
 * application, its capabilities and its scope, in compact form.
 */
export function ApplicationOnModule({ app }: { app: PortfolioApplication }) {
  return (
    <div className="card relative overflow-hidden p-6">
      <p className="text-sm leading-relaxed text-soft-gray">{app.overview}</p>
      <ul className={styles.list} role="list">
        {app.capabilities.map((c) => (
          <li key={c} className={styles.listItem}>{c}</li>
        ))}
      </ul>
      <p className={styles.scope}>{app.scope}</p>
      {app.ownPage && (
        <p className="mt-4 text-sm">
          <Link className={styles.inlineLink} href={app.href}>{app.name}: full application details</Link>
        </p>
      )}
    </div>
  );
}
