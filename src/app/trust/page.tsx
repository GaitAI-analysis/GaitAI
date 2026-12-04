import siteFacts from "@/data/generated/site-facts.json";
import { SOCIAL_IMAGES } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { TrustPillar } from "@/components/trust/TrustPillar";
import { TrustEvidence } from "@/components/trust/TrustEvidence";
import { BenchmarkPanel } from "@/components/trust/BenchmarkPanel";
import { CommercialEnquiry } from "@/components/portfolio/CommercialEnquiry";
import { notClaimed } from "@/data/trust";
import { researchAreas } from "@/data/evidence";
import { evidenceTotals, EVIDENCE_REVIEWED_AT } from "@/data/evidence-status";
import { papers, patent } from "@/data/publications";
import { allProducts } from "@/data/products";
import { portfolioApplicationById } from "@/data/portfolio";
import { RESPONSIBLE_USE_CONTROLS } from "@/data/responsible-use";
import styles from "@/components/trust/trust.module.css";

const DESCRIPTION =
  "GaitAI's research and intellectual property, product engineering, engineering quality and testing, data protection, security and deployment, responsible AI and commercial engagement.";

export const metadata: Metadata = {
  title: "GaitAI Trust Center",
  description: DESCRIPTION,
  alternates: { canonical: "/trust" },
  openGraph: {
    images: [SOCIAL_IMAGES.default],
    title: "GaitAI Trust Center",
    description: DESCRIPTION,
    type: "website",
    url: "/trust",
  },
};

/**
 * The Trust Center.
 *
 * Seven sections, in the order a technical or procurement reviewer reads
 * them: research and IP, product engineering, engineering quality and
 * testing, data protection and privacy, security and deployment, responsible
 * AI, and commercial engagement. The evidence-scope disclosures follow as
 * their own section (`#not-claimed`, which other pages link to).
 *
 * EVERY FIGURE IS DERIVED. Counts come from the registry (site-facts),
 * publications.ts, evidence-status.ts and portfolio.ts. Engineering test
 * figures come from portfolio.ts, where each carries its own test conditions,
 * and are always shown with them. Internal engineering verification is stated
 * as exactly that — never as clinical validation or independent evaluation.
 */
export default function TrustPage() {
  const { counts } = siteFacts;
  const motionSense = portfolioApplicationById("motionsense");
  const engineering = motionSense?.engineering ?? [];
  const qualityRows = [
    ...engineering.map((r) => ({ label: `${r.label} · ${r.value}`, value: r.conditions })),
    {
      label: "Software testing",
      value: "Each application maintains automated unit and integration test suites, with browser-level workflow checks for the clinical, examiner and healthcare applications.",
    },
    {
      label: "Quality gates in the product",
      value: "Capture-quality and evidence-adequacy checks are part of the analysis itself: unsuitable input produces a re-capture prompt or an abstention, not a low-confidence number.",
    },
  ];

  return (
    <div className={styles.page}>
      {/* ── HERO ── */}
      <section className="site-page-intro relative overflow-hidden pb-14">
        <div className="container-wide">
          <div className="max-w-3xl">
            <span className={styles.eyebrow}>
              <span aria-hidden="true" className={styles.eyebrowRule} />
              Trust Center
            </span>
            <h1 className="mt-6 font-display text-display-xl text-balance text-soft-white">
              Engineered with rigour.{" "}
              <span className="text-gradient">Built for responsible use.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-soft-gray sm:text-lg">
              The research and intellectual property behind GaitAI, how its
              products are engineered and tested, how they protect data, how their
              use is governed — and how to engage with us commercially.
            </p>
          </div>

          <TrustEvidence
            figures={[
              {
                value: `${counts.researchRecords}`,
                label: "Research records",
                note: `${papers.length} surfaced academic papers · granted patent ${patent.patentNumber ?? ""}`,
              },
              {
                value: `${counts.productModules}`,
                label: "Product modules",
                note: `${counts.mobilitycare} MobilityCare · ${counts.securevision} SecureVision`,
              },
              {
                value: `${counts.applications}`,
                label: "Engineered applications",
                note: "Embedded, clinical, forensic and personal-healthcare",
              },
              {
                value: `${counts.coreCapabilitiesImplemented}`,
                label: "Core Engine capabilities in use",
                note: `Of ${counts.coreCapabilities} platform capabilities, running in at least one application`,
              },
            ]}
          />
        </div>
      </section>

      {/* ── SIX SECTIONS ── */}
      <section className="section border-t border-white/[0.07]">
        <div className="container-wide">
          <div className={styles.pillars}>
            <Reveal>
              <TrustPillar
                id="research-ip"
                index="01"
                title="Research and Intellectual Property"
                lead="GaitAI's products rest on published research in gait analysis, gait biometrics and privacy-preserving movement data, and on a granted patent for an optimised edge-inference pipeline."
                rows={[
                  {
                    label: "Published record",
                    value: `${papers.length} surfaced academic papers and granted Indian patent ${patent.patentNumber}.`,
                  },
                  {
                    label: "Research areas",
                    value: `${researchAreas.length} areas, each resolved to the records that back it and the product capabilities it informs.`,
                  },
                  {
                    label: "Research-informed modules",
                    value: `${evidenceTotals.withResearchFoundation} of ${evidenceTotals.modules} modules are built on a capability a published record directly addresses; ${evidenceTotals.withArchitecturalResearch} more draw on research through shared platform capabilities.`,
                  },
                  {
                    label: "Academic engagement",
                    value: `${counts.talksAndPresentations} academic talks and presentations.`,
                  },
                ]}
                links={[
                  { href: "/research", label: "Research" },
                  { href: "/publications", label: "Publications and patent" },
                  { href: "/research/evidence", label: "Evidence explorer" },
                ]}
              />
            </Reveal>

            <Reveal>
              <TrustPillar
                id="engineering"
                index="02"
                title="Product Engineering"
                lead="GaitAI engineers its products end to end: computer vision and movement analytics, application software, embedded firmware and the hardware integration that connects them."
                rows={[
                  {
                    label: "Application software",
                    value: "Clinical Studio, GaitCompare and the ForensicSearch application run locally on workstations; GaitAI Care runs on the web and Android; the MobilityCare and SecureVision Android apps analyse video on the phone.",
                  },
                  {
                    label: "Embedded systems",
                    value: "MotionSense runs real-time firmware on embedded motion-sensing hardware, with on-device analytics, a device-served dashboard and local microSD recording.",
                  },
                  {
                    label: "Computer vision and analytics",
                    value: `Detection, segmentation, pose estimation, gait representation learning and temporal movement analysis: ${counts.coreCapabilitiesImplemented} of ${counts.coreCapabilities} Core Engine capabilities run in at least one application.`,
                  },
                  {
                    label: "Application architecture",
                    value: "Local-first processing: analysis runs where the data is captured — on the device, the phone or the workstation — unless a deployment chooses otherwise.",
                  },
                ]}
                links={[
                  { href: "/products/#applications", label: "Applications" },
                  { href: "/products/#core-engine", label: "GaitAI Core Engine" },
                ]}
              />
            </Reveal>

            <Reveal>
              <TrustPillar
                id="quality"
                index="03"
                title="Engineering Quality and Testing"
                lead="Every application is built with automated tests and functional verification before release. These are internal engineering checks of the build — distinct from clinical validation or independent performance evaluation."
                rows={qualityRows}
                links={[{ href: "/products/motionsense/", label: "MotionSense engineering verification" }]}
              />
            </Reveal>

            <Reveal>
              <TrustPillar
                id="privacy"
                index="04"
                title="Data Protection and Privacy"
                lead="Privacy is built into where processing runs and what is kept. Movement analytics lead with capabilities that do not require identity."
                rows={[
                  {
                    label: "On-device and local processing",
                    value: "The Android apps analyse video on the phone and upload none of it for processing; workstation applications process footage on the machine; MotionSense keeps recordings on the device's own storage.",
                  },
                  {
                    label: "Data minimisation",
                    value: "Analysed videos are deleted after analysis in the Android apps unless the user keeps them; MotionSense and the ForensicSearch gallery work with pseudonymous IDs.",
                  },
                  {
                    label: "Access control",
                    value: "Password-protected workstation applications with examiner accounts; GaitAI Care uses verified accounts, viewer and editor roles, encrypted document storage and expiring, PIN-protected sharing.",
                  },
                  {
                    label: "Lawful basis",
                    value: "Privacy roles, lawful basis, consent and required assessments are established for each deployment and the parties involved.",
                  },
                ]}
                links={[
                  { href: "/legal/privacy", label: "Privacy" },
                  { href: "/securevision#privacy-aware", label: "Privacy-aware capability group" },
                ]}
              />
            </Reveal>

            <Reveal>
              <TrustPillar
                id="security"
                index="05"
                title="Security and Deployment"
                lead="GaitAI supports several processing architectures, and each deployment is configured for its environment, its users and its data."
                rows={[
                  {
                    label: "Processing architectures",
                    value: "On-device (phones and embedded hardware), local workstation and server-side processing. Edge inference is the subject of the granted patent; which mode a site runs is agreed per deployment.",
                  },
                  {
                    label: "Deployment models",
                    value: "Standalone local installation, local-network operation for embedded devices, and web and mobile delivery for personal healthcare.",
                  },
                  {
                    label: "Configuration",
                    value: "Roles, retention periods, report formats, zones and alert thresholds are agreed and configured for each deployment.",
                  },
                  {
                    label: "Operational safeguards",
                    value: "Audit logging in the clinical and examiner applications, with a tamper-evident hash-chained audit trail in GaitCompare; embedded devices operate on the local network and are not exposed to the internet.",
                  },
                ]}
                links={[{ href: "/legal/security", label: "Security controls" }]}
              />
            </Reveal>

            <Reveal>
              <TrustPillar
                id="responsible-ai"
                index="06"
                title="Responsible AI"
                lead="Every GaitAI output is decision support for a qualified person. No module diagnoses, and none acts on its own."
                rows={[
                  {
                    label: "Professional review",
                    value: "A clinician, therapist or caregiver reviews clinical outputs; a trained operator or examiner reviews safety and forensic results.",
                  },
                  {
                    label: "Interpretation",
                    value: "Outputs name the movement signals behind them. A gait similarity score is not an identity probability, and a ranked candidate is a lead for trained review, never an identification.",
                  },
                  {
                    label: "Lawful use",
                    value: "Identity-related capabilities are intended only for lawful, authorised deployments with appropriate governance, access control and auditability.",
                  },
                  {
                    label: "Deployment governance",
                    value: RESPONSIBLE_USE_CONTROLS,
                  },
                ]}
                links={[{ href: "/legal/responsible-ai", label: "Responsible AI" }]}
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── 07 COMMERCIAL ENGAGEMENT ── */}
      <section id="commercial" className="section site-anchor-offset border-t border-white/[0.07]">
        <div className="container-wide">
          <CommercialEnquiry
            id="commercial-enquiry"
            product="GaitAI"
            eyebrow="07 · Commercial Engagement"
            title="Enterprise enquiries, licensing and deployment consultations."
            text="Talk to us about product information, integration requirements, deployment architecture and commercial licensing for your organisation. Security and procurement questionnaires are welcome."
          />
        </div>
      </section>

      {/* ── EVIDENCE SCOPE AND DISCLOSURES ──
          The necessary scientific, clinical, security and regulatory
          disclosures, stated once and plainly. `#not-claimed` is linked from
          module pages and the security page. */}
      <section id="not-claimed" className="section site-anchor-offset border-t border-white/[0.07]">
        <div className="container-wide">
          <div className="max-w-3xl">
            <span className={styles.eyebrow}>
              <span aria-hidden="true" className={styles.eyebrowRule} />
              Evidence scope
            </span>
            <h2 className="mt-5 font-display text-display-md text-balance text-soft-white">
              Disclosures and evidence scope
            </h2>
            <p className="mt-5 text-[0.9375rem] leading-relaxed text-soft-gray">
              Research establishes the methodological foundation and engineering
              tests verify the build; product-specific validation is assessed for
              each intended use. GaitAI does not claim the following.
            </p>
          </div>

          <ul className={styles.notClaimed}>
            {notClaimed.map((item) => (
              <li key={item} className={styles.notClaimedRow}>
                <span aria-hidden="true" className={styles.notClaimedMark} />
                <span className={styles.notClaimedText}>
                  {item}
                  <span className="sr-only"> — not claimed</span>
                </span>
              </li>
            ))}
          </ul>

          <details id="module-evidence" className={`mt-10 ${styles.inventory}`}>
            <summary>Evidence index · all {evidenceTotals.modules} modules</summary>
            <p>
              Each module page states its research foundation, specification,
              implementation, benchmark, validation and regulatory position.
              Inventory reviewed <time dateTime={EVIDENCE_REVIEWED_AT}>{EVIDENCE_REVIEWED_AT}</time>.
            </p>
            <ul className={styles.moduleLinks}>
              {allProducts.map((product) => (
                <li key={product.id}>
                  <Link href={`/${product.vertical}/${product.id}/#evidence-status`}>
                    {product.short}
                    <span>{product.vertical === "mobilitycare" ? "MobilityCare" : "SecureVision"}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </details>
          <details className={styles.inventory}>
            <summary>Registry definitions</summary>
            <p>{siteFacts.academicReferences.scope}</p>
            <dl className="space-y-3 pb-5 text-[0.8125rem] leading-relaxed text-soft-gray">
              {Object.entries(siteFacts.terminology).map(([term, definition]) => (
                <div key={term}>
                  <dt className="font-semibold text-soft-white">{term.replace(/([A-Z])/g, " $1").toLowerCase()}</dt>
                  <dd>{definition}</dd>
                </div>
              ))}
            </dl>
          </details>
          <details className={styles.inventory}>
            <summary>Benchmark reporting standard</summary>
            <BenchmarkPanel />
          </details>
        </div>
      </section>
    </div>
  );
}
