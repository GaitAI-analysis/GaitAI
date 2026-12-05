import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";

/* The former public Wiki routes are explanation-only pages: no documentation,
   no redirect and no address of the private service anywhere on the page. */
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "../tmp/qa/node_modules/playwright");
process.env.GAITAI_AUDIT_OUT = "out";
const { serve } = await import("./audit-server.mjs");
const { server, base } = await serve();
const routes = JSON.parse(fs.readFileSync("src/data/wiki-legacy-routes.json", "utf8"));
const browser = await chromium.launch({ headless: true });
let checks = 0;
const check = (value, message) => { assert(value, message); checks++; };
const expected = [
  { href: "/insights", text: "Latest Stories Recent articles, research notes and GaitAI updates" },
  { href: "/insights/start-here", text: "GaitAI Foundations The five ideas behind movement-intelligence thinking" },
  { href: "/insights/archive", text: "Archive Everything GaitAI has published" },
  { href: "/insights/wiki", text: "Wiki Product architecture and technical documentation" },
];
try {
  const context = await browser.newContext();
  const page = await context.newPage();
  for (const route of routes) {
    check((await page.goto(base + route)).status() === 200, `${route} entry remains available`);
    await page.waitForTimeout(300);
    check(page.url().startsWith(base), `${route} stays on the public site`);
    check(await page.locator("main h1").innerText() === "Private technical documentation", `${route} shows the explanation`);
    check(await page.locator("article, figure, pre").count() === 0, `${route} exposes no technical documentation`);
    check(!/gaitai-wiki\.[a-z0-9-]+\.workers\.dev/.test(await page.content()), `${route} does not reveal the private service`);
  }
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto(base + "/insights/");
    await page.locator("main h1").waitFor();
    let menu;
    if (width < 1040) {
      await page.getByRole("button", { name: "Open menu", exact: true }).click();
      const trigger = page.getByRole("dialog", { name: "Site navigation" }).getByRole("button", { name: "Blog", exact: true });
      if (await trigger.getAttribute("aria-expanded") !== "true") await trigger.click();
      menu = page.locator("#mnav-insights");
    } else {
      await page.mouse.move(10, 180);
      await page.locator("header").getByRole("link", { name: "Blog", exact: true }).hover();
      menu = page.locator('[data-nav-menu="/insights"]');
    }
    await menu.locator("a").last().waitFor();
    assert.deepEqual(await menu.locator("a").evaluateAll((links) => links.map((a) => ({ href: a.getAttribute("href").replace(/\/$/, ""), text: a.innerText.replace(/\s+/g, " ").trim() }))), expected);
    checks++;
  }
  console.log(JSON.stringify({ checks, legacyRoutes: routes.length }));
} finally { await browser.close(); await new Promise((resolve) => server.close(resolve)); }
