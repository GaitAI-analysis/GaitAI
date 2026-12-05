import Link from "next/link";

/**
 * Public entry point only. Documentation and its search data live in a
 * private, sign-in-protected service that authorised team members reach
 * through their direct access link; its address is deliberately never written
 * on the public site. Same layout as before, with no redirect.
 */
export function WikiAccessGate({ path: _path }: { path: string }) {
  return <section aria-labelledby="private-wiki-heading" className="mx-auto min-h-[60vh] max-w-3xl px-6 py-24">
    <p className="text-sm font-medium uppercase tracking-widest text-soft-gray">GaitAI Wiki</p>
    <h1 id="private-wiki-heading" className="mt-4 text-3xl font-semibold text-soft-white">Private technical documentation</h1>
    <p className="mt-5 text-base leading-relaxed text-soft-gray">The Wiki is available to authorised team members through their private access link.</p>
    <Link href="/#contact" className="mt-8 inline-flex min-h-12 items-center rounded-lg border border-current px-5 py-3 font-medium text-soft-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Contact GaitAI</Link>
  </section>;
}
