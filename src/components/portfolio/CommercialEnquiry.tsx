import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { contact, mailto } from "@/data/contact";
import { ctas } from "@/data/content";
import styles from "./portfolio.module.css";

/**
 * The commercial enquiry panel — one component for every product, module and
 * application page, so the routes and the address cannot drift apart.
 *
 * Every route is the official contact channel (contact@gaitai.in) with a
 * subject that names the product and the kind of enquiry, plus the on-site
 * form. No application links, hosting addresses or access endpoints.
 */
export function CommercialEnquiry({
  product,
  eyebrow = "Commercial enquiry",
  title,
  text,
  backHref,
  backLabel,
  id = "enquiry",
}: {
  product: string;
  eyebrow?: string;
  title?: string;
  text?: string;
  backHref?: string;
  backLabel?: string;
  id?: string;
}) {
  const routes = [
    {
      title: ctas.demo.label,
      text: "Capabilities, outputs and fit for your organisation.",
      href: mailto(contact.demo, `${product} · Product enquiry`),
    },
    {
      title: ctas.pilot.label,
      text: "Processing architecture, deployment model and integration.",
      href: mailto(contact.demo, `${product} · Deployment and integration`),
    },
    {
      title: ctas.licensing.label,
      text: "Licensing, partnership and enterprise terms.",
      href: mailto(contact.demo, `${product} · Commercial licensing`),
    },
  ];

  return (
    <section id={id} className={`site-anchor-offset ${styles.enquiry}`} aria-labelledby={`${id}-title`}>
      <span className="eyebrow">
        <span className="h-1 w-6 rounded-full bg-gradient-brand" />
        {eyebrow}
      </span>
      <h2 id={`${id}-title`} className={styles.enquiryTitle}>
        {title ?? `Discuss ${product} with GaitAI.`}
      </h2>
      <p className={styles.enquiryText}>
        {text ??
          "Tell us about your environment, the outcomes you need and the systems the product must work with. We respond with product information, integration options and a deployment approach for your requirements."}
      </p>
      <div className={styles.routes}>
        {routes.map((route) => (
          <a key={route.title} href={route.href} className={styles.route}>
            <span className={styles.routeTitle}>{route.title}</span>
            <span className={styles.routeText}>{route.text}</span>
          </a>
        ))}
      </div>
      <div className={styles.heroActions}>
        <Link href={ctas.demo.href} className={styles.primary}>
          Request product information
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        {backHref && backLabel && (
          <Link href={backHref} className={styles.ghost}>
            {backLabel}
          </Link>
        )}
      </div>
      <p className={styles.enquiryFoot}>
        Or write to{" "}
        <a className={styles.inlineLink} href={mailto(contact.demo, `${product} · Product enquiry`)}>
          {contact.demo}
        </a>
      </p>
    </section>
  );
}
