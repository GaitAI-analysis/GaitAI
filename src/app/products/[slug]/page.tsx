import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { applicationPages, portfolioApplicationById, portfolioFamilies } from "@/data/portfolio";
import { ApplicationDetail } from "@/components/portfolio/ApplicationDetail";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL, organizationRef, searchTitle, socialCard } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return applicationPages.map((app) => ({ slug: app.id }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const app = portfolioApplicationById(params.slug);
  if (!app || !app.ownPage) return { title: "Product not found" };
  const title = app.seoTitle ?? `${app.name} — ${searchTitle(app.headline)}`;
  const path = `/products/${app.id}/`;
  return {
    title,
    description: app.summary,
    alternates: { canonical: path },
    ...socialCard({ title, description: app.summary, path }),
  };
}

export default function ApplicationPage({ params }: { params: { slug: string } }) {
  const app = portfolioApplicationById(params.slug);
  if (!app || !app.ownPage) notFound();

  /* Product structured data from the same record the page renders: name,
     description, brand and capabilities. No offers, prices, ratings or
     availability — the record carries none. */
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: app.name,
    alternateName: app.short,
    description: app.overview,
    url: `${SITE_URL}/products/${app.id}/`,
    brand: { "@type": "Brand", name: "GaitAI" },
    manufacturer: organizationRef,
    category: `Movement intelligence · ${portfolioFamilies[app.family].label}`,
    additionalProperty: app.capabilities.map((c) => ({
      "@type": "PropertyValue",
      name: "Capability",
      value: c,
    })),
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <ApplicationDetail app={app} />
    </>
  );
}
