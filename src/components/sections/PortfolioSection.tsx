import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { CoreEngine } from "@/components/portfolio/CoreEngine";
import { ctas } from "@/data/content";
import { applicationCount } from "@/data/portfolio";

/**
 * Home · Our product portfolio and the GaitAI Core Engine.
 *
 * The engineered applications — embedded and sensor, clinical and mobility,
 * security and forensic, personal and family healthcare — as cards, then the
 * shared Core Engine they run on, each capability marked where it is
 * implemented. Placed directly after the 24-module catalogue, so a reader
 * meets the modules first and then the applications that implement them.
 */
export function PortfolioSection() {
  return (
    <section id="portfolio" aria-labelledby="portfolio-title" className="home-section section relative">
      <div className="container-wide">
        <SectionHeading
          align="left"
          size="lg"
          eyebrow="Our product portfolio"
          title={
            <span id="portfolio-title">
              {applicationCount} engineered applications.{" "}
              <span className="text-gradient">One core engine.</span>
            </span>
          }
          description="GaitAI brings together artificial intelligence, computer vision, gait analytics, embedded sensing and movement intelligence to deliver specialised technology across healthcare, rehabilitation, sports, forensic investigation, industrial safety and enterprise environments."
        />
        <PortfolioGrid />

        <div id="core-technology" className="site-anchor-offset mt-20">
          <SectionHeading
            align="left"
            size="lg"
            eyebrow="Core technology"
            title={
              <>
                The GaitAI Core Engine.{" "}
                <span className="text-gradient">Shared by every application.</span>
              </>
            }
            description="Computer vision, pose estimation, gait representation learning, temporal and skeletal movement analysis, silhouette processing, embedded intelligence and analytical reporting — each capability shown with the applications that run it."
          />
          <CoreEngine />
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <Link href="/products/" className="btn-primary">
            Explore products <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link href={ctas.pilot.href} className="btn-ghost">
            {ctas.pilot.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
