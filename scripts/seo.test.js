import test from "node:test";
import assert from "node:assert/strict";
import { metadata, siteOrigin } from "./seo.js";

const production = { VERCEL_ENV: "production", VERCEL_PROJECT_PRODUCTION_URL: "portfolio.example" };

test("One production URL for search, profile and sharing", () => {
  const { head, robots, sitemap } = metadata(production, true);
  assert.ok(head.includes('rel="canonical" href="https://portfolio.example/"'));
  assert.ok(head.includes('property="og:image" content="https://portfolio.example/images/share.jpg"'));
  assert.ok(robots.includes("Sitemap: https://portfolio.example/sitemap.xml"));
  assert.equal(sitemap.match(/<loc>/g).length, 1);
  assert.ok(!sitemap.includes("#"));
  const page = JSON.parse(head.match(/ld\+json">(.*?)<\/script>/)[1]);
  assert.equal(page.mainEntity.name, "Dipan Pramanik");
  assert.equal(page.mainEntity.url, "https://portfolio.example/");
  assert.equal(page.mainEntity.sameAs.length, new Set(page.mainEntity.sameAs).size);
});

test("No localhost or preview URL advertised to search engines", () => {
  for (const data of [metadata({},true), metadata(production,false),
    metadata({...production, VERCEL_ENV:"preview", VERCEL_URL:"branch.example"},true)]) {
    assert.ok(data.head.includes("noindex"));
    assert.equal(data.sitemap, null);
    assert.ok(!data.head.includes("branch.example"));
  }
});

test("Only a public HTTPS site root can be configured", () => {
  assert.equal(siteOrigin({...production, SITE_URL:"https://me.example/"}), "https://me.example");
  for (const SITE_URL of ["http://bad.example", "https://localhost", "https://me.example/blog"])
    assert.throws(() => siteOrigin({ SITE_URL }));
});

test("Preload responsive portrait candidates without fetching a second full-size image", async () => {
  const { existsSync } = await import("node:fs");
  const { head } = metadata(production, true);
  const preload = head.match(/<link rel="preload" as="image"[^>]*>/)?.[0];
  assert.ok(preload?.includes("imagesizes="));
  assert.ok(!preload.includes(" href="));
  const files = preload.match(/imagesrcset="([^"]+)"/)[1].split(", ");
  for (const entry of files) {
    const [path] = entry.split(" ");
    assert.ok(existsSync("public" + path), path);
  }
});
