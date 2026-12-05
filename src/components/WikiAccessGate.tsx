import Link from "next/link";

/**
 * Former public Wiki addresses. The documentation now lives in a private,
 * sign-in-protected service that authorised team members reach directly; the
 * public site keeps these routes only so old links land on an explanation.
 * The private service's address is deliberately never written here.
 */
export function WikiAccessGate({ path: _path }: { path: string }) {
  return <section aria-labelledby="private-wiki-heading" className="mx-auto min-h-[60vh] max-w-3xl px-6 py-24">
    <p className="text-sm font-medium uppercase tracking-widest text-soft-gray">GaitAI Wiki</p>
    <h1 id="private-wiki-heading" className="mt-4 text-3xl font-semibold text-soft-white">Private technical documentation</h1>
    <p className="mt-5 text-base leading-relaxed text-soft-gray">GaitAI&rsquo;s technical documentation is available to authorised team members through their private access link. For product information, explore the product portfolio or contact GaitAI.</p>
    <div className="mt-8 flex flex-wrap gap-3">
      <Link href="/products/" className="btn-primary">Explore products</Link>
      <Link href="/#contact" className="btn-ghost">Contact GaitAI</Link>
    </div>
  </section>;
}
