import assert from "node:assert/strict";
import fs from "node:fs";
import routes from "../src/data/wiki-legacy-routes.json";
import { navLinks } from "../src/data/content";
import { siteRoutes } from "../src/data/site-map";

const blog = navLinks.find((item) => item.label === "Blog")!;
assert.deepEqual(blog.children?.map(({ label, href, description }) => ({ label, href, description })), [
  { label: "Latest Stories", href: "/insights", description: "Recent articles, research notes and GaitAI updates" },
  { label: "GaitAI Foundations", href: "/insights/start-here", description: "The five ideas behind movement-intelligence thinking" },
  { label: "Archive", href: "/insights/archive", description: "Everything GaitAI has published" },
  { label: "Wiki", href: "/insights/wiki", description: "Product architecture and technical documentation" },
]);
/* Since 2026-12-05 the Wiki links in navigation and the footer point at the
   public /insights/wiki/ explanation page: the corporate site publishes no
   private access endpoint, and that page names no private address. */
const privateHost = /gaitai-wiki\.[a-z0-9-]+\.workers\.dev/;
assert(!privateHost.test(JSON.stringify(navLinks)), "Public navigation must not link the private Wiki endpoint");
assert(!privateHost.test(fs.readFileSync("src/components/layout/Footer.tsx", "utf8")), "The footer must not link the private Wiki endpoint");
assert(!privateHost.test(fs.readFileSync("src/components/WikiAccessGate.tsx", "utf8")), "The public Wiki gate must not reveal the private endpoint");
assert.equal(routes.length, 49);
assert.equal(new Set(routes).size, 49);
assert(routes.every((route) => route.startsWith("/insights/wiki/") && route.endsWith("/")));
for (const name of ["content/wiki", "src/components/wiki", "src/data/wiki-pages.json", "src/data/wiki.ts", "src/lib/wiki-content.ts", "src/lib/wiki-search.ts"]) {
  assert(!fs.existsSync(name), `Private Wiki source returned to the public repository: ${name}`);
}
assert(!siteRoutes().some((route) => route.startsWith("/insights/wiki/gaitai-care/")), "Global public indexes must not include guide metadata");
console.log("Private Wiki public-boundary checks passed: Blog labels/order/descriptions; Wiki links land on the public explanation page; private endpoint never published; 49 content-free entry routes; private source excluded.");
