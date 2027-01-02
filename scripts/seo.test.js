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

test("Production exposes one WebSite with the same identity as the profile", () => {
  const { head } = metadata(production, true);
  const nodes = [...head.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)]
    .map(match => JSON.parse(match[1]));
  const sites = nodes.filter(node => node["@type"] === "WebSite");
  assert.equal(sites.length, 1);
  const [site] = sites;
  const profile = nodes.find(node => node["@type"] === "ProfilePage");
  assert.equal(site.name, profile.mainEntity.name);
  assert.equal(site.url, "https://portfolio.example/");
  assert.equal(profile.isPartOf["@id"], site.url + "#website");
  assert.equal(profile.isPartOf["@id"], site["@id"]);
  assert.ok(head.includes(`property="og:site_name" content="${site.name}"`));
  assert.ok(head.includes(`<title>${site.name} | ${profile.mainEntity.jobTitle}</title>`));
  assert.ok(!metadata({ ...production, VERCEL_ENV: "preview" }, true).head.includes('"@type":"WebSite"'));
  assert.ok(!metadata({}, false).head.includes('"@type":"WebSite"'));
});

test("The homepage links to a square 96px PNG favicon", async () => {
  const { readFileSync } = await import("node:fs");
  assert.match(readFileSync("index.html", "utf8"), /rel="icon"[^>]*href="\/favicon\.png"/);
  const icon = readFileSync("public/favicon.png");
  assert.equal(icon.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
  assert.equal(icon.readUInt32BE(16), 96);
  assert.equal(icon.readUInt32BE(20), 96);
});
